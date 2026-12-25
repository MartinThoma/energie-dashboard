#!/usr/bin/env node
// Turns research/waermeplaene/staedte.json and ohne-plan.json into STAEDTE.md, the readable list of all
// city heat plans, into src/heat-plan-links.js, the list the city search of the app looks in, and into
// src/heat-plan-series.js, the shares the app can show as a chart.
// Usage: node scripts/build-heat-plan-notes.mjs
import { readFileSync, writeFileSync } from "node:fs";

const FOLDER = new URL("../research/waermeplaene/", import.meta.url);
const BALANCES = {
  umwelt: "Endenergie mit Umweltwärme",
  strom: "Endenergie, bei Wärmepumpen nur der Strom",
  waerme: "Wärmebedarf (Nutzwärme)",
  unklar: "Endenergie, Umweltwärme unklar",
};
const TOPICS = {
  heute: "Heute", tempo: "Tempo", strom: "Stromnetz", netze: "Wärmenetze", gebaeude: "Gebäude",
  abwaerme: "Abwärme und Quellen", geld: "Kosten", besonderes: "Zu beachten",
};
// The districts of Bavaria from small to large, by the third digit of the municipality key.
const LARGE_CITY = 100_000;
const DISTRICTS = {
  "094": "Oberfranken", "093": "Oberpfalz", "092": "Niederbayern", "096": "Unterfranken",
  "095": "Mittelfranken", "097": "Schwaben", "091": "Oberbayern",
};
/** The app shows these three with every energy carrier, see HEAT_PLANS in src/data.js. */
const SHOWN_IN_DETAIL = ["Berlin", "Hamburg", "München"];
const SHARES = { fossil: "fossil", heatPumps: "waermepumpen", heatNetworks: "waermenetze" };
const formatNumber = (value) => value.toLocaleString("de-DE");

function renderSeries(series) {
  const years = [...new Set([series.gesamtGWh, series.fossil, series.waermenetze, series.waermepumpen]
    .filter(Boolean)
    .flatMap((values) => Object.keys(values)))].sort((a, b) => (a === "heute" ? -1 : b === "heute" ? 1 : a - b));
  const renderRow = (label, values, unit) =>
    `| ${label} | ${years.map((year) => (values[year] === undefined ? "–" : formatNumber(values[year]) + unit)).join(" | ")} |`;
  const page = /^\d/.test(series.seite) ? `S. ${series.seite}` : series.seite;
  const renderKnownRow = (label, values) => (values ? [renderRow(label, values, "%")] : []);
  return [
    `| ${BALANCES[series.bilanz]} (${page}) | ${years.join(" | ")} |`,
    `| --- |${" ---: |".repeat(years.length)}`,
    renderRow("Gesamt in GWh", series.gesamtGWh, ""),
    ...renderKnownRow("Gas, Öl, Kohle", series.fossil),
    ...renderKnownRow("Wärmenetze", series.waermenetze),
    ...renderKnownRow("Wärmepumpen und Strom", series.waermepumpen),
    ...(series.geschaetzt ? ["", `Schätzung: ${series.geschaetzt}.`] : []),
    ...(series.hinweis ? ["", `Hinweis: ${series.hinweis}.`] : []),
  ].join("\n");
}

function renderCity(city) {
  const year = city.planjahr ? `Plan von ${city.planjahr}` : "Jahr des Plans unbekannt";
  const target = city.zieljahr ? `Zieljahr ${city.zieljahr}` : "kein Zieljahr für Wärme";
  const header = `${city.land}, ${formatNumber(city.einwohner)} Einwohner · ${year}`;
  const facts = city.fakten.map((fact) => `- **${TOPICS[fact.thema]}:** ${fact.text}${fact.seite ? ` (S. ${fact.seite})` : ""}`);
  if (!city.datei) return [
    `### ${city.name}`,
    `${header} · [${city.art}](${city.quelle})`,
    city.anmerkung ?? "Nicht ausgewertet: Die Seite lehnt automatische Abrufe ab.",
    facts.join("\n"),
  ].filter(Boolean).join("\n\n");
  return [
    `### ${city.name}`,
    `${header} · ${target} · [${city.art ?? "PDF"}](${city.quelle})`,
    city.zeitreihe ? renderSeries(city.zeitreihe) : "Keine Zeitreihe für die ganze Stadt im Plan.",
    facts.join("\n"),
  ].filter(Boolean).join("\n\n");
}

/** The towns without a public plan, one line for each status. */
function renderMissing(cities) {
  const names = Map.groupBy(cities, (city) => city.status);
  const renderName = ({ name, url }) => (url ? `[${name}](${url})` : name);
  return ["### Ohne auswertbaren Plan", ...[...names].map(([status, group]) => `- **${status}:** ${group.map(renderName).join(", ")}`)].join("\n\n").replaceAll("\n\n- ", "\n- ").replace("\n- ", "\n\n- ");
}

