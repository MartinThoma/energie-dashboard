// End-to-end test in a real (headless) Chrome (PWA standards TEST-02, TEST-03): the service worker
// takes control, the version dialog and install prompt work, the app's feature works, it starts and
// works offline, a phone-width viewport has no horizontal scrolling, a new version arrives even
// while a CDN still serves the old asset-manifest.js, and a new version that fails to download
// leaves the current one running. Writes the README screenshot to docs/.
//
// Keep the PWA steps; replace the "feature" steps with your app's own.
//
// Usage: node scripts/browser-test.js   (needs Google Chrome; CHROME=/path/to/chrome to override,
//                                        HEADED=1 to watch)

import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { writeManifest } from "./build-manifest.js";
import { startServer } from "./serve.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DOCS = join(ROOT, "docs");
const appVersion = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")).version;

writeManifest();
const server = await startServer(0);
const base = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch({
  headless: !process.env.HEADED,
  ...(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: "chrome" }),
});
const context = await browser.newContext({ viewport: { width: 1024, height: 720 } });
const page = await context.newPage();
const problems = [];
page.on("pageerror", (error) => problems.push(`page error: ${error.message}`));
page.on("console", (message) => {
  if (message.type() === "error" || /Content Security Policy|Refused to/.test(message.text())) {
    problems.push(`console: ${message.text()}`);
  }
});

const logStep = (name) => console.log(`• ${name}`);
/** A README screenshot, without toasts and without the focus ring the last click or key left behind. */
async function saveScreenshot(name) {
  await page.evaluate(() => {
    document.activeElement?.blur();
    for (const toast of document.querySelectorAll(".toast")) toast.remove();
  });
  await page.screenshot({ path: join(DOCS, name) });
}
/** The number of a table row, as shown in the table view of a figure. */
const readTableRow = (figure, label) =>
  page.evaluate(
    ([id, name]) => [...document.querySelectorAll(`#${id} tbody tr`)].find((row) => row.cells[0].textContent.startsWith(name))?.textContent ?? "",
    [figure, label],
  );
/** How far the page can be scrolled sideways at this width, in pixels. */
async function measureOverflow(width) {
  await page.setViewportSize({ width, height: 740 });
  return page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
}
const manifestPath = join(ROOT, "asset-manifest.js");
const realManifest = readFileSync(manifestPath, "utf8");

