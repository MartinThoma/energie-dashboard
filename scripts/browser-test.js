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
/** How many pairs of numbers in the emissions chart cover each other at this width. */
async function countOverlappingBadges(width) {
  await page.setViewportSize({ width, height: 740 });
  return page.locator("#emissions-chart .milestone .milestone-badge").evaluateAll((badges) => {
    const boxes = badges.map((badge) => badge.getBoundingClientRect());
    return boxes.flatMap((a, i) => boxes.slice(i + 1).filter((b) => Math.hypot(a.x - b.x, a.y - b.y) < a.width)).length;
  });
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
  const figures = ["intro-chart", "sector-chart", "purpose-chart", "emissions-chart", "power-chart", "power-price-chart", "grid-chart", "investment-chart", "capacity-map", "withdrawal-map", "efficiency-chart", "demand-chart", "lull-chart", "distribution-chart", "heat-plan-chart", "heat-demand-chart", "target-chart", "pace-chart", "wind-pipeline-chart", "battery-chart", "cost-chart"];
  for (const id of figures) assert.ok(await page.locator(`#${id} .mark`).count(), `${id} shows no data`);
  assert.equal(await page.locator("figure").count(), await page.locator("figure:has(.source a[href^='https://'])").count(), "a figure has no source");
  assert.equal(await page.locator('a[data-source]:not([href^="https://"])').count(), 0, "a source link in the text is dead");
  mkdirSync(DOCS, { recursive: true });
  await saveScreenshot("screenshot.png");

  logStep("feature: the year, the map and the scenario can be switched");
  await page.click('#power-picker label:has([value="co2"])');
  assert.equal(await page.locator("#power-chart .area.below").count(), 4);
  assert.equal(await page.locator("#power-chart .mark").count(), 21);
  assert.match(await page.locator("#power-chart .mark").last().getAttribute("aria-label"), /^2025 \(vorläufig\): .* ohne CO₂, .* mit CO₂/);
  assert.match(await page.textContent("#power-chart .legend-groups"), /Kernenergie.*Schornstein.*Kohle/s);
  await page.click('#power-picker label:has([value="stack"])');
  await page.click('#year-picker label:has([value="1990"])');
  assert.match(await readTableRow("sector-chart", "Verkehr"), /66[0-9]/);
  assert.equal(await page.locator("#emissions-chart .column").count(), 41);
  assert.equal(await page.locator("#emissions-chart .mark").count(), 37, "a year without a value is no mark");
  assert.equal(await page.locator("#emissions-chart .mark").first().getAttribute("aria-label"), "1990:  1.253 Mio. t");
  assert.match(await page.locator("#emissions-chart .mark").last().getAttribute("aria-label"), /^2030: Ziel, höchstens 439 Mio\. t$/);
  assert.match(await page.locator("#emissions-chart .mark").nth(33).getAttribute("aria-label"), /^2023: .*\. Praktisch nur noch LEDs$/);
  assert.equal(await page.locator("#emissions-chart .milestone").count(), await page.locator('#emissions-chart .milestone-list a[href^="https://"]').count(), "a number in the chart is not explained with a source");
  await page.click('#capacity-picker label:has([value="solar"])');
  assert.equal(await page.locator("#capacity-map svg").getAttribute("aria-label"), "Photovoltaik je Bundesland in GW");
  assert.equal(await page.textContent("#karte-leistung"), "Installierte Leistung in GW");
  await page.click('#capacity-picker label:has([value="pumpedStorage"])');
  assert.match(await page.textContent("#capacity-map"), /Österreich und Luxemburg/);
  assert.equal(await page.locator("#network-map .route").count(), 5);
  const readNetworkPanel = () => page.textContent("#network-map .network-detail");
  const isPanelBesideMap = () => page.evaluate(() => {
    const [map, panel] = ["#network-map svg", "#network-map .network-detail"].map((selector) => document.querySelector(selector).getBoundingClientRect());
    return panel.left >= map.right && panel.top < map.bottom;
  });
  assert.match(await readNetworkPanel(), /Höchstspannungsnetz im Überblick.*Stromkreise 2024.*Quelle/s);
  assert.ok(await isPanelBesideMap(), "on a wide screen the details stand beside the map");
  await page.locator("#network-map .route").first().focus();
  assert.match(await page.textContent("#network-map .network-detail"), /A-Nord.*304 km.*Quelle/s);
  assert.equal(await page.locator("#network-map .route.selected .flow").count(), 1);
  await page.keyboard.press("ArrowRight");
  assert.match(await page.textContent("#network-map .network-detail"), /Ultranet.*2,4 Mrd\. Euro/s);
  await page.click("#network-map .detail-back");
  assert.match(await readNetworkPanel(), /im Überblick/);
  assert.equal(await page.locator("#network-map .selected").count(), 0);
  await page.locator("#network-map .route").first().focus();
  assert.match(await readNetworkPanel(), /A-Nord/);
  await page.locator("#network-map svg").click({ position: { x: 5, y: 5 } });
  assert.match(await readNetworkPanel(), /im Überblick/);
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
  assert.match(await page.textContent("#efficiency-chart .bars"), /Glühlampe.*69 Tage/s);
  assert.equal(await page.locator("#distribution-chart .bar-row").count(), 5);
  await page.click('#distribution-picker label:has([value="km"])');
  assert.equal(await page.locator("#distribution-chart .bar-row").count(), 3);
  assert.equal(await page.locator("#pace-chart .pace-row").count(), 13);
  assert.match(await readTableRow("pace-chart", "Niedersachsen"), /6\.417$/);
  await page.click('#pace-picker label:has([value="solar"])');
  assert.equal(await page.locator("#pace-chart .pace-row").count(), 16);
  assert.equal(await page.locator("#wind-pipeline-chart .bar-row").count(), 13);
  assert.match(await readTableRow("wind-pipeline-chart", "Baden-Württemberg"), /1\.299.*8,6.*305.*1,9/);
  assert.equal(await page.locator("#battery-chart .pace-row").count(), 13);

  logStep("feature: cities can be removed from the comparison of the heat plans and added to it");
  const mixes = page.locator("#heat-plan-chart .mix");
  const getMix = (name) => mixes.filter({ has: page.getByRole("heading", { name, exact: true }) });
  const readMixes = () => mixes.locator("h4").allTextContents();
  const city = page.locator("#heat-plan-city");
  const options = page.locator("#heat-plan-list [role=option]");
  const largestCities = ["Berlin", "Hamburg", "München", "Köln", "Frankfurt am Main"];
  assert.deepEqual(await readMixes(), ["Alle Pläne", ...largestCities]);
  assert.equal(await getMix("Alle Pläne").locator("button").count(), 0);
  assert.equal(await getMix("Hamburg").locator(".bar-row").count(), 4);
  assert.match(await getMix("Hamburg").locator("a").getAttribute("href"), /waermeplan\/020000000000\//);
  await city.click();
  assert.ok(await options.count() > 380, "the list shows all cities before anything is typed");
  await city.fill("koln");
  assert.match(await options.first().textContent(), /Köln.*schon im Vergleich/);
  await city.fill("platt");
  await options.first().click();
  assert.equal(await page.locator("#heat-plan-list").isVisible(), false);
  assert.equal(await city.inputValue(), "", "the field is not ready for the next city");
  assert.match(await page.textContent("#heat-plan-status"), /^Plattling hinzugefügt\. Gas, Öl und Kohle/);
  assert.match(await getMix("Plattling").textContent(), /Schätzung.*Wärmeplan Plattling \(Entwurf, PDF von 2026\)/);
  assert.match(await page.textContent("#heat-plan-notes table"), /Plattling \(Schätzung\), 2045/);
  assert.match(await page.textContent("#heat-plan-notes .plan-notes"), /Plattling: Schätzung, aus Abbildung 50.*„Andere“ ist ab 2035 vor allem Wasserstoff/);
  await city.fill("passau");
  await city.press("Enter");
  assert.match(await getMix("Passau").textContent(), /kein Diagramm.*Wärmeplan Passau/);
  assert.equal(await getMix("Passau").locator(".mark").count(), 0);
  await city.fill("Dortmund");
  await city.press("Enter");
  assert.match(await getMix("Dortmund").textContent(), /noch in Arbeit/);
  assert.equal(await getMix("Dortmund").locator("a").count(), 0);
  await city.fill("bay");
  await city.press("ArrowDown");
  await city.press("ArrowUp");
  assert.equal(await page.locator(`#${await city.getAttribute("aria-activedescendant")} span`).textContent(), "Bayreuth");
  await city.press("Escape");
  assert.equal(await city.inputValue(), "", "leaving the list adds no city");
  await city.fill("Buxtehude");
  await page.getByText("Keine Stadt mit „Buxtehude“").waitFor();
  await city.press("Escape");
  await page.click('#heat-plan-chart button[aria-label="Berlin entfernen"]');
  assert.equal(await page.evaluate(() => document.activeElement.getAttribute("aria-label")), "Hamburg entfernen");
  assert.equal(await page.evaluate(() => location.hash), "#waerme-mix-alle+plattling+passau+dortmund~berlin");
  await page.evaluate(() => (location.hash = "#waerme-mix-koeln"));
  await page.waitForFunction(() => document.querySelectorAll("#heat-plan-chart .mix").length === 2);
  assert.deepEqual(await readMixes(), ["Alle Pläne", "Köln"]);
  await page.click("#heat-plan-reset");
  assert.deepEqual(await readMixes(), ["Alle Pläne", ...largestCities]);
  assert.equal(await page.evaluate(() => location.hash), "#waerme-mix-alle");
  assert.equal(await page.isVisible("#heat-plan-reset"), false);

  logStep("feature: the weeks of the lull chart can be chosen, played and linked");
  const readWeek = () => page.textContent("#lull-week");
  const readLullHash = () => page.evaluate(() => location.hash);
  const waitForWeek = (number) => page.waitForFunction((text) => document.querySelector("#lull-week b").textContent === text, `KW ${number}`, { timeout: 5000 });
  assert.equal(await page.locator("#lull-chart .mark").count(), 168);
  assert.equal(await readWeek(), "KW 3 13. bis 19. Januar");
  assert.equal(await page.textContent("#lull-chart .time-span"), "Dunkelflaute");
  assert.equal(await page.locator("#lull-strip .time-span").count(), 12);
  assert.match(await page.locator("#lull-chart .mark").last().getAttribute("aria-label"), /^Sonntag, 19\. Januar, 23 Uhr \(Dunkelflaute\)/);
  await page.click("#lull-next");
  assert.match(await readWeek(), /^KW 4 /);
  assert.equal(await readLullHash(), "#dunkelflaute-kw-4");
  assert.match(await page.textContent("#lull-status"), /^Kalenderwoche 4, .*Wasserstoff und Import/);
  await page.focus("#lull-slider");
  await page.keyboard.press("End");
  assert.match(await readWeek(), /^KW 52 /);
  assert.equal(await readLullHash(), "#dunkelflaute-kw-52");
  await page.click("#lull-play");
  await waitForWeek(1); // after the last week the year begins again
  await waitForWeek(2);
  assert.equal(await readLullHash(), "#dunkelflaute-kw-52", "the address does not change while the year is playing");
  await page.click("#lull-play");
  const stopped = await readWeek();
  assert.equal(await readLullHash(), `#dunkelflaute-kw-${stopped.match(/\d+/)[0]}`);
  await page.waitForTimeout(1200);
  assert.equal(await readWeek(), stopped, "the year plays on after the stop");
  await page.locator("#lull-strip .week-strip span").nth(6).click();
  assert.match(await readWeek(), /^KW 7 /);
  await page.mouse.move(0, 0); // a mark under the pointer would show its own tooltip
  await page.locator('#lull-chart .mark[tabindex="0"]').focus();
  await page.keyboard.press("ArrowRight");
  assert.match(await page.textContent(".tooltip"), /10\. Februar, 01 Uhr.*Verbrauch.*Wind/s);
  await page.keyboard.press("Escape");
  await page.click("#lull-play");
  await page.evaluate(() => document.querySelector("#quellen").scrollIntoView());
  await page.getByRole("button", { name: "Jahr abspielen" }).waitFor({ state: "attached", timeout: 5000 });

  logStep("feature: the scenario can be switched");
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

  logStep("feature: the CO₂ view of the power generation has a link of its own");
  const readPowerView = () => page.inputValue("#power-picker input:checked");
  const isFigureInView = () => page.evaluate(() => { const { top } = document.getElementById("strom-nach-co2").getBoundingClientRect(); return top >= 0 && top < innerHeight / 2; });
  await page.click('#power-picker label:has([value="co2"])');
  assert.equal(await page.evaluate(() => location.hash), "#strom-nach-co2");
  await page.click("#stromerzeugung a");
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), `${base}#strom-nach-co2`);
  await page.click('#power-picker label:has([value="stack"])');
  assert.equal(await page.evaluate(() => location.hash), "#stromerzeugung");
  await page.evaluate(() => (location.hash = "#strom-nach-co2"));
  await page.waitForSelector("#power-chart .area.below", { state: "attached" });
  const linked = await context.newPage();
  await linked.goto(`${base}#strom-nach-co2`);
  await linked.waitForSelector("#power-chart .area.below", { state: "attached" });
  await linked.close();
  assert.equal(await readPowerView(), "co2");
  await page.waitForFunction(() => scrollY > 0);
  assert.ok(await isFigureInView(), "the link scrolls to the figure");
  await page.evaluate(() => (location.hash = "#stromerzeugung"));
  await page.waitForSelector("#power-chart .area.below", { state: "detached" });
  assert.equal(await readPowerView(), "stack");

  logStep("feature: each view of the network map has a link of its own");
  const readNetworkView = () => page.inputValue("#network-picker input:checked");
  await page.click('#network-picker label:has([value="hydrogen"])');
  assert.equal(await page.evaluate(() => location.hash), "#karte-netze-wasserstoff");
  assert.ok((await page.locator("#network-map .route").count()) > 40);
  assert.equal(await page.locator("#network-map .flow").count(), 0);
  await page.locator('#network-map .route[aria-label*="Moosburg–Dingolfing–Plattling"]').focus();
  const idea = await page.textContent("#network-map .network-detail");
  assert.match(idea, /Idee oder in Prüfung.*angestrebt bis 2035.*Energienetze Bayern.*nicht zum genehmigten Kernnetz.*Quelle.*Stadt Plattling/s);
  assert.doesNotMatch(idea, /Netzentwicklungsplan Gas und Wasserstoff 2025/);
  await page.locator('#network-map .route[aria-label*="Lubmin–Bobbau"]').focus();
  assert.match(await page.textContent("#network-map .network-detail"), /Lubmin–Bobbau.*in Betrieb.*GASCADE.*Quelle/s);
  await page.locator("#network-map .site").last().focus();
  assert.match(await page.textContent("#network-map .network-detail"), /Lingen \(RWE\).*200 MW.*Quelle/s);
  await page.keyboard.press("Escape");
  await page.click("#karte-netze a");
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), `${base}#karte-netze-wasserstoff`);
  await page.evaluate(() => (location.hash = "#karte-netze-gas"));
  await page.waitForSelector("#network-map svg.gas");
  await page.evaluate(() => (location.hash = "#strom-nach-co2"));
  await page.waitForSelector("#power-chart .area.below", { state: "attached" });
  assert.equal(await readNetworkView(), "gas", "a link to another chart leaves the map alone");
  for (const [hash, view] of [["karte-netze", "power"], ["karte-netze-strom", "power"], ["karte-netze-gas", "gas"], ["karte-netze-wasserstoff", "hydrogen"]]) {
    const direct = await context.newPage();
    await direct.goto(`${base}#${hash}`);
    await direct.waitForSelector(`#network-map svg.${view}`);
    await direct.waitForFunction(() => { const { top, bottom } = document.getElementById("karte-netze").getBoundingClientRect(); return top >= 0 && bottom < innerHeight / 2; });
    assert.equal(await direct.evaluate(() => location.hash), `#${hash}`);
    await direct.close();
  }
  await page.evaluate(() => (location.hash = "#karte-netze-strom"));
  await page.waitForSelector("#network-map svg.power");
  await page.click('#power-picker label:has([value="stack"])');

  logStep("feature: each view of every picker has a link of its own");
  const views = await page.locator(".picker input").evaluateAll((inputs) => inputs.map(({ dataset, name, value }) => ({ view: dataset.view, name, value })));
  const readHeadingLink = (target, view) => target.evaluate((id) => document.getElementById(id).closest("figure").querySelector("a.anchor").hash, view);
  const readHash = () => page.evaluate(() => location.hash);
  for (const { view, name, value } of views) {
    const label = page.locator(`.picker label:has([name="${name}"][value="${value}"])`);
    const isChange = !(await label.locator("input").isChecked());
    await label.click();
    assert.equal(await readHeadingLink(page, view), `#${view}`);
    if (isChange) assert.equal(await readHash(), `#${view}`);
  }
  // The links to a city name something the page only creates when the link is opened.
  const cityViews = ["dunkelflaute-kw-7", "waerme-mix-alle", "waerme-mix-koeln", "waerme-mix-alle+passau~berlin", "waermebedarf-je-einwohner+passau~berlin"];
  const isShown = (id) => {
    const heading = document.getElementById(id)?.closest("figure").querySelector("h3");
    const { top, bottom } = heading?.getBoundingClientRect() ?? {};
    return top >= document.getElementById("sections").getBoundingClientRect().bottom - 1 && bottom < innerHeight / 2;
  };
  const checkDirectLink = async ({ view, width }) => {
    const direct = await context.newPage();
    await direct.setViewportSize({ width, height: 740 });
    await direct.goto(`${base}#${view}`);
    await direct.waitForFunction(isShown, view, { timeout: 10_000 }).catch(() => assert.fail(`#${view} does not show its heading at ${width} px`));
    assert.equal(await readHeadingLink(direct, view), `#${view}`);
    const input = views.find((entry) => entry.view === view);
    if (input) assert.equal(await direct.inputValue(`.picker input[name="${input.name}"]:checked`), input.value, view);
    await direct.close();
  };
  const links = [1024, 360].flatMap((width) => [...views.map((entry) => entry.view), ...cityViews].map((view) => ({ view, width })));
  // A few at a time: one after the other takes long, all at once would overload the computer.
  while (links.length) await Promise.all(links.splice(0, 6).map(checkDirectLink));

  logStep("feature: cities can be removed from the comparison of the heat demand and added to it");
  await page.click('#heat-demand-picker label:has([value="total"])');
  const readCities = () => page.locator("#heat-demand-chart .bar-row strong").allTextContents();
  const readFocus = () => page.evaluate(() => document.activeElement.getAttribute("aria-label") ?? document.activeElement.id);
  const removeCity = (name) => page.click(`#heat-demand-chart button[aria-label="${name} entfernen"]`);
  const addCity = async (query) => {
    await page.fill("#heat-demand-city", query);
    await page.press("#heat-demand-city", "Enter");
  };
  assert.deepEqual(await readCities(), largestCities);
  assert.equal(await page.isVisible("#heat-demand-reset"), false);
  await addCity("bremen");
  assert.equal(await page.inputValue("#heat-demand-city"), "", "the field is not ready for the next city");
  await addCity("platt");
  assert.match(await page.textContent("#heat-demand-status"), /Plattling braucht 715 GWh/);
  await page.fill("#heat-demand-city", "koln");
  assert.match(await page.textContent("#heat-demand-list [role=option]"), /Köln.*schon im Vergleich/);
  await page.press("#heat-demand-city", "Enter");
  assert.deepEqual(await readCities(), [...largestCities, "Bremen", "Plattling"]);
  await removeCity("Berlin");
  assert.equal(await readFocus(), "Hamburg entfernen");
  await removeCity("Plattling");
  assert.equal(await readFocus(), "Bremen entfernen");
  assert.deepEqual(await readCities(), [...largestCities.slice(1), "Bremen"]);
  assert.equal(await readHash(), "#waermebedarf-gesamt+bremen~berlin");
  await page.click('#heat-demand-picker label:has([value="person"])');
  assert.equal(await readHash(), "#waermebedarf-je-einwohner+bremen~berlin");
  assert.match(await page.textContent("#heat-demand-notes .plan-notes"), /Bremen: Endenergie\. Ohne das Stahlwerk/);
  for (const name of await readCities()) await removeCity(name);
  assert.match(await page.textContent("#heat-demand-chart"), /Keine Stadt/);
  assert.equal(await readFocus(), "heat-demand-reset");
  await addCity("passau");
  assert.match(await page.textContent("#heat-demand-chart .bars"), /Passau.*keine Angabe/s);
  await page.click("#heat-demand-reset");
  assert.deepEqual(await readCities(), largestCities);
  assert.equal(await readHash(), "#waermebedarf-je-einwohner");
  await page.evaluate(() => (location.hash = "#waermebedarf-gesamt+passau~berlin"));
  await page.waitForFunction(() => document.querySelector("#heat-demand-chart .bars").textContent.includes("Passau"));
  assert.deepEqual(await readCities(), [...largestCities.slice(1), "Passau"]);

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
  for (const width of [320, 360]) assert.equal(await countOverlappingBadges(width), 0, `numbers in the emissions chart overlap at ${width} px`);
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