const readJson = (name) => JSON.parse(readFileSync(new URL(name, FOLDER), "utf8"));
const cities = readJson("staedte.json");
const missing = readJson("ohne-plan.json");
const checkLarge = (city) => city.einwohner > LARGE_CITY || city.land !== "BY";
const getDistrict = (city) => DISTRICTS[city.ars.slice(0, 3)];

function renderSection(title, checkMember) {
  const without = missing.filter(checkMember);
  return [`## ${title}`, ...cities.filter(checkMember).map(renderCity), ...(without.length ? [renderMissing(without)] : [])];
}

const sections = [
  renderSection("Großstädte", checkLarge),
  ...Object.values(DISTRICTS).map((district) => renderSection(district, (city) => !checkLarge(city) && getDistrict(city) === district)),
];
const intro = `# Wärmepläne: das Wichtigste je Stadt

Erzeugt aus \`staedte.json\` und \`ohne-plan.json\` mit \`node scripts/build-heat-plan-notes.mjs\`, nicht von Hand ändern.
${cities.length} Städte mit Plan: zuerst die Großstädte, dann die übrigen Städte in Bayern nach Regierungsbezirk, vom kleinsten zum größten; darin nach Einwohnern sortiert. Seiten sind PDF-Seiten, nicht die gedruckten Seitenzahlen.
Anteile verschiedener Städte sind nur bei gleicher Bilanz vergleichbar; warum, steht in der [README](README.md).`;
writeFileSync(new URL("STAEDTE.md", FOLDER), `${[intro, ...sections.flat()].join("\n\n")}\n`);

/** The years for which a plan names the energy and all three shares. */
const getCompleteYears = (series) => Object.keys(series.gesamtGWh)
  .filter((year) => Object.values(SHARES).every((key) => series[key]?.[year] !== undefined))
  .sort((a, b) => (a === "heute" ? -1 : b === "heute" ? 1 : a - b));

/** Why the app cannot draw a plan, a key of MISSING_CHART_REASONS in src/model.js; undefined if it can. */
function getMissingChartReason({ name, datei, zeitreihe: series }) {
  if (SHOWN_IN_DETAIL.includes(name)) return undefined;
  if (!datei) return "unread";
  if (!series) return "noSeries";
  const years = getCompleteYears(series);
  if (years.length < 2 || years[0] !== "heute") return "incomplete";
  // A sum above 100 beyond rounding means that the shares of the plan overlap (Regensburg).
  if (years.some((year) => Object.values(SHARES).reduce((total, key) => total + series[key][year], 0) > 103)) return "overlap";
  return undefined;
}

const links = cities.map((city) => `  ${JSON.stringify({ name: city.name, year: city.planjahr, url: city.quelle, kind: city.art, noChart: getMissingChartReason(city) })},`);
const missingCities = missing.map(({ name, status, url }) => `  ${JSON.stringify({ name, status, url })},`);
writeFileSync(new URL("../src/heat-plan-links.js", import.meta.url), `// Generated by scripts/build-heat-plan-notes.mjs; do not edit by hand. The heat plans of all
// cities with more than 100,000 people and of all towns in Bavaria, largest first. Links from the
// dena data set "Status quo der Kommunalen Wärmeplanung", 08.12.2026, to the data room of the federal
// government, or to the site of the town or its utility. \`kind\` is set where the link is not just a PDF,
// \`noChart\` where the app cannot draw the plan, see MISSING_CHART_REASONS in src/model.js.
export const HEAT_PLAN_LINKS = [
${links.join("\n")}
];
/** Cities of the search without a plan to link to. \`url\`: what the town says about it. */
export const CITIES_WITHOUT_HEAT_PLAN = [
${missingCities.join("\n")}
];
`);

/** The shares of a city that the app draws. */
function createSeries({ name, zieljahr, zeitreihe: series }) {
  const years = getCompleteYears(series);
  const shares = Object.fromEntries(Object.entries(SHARES).map(([group, key]) => [group, years.map((year) => series[key][year])]));
  return { name, target: zieljahr, basis: series.bilanz, page: series.seite, years, total: years.map((year) => series.gesamtGWh[year]), ...shares, estimate: series.geschaetzt, note: series.hinweis };
}

const charted = cities.filter((city) => !SHOWN_IN_DETAIL.includes(city.name) && !getMissingChartReason(city)).map(createSeries);
writeFileSync(new URL("../src/heat-plan-series.js", import.meta.url), `// Generated by scripts/build-heat-plan-notes.mjs; do not edit by hand. Energy for heat in the cities
// whose plan names all three shares for today and at least one later year. \`total\` in GWh, shares in
// percent, rounded; read off a diagram they are right to about 2 points. \`basis\`: what the plan counts,
// see HEAT_BASES in src/model.js. \`page\`: of the PDF that heat-plan-links.js links to. \`estimate\`: how
// the values were obtained where the app has to call them an estimate.
export const HEAT_PLAN_SERIES = [
${charted.map((city) => `  ${JSON.stringify(city)},`).join("\n")}
];
`);
console.log(`${cities.length} plans, ${missing.length} cities without one, ${charted.length} with a chart`);