try {
  logStep("start page; the service worker takes control");
  await page.goto(base);
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null, null, { timeout: 20_000 });

  logStep("version dialog: latest version, install prompt, offline ready");
  await page.evaluate(() => {
    const event = new Event("beforeinstallprompt", { cancelable: true });
    event.prompt = () => (window.prompted = true);
    event.userChoice = Promise.resolve({ outcome: "accepted" });
    dispatchEvent(event);
  });
  await page.click("#install");
  await page.waitForSelector('#install-dialog [data-version-status][data-state="latest"]');
  const shown = await page.locator("[data-version-current]").textContent();
  assert.ok(shown.startsWith(`${appVersion} (build `), shown);
  await page.click("[data-install-now]");
  assert.equal(await page.evaluate(() => window.prompted), true, "native prompt shown");
  await page.waitForSelector('#install-dialog [data-offline-status][data-state="ready"]');
  await page.keyboard.press("Escape");

  logStep("feature: every figure is drawn and names its source");
  const figures = ["intro-chart", "sector-chart", "purpose-chart", "power-chart", "grid-chart", "investment-chart", "capacity-map", "withdrawal-map", "efficiency-chart", "demand-chart", "distribution-chart", "heat-plan-chart", "target-chart", "pace-chart", "battery-chart", "cost-chart"];
  for (const id of figures) assert.ok(await page.locator(`#${id} .mark`).count(), `${id} shows no data`);
  assert.equal(await page.locator("figure").count(), await page.locator("figure:has(.source a[href^='https://'])").count(), "a figure has no source");
  assert.equal(await page.locator('a[data-source]:not([href^="https://"])').count(), 0, "a source link in the text is dead");
  mkdirSync(DOCS, { recursive: true });
  await saveScreenshot("screenshot.png");

  logStep("feature: the year, the map and the scenario can be switched");
  await page.click('#power-picker label:has([value="co2"])');
  assert.equal(await page.locator("#power-chart .stack.below").count(), 21);
  assert.match(await page.textContent("#power-chart .legend-groups"), /Kernenergie.*Schornstein.*Kohle/s);
  await page.click('#power-picker label:has([value="stack"])');
  await page.click('#year-picker label:has([value="1990"])');
  assert.match(await readTableRow("sector-chart", "Verkehr"), /66[0-9]/);
  await page.click('#capacity-picker label:has([value="solar"])');
  assert.equal(await page.locator("#capacity-map svg").getAttribute("aria-label"), "Photovoltaik je Bundesland in GW");
  assert.equal(await page.textContent("#karte-leistung"), "Installierte Leistung in GW");
  await page.click('#capacity-picker label:has([value="pumpedStorage"])');
  assert.match(await page.textContent("#capacity-map"), /Österreich und Luxemburg/);
  assert.equal(await page.locator("#network-map .route").count(), 5);
  await page.locator("#network-map .route").first().focus();
  assert.match(await page.textContent("#network-map .network-detail"), /A-Nord.*304 km.*Quelle/s);
  assert.equal(await page.locator("#network-map .route.selected .flow").count(), 1);
  await page.keyboard.press("ArrowRight");
  assert.match(await page.textContent("#network-map .network-detail"), /Ultranet.*2,4 Mrd\. Euro/s);
  await page.keyboard.press("Escape");
  await page.click('#network-picker label:has([value="gas"])');
  assert.ok((await page.locator("#network-map .site").count()) > 40);
  await page.locator("#network-map .site").first().focus();
  assert.equal(await page.locator('#network-map .network-detail a[href^="https://www.bundesnetzagentur.de/"]').count(), 1);
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("#efficiency-chart .bar-row .icon").count(), 3);
  await page.click('#efficiency-picker label:has([value="heat"])');
  assert.equal(await page.locator("#efficiency-chart .bar-row").count(), 5);
  assert.match(await page.textContent("#efficiency-summary"), /Wärme/);
  await page.click('#efficiency-picker label:has([value="light"])');
  assert.match(await page.textContent("#efficiency-chart .bars"), /Glühlampe/);
  assert.equal(await page.locator("#distribution-chart .bar-row").count(), 5);
  await page.click('#distribution-picker label:has([value="km"])');
  assert.equal(await page.locator("#distribution-chart .bar-row").count(), 3);
  assert.equal(await page.locator("#pace-chart .pace-row").count(), 13);
  await page.click('#pace-picker label:has([value="solar"])');
  assert.equal(await page.locator("#pace-chart .pace-row").count(), 16);
  assert.equal(await page.locator("#battery-chart .pace-row").count(), 13);
  assert.equal(await page.locator("#heat-plan-chart .bar-row").count(), 5);
  await page.click('#heat-plan-picker label:has([value="hamburg"])');
  assert.equal(await page.locator("#heat-plan-chart .bar-row").count(), 4);
  assert.match(await page.textContent("#heat-plan-summary"), /^Hamburg: .*2040 keine/);
  assert.match(await page.getAttribute("#heat-plan-link a", "href"), /waermeplan\/020000000000\//);
  const city = page.locator("#heat-plan-city");
  const options = page.locator("#city-list [role=option]");
  await city.click();
  assert.ok(await options.count() > 380, "the list shows all cities before anything is typed");
  await city.fill("koln");
  await city.press("Enter");
  assert.match(await page.textContent("#heat-plan-summary"), /^Köln: /);
  assert.match(await page.getAttribute("#heat-plan-link a", "href"), /waermeplan\/053150000000\//);
  assert.equal(await page.locator("#heat-plan-picker input:checked").count(), 0);
  assert.equal(await page.locator("#city-list").isVisible(), false);
  await city.fill("platt");
  await options.first().click();
  assert.match(await page.textContent("#heat-plan-summary"), /^Plattling: .*kein Diagramm/);
  assert.match(await page.textContent("#heat-plan-link"), /^Wärmeplan Plattling \(Entwurf, PDF von 2026\)/);
  assert.equal(await page.locator("#heat-plan-chart .mark").count(), 0);
  await city.fill("munchen");
  await city.press("Enter");
  assert.equal(await page.inputValue("#heat-plan-picker input:checked"), "munich");
  assert.equal(await city.inputValue(), "München");
  assert.match(await page.getAttribute("#heat-plan-link a", "href"), /waermeplan\/091620000000\//);
  await city.fill("Dortmund");
  await city.press("Enter");
  assert.match(await page.textContent("#heat-plan-summary"), /noch in Arbeit/);
  assert.equal(await page.locator("#heat-plan-link a").count(), 0);
  await city.fill("bay");
  await city.press("ArrowDown");
  await city.press("ArrowUp");
  assert.equal(await page.locator(`#${await city.getAttribute("aria-activedescendant")} span`).textContent(), "Bayreuth");
  await city.press("Escape");
  assert.equal(await city.inputValue(), "Dortmund", "leaving the list keeps the city");
  await city.fill("Buxtehude");
  await page.getByText("Keine Stadt mit „Buxtehude“").waitFor();
  await city.fill("bayreuth");
  await city.press("Enter");
  assert.equal(await page.locator("#heat-plan-chart .bar-row").count(), 5);
  assert.match(await page.textContent("#heat-plan-chart"), /GWh/);
  await page.click('#heat-plan-picker label:has([value="all"])');
  assert.equal(await city.inputValue(), "");
  assert.equal(await page.locator("#heat-plan-link a").count(), 0);
  await page.click('#demand-picker label:has([value="C"])');
  assert.equal(await page.locator("#demand-chart .bar-row").count(), 3);
  assert.match(await page.textContent("#demand-chart .bars"), /C 2045/);
  await page.click('#scenario-picker label:has([value="C"])');
  assert.match(await page.textContent("#scenario-summary"), /^Szenario C/);
  assert.match(await page.textContent("#blocks-body"), /440/);

  logStep("feature: a chart is read with the keyboard, and Escape closes the tooltip");
  await page.locator("#power-chart .mark").last().scrollIntoViewIfNeeded();
  await page.locator('#power-chart .mark[tabindex="0"]').focus();
  await page.keyboard.press("End");
  await page.waitForSelector(".tooltip.visible");
  assert.match(await page.textContent(".tooltip"), /2025/);
  await page.keyboard.press("Escape");
  assert.equal(await page.locator(".tooltip.visible").count(), 0);

  logStep("feature: a heading links to its section and copies the link");
  await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin: base });
  await page.click('#ausbau-title a');
  assert.equal(await page.evaluate(() => location.hash), "#ausbau");
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), `${base}#ausbau`);
  await page.waitForSelector(".toast", { hasText: "Link zu diesem Abschnitt kopiert" });

  logStep("feature: the navigation marks the section being read");
  await page.click('#sections a[href="#kosten"]');
  await page.waitForSelector('#sections a[href="#kosten"][aria-current]');

  logStep("offline: reload from the cache and use the feature");
  await context.setOffline(true);
  await page.reload();
  await page.click('#scenario-picker label:has([value="A"])');
  assert.match(await page.textContent("#scenario-summary"), /^Szenario A/);
  await context.setOffline(false);

  logStep("installed: the button shows the version, green when it is the latest");
  await page.evaluate(() => dispatchEvent(new Event("appinstalled")));
  assert.equal((await page.locator("#install .label").textContent()).trim(), `v${appVersion}`);
  await page.click("#install");
  await page.waitForSelector('#install[data-state="latest"] use[href="#i-check"]', { state: "attached" });
  await page.keyboard.press("Escape");

  logStep("phone width: no horizontal scrolling");
  for (const width of [320, 360, 768]) assert.equal(await measureOverflow(width), 0, `the page scrolls sideways at ${width} px`);
  await page.setViewportSize({ width: 360, height: 740 });
  await page.evaluate(() => scrollTo(0, 0));
  await saveScreenshot("screenshot-phone.png");
  await page.setViewportSize({ width: 1024, height: 720 });

  logStep("a new version behind a stale CDN arrives, and the page switches to it");
  writeFileSync(manifestPath, realManifest.replace(/"version": "[0-9a-f]+"/, '"version": "feedfeedfeed"'));
  // Like a CDN right after a deploy: the plain URL still gives the old copy; only URLs with a
  // query string (which the CDN has not cached) reach the new file.
  server.override = (path, search) => (path === "/asset-manifest.js" && !search ? realManifest : undefined);
  const reloaded = page.waitForEvent("load", { timeout: 30_000 });
  await page.click("#install"); // opening the dialog looks for a new version
  await reloaded; // nothing is open (isBusy() is false), so it switches by itself
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
  await page.click("#install");
  await page.waitForSelector('#install-dialog [data-version-status][data-state="latest"]');
  assert.match(await page.locator("[data-version-current]").textContent(), /build feedfee/);
  await page.keyboard.press("Escape");

  logStep("a new version that cannot be downloaded: a message, the current version keeps running");
  writeFileSync(manifestPath, realManifest.replace(/"version": "[0-9a-f]+"/, '"version": "deadbeefdead"'));
  server.override = (path, search) => (path === "/src/main.js" && search === "?v=deadbeefdead" ? null : undefined);
  await page.click("#install");
  await page.waitForSelector('#install-dialog [data-version-status][data-state="outdated"]');
  let reloadedAgain = false;
  page.once("load", () => (reloadedAgain = true));
  await page.click("[data-update-now]");
  await page.waitForSelector(".toast.error", { timeout: 30_000 });
  assert.match(await page.locator(".toast.error").last().textContent(), /could not be downloaded/);
  assert.equal(reloadedAgain, false, "no reload into the same old version");
  assert.equal((await page.textContent("[data-update-now]")).trim(), "Update now");
  assert.match(await page.locator("[data-version-current]").textContent(), /build feedfee/);
  await page.keyboard.press("Escape");

  assert.deepEqual(problems, [], "no errors in the console");
  console.log("\nBrowser test passed. Screenshots in docs/.");
} catch (error) {
  mkdirSync(join(ROOT, "test-output"), { recursive: true });
  await page.screenshot({ path: join(ROOT, "test-output", "failure.png") }).catch(() => {});
  if (problems.length) console.error("Console problems:\n" + problems.join("\n"));
  throw error;
} finally {
  server.override = undefined;
  writeFileSync(manifestPath, realManifest);
  await browser.close();
  server.close();
}
