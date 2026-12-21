// Entry point: draws every figure of the page from data.js through model.js, and wires the
// controls, the share button and the generic install and update modules. The page keeps no user
// data and no unsaved work.

import * as charts from "./charts.js";
import * as data from "./data.js";
import { startInstallButton } from "./install.js";
import { MAP_SIZE, STATE_SHAPES } from "./map-data.js";
import * as model from "./model.js";
import { showToast } from "./toast.js";
import { describeVersion, startUpdates } from "./update.js";

const { createElement, createLegend, createTable } = charts;
const { formatAmount, formatNumber } = model;
const getElement = (id) => document.getElementById(id);
const formatTwh = (value) => `${formatAmount(value)} TWh`;
const formatRoundTwh = (value) => `${formatNumber(value)} TWh`;
const formatGw = (value) => `${formatAmount(value)} GW`;

/** The credit the licence of the map data asks for, with its links. */
function createMapCredit() {
  return [
    "Karte: © ",
    createElement("a", { href: "https://www.bkg.bund.de", rel: "noopener", text: "BKG" }),
    " (2026) ",
    createElement("a", { href: "https://www.govdata.de/dl-de/by-2-0", rel: "noopener", text: "dl-de/by-2-0" }),
    ", ",
    createElement("a", { href: data.SOURCES.map.url, rel: "noopener", text: "Datenquellen" }),
    ", Daten vereinfacht",
  ];
}

function createSourceLine(...ids) {
  const line = createElement("p", { className: "source", text: "Quelle: " });
  ids.forEach((id, index) => {
    const source = data.SOURCES[id];
    if (index) line.append("; ");
    if (id === "map") return line.append(...createMapCredit());
    line.append(createElement("a", { href: source.url, rel: "noopener", text: `${source.publisher}, ${source.title}` }), ` (${source.asOf})`);
  });
  return line;
}

/** Table head and rows for data of the shape { label, total, parts }. */
function createPartsTable(caption, rows, series, formatValue, firstColumn, totalColumn = "Summe") {
  const keys = Object.keys(series).filter((key) => rows.some((row) => row.parts[key] > 0));
  return createTable({
    caption,
    head: [firstColumn, ...keys.map((key) => series[key]), totalColumn],
    rows: rows.map((row) => [row.label, ...keys.map((key) => formatValue(row.parts[key])), formatValue(row.total)]),
  });
}

/** Radio buttons that look like a segmented control; calls `onChange(value)` at once and on every change. */
function startPicker(id, onChange) {
  const picker = getElement(id);
  const readValue = () => picker.querySelector("input:checked").value;
  picker.addEventListener("change", () => onChange(readValue()));
  onChange(readValue());
}

// ---------- Heute ----------

function renderIntroduction() {
  const parts = model.getFinalEnergyByCarrier(2024);
  getElement("intro-chart").replaceChildren(
    charts.createSegmentedBar({ parts, series: model.CARRIERS, title: "Endenergie 2024 nach Energieträgern", formatValue: formatRoundTwh }),
    createLegend(model.CARRIERS),
    createTable({
      caption: "Endenergieverbrauch 2024 nach Energieträgern in TWh",
      head: ["Energieträger", "TWh"],
      rows: Object.entries(parts).map(([key, value]) => [model.CARRIERS[key], formatNumber(value)]),
    }),
    createSourceLine("ageb"),
  );
}

function renderFinalEnergy(year) {
  const rows = model.getFinalEnergy(Number(year));
  getElement("sector-chart").replaceChildren(
    createLegend(model.CARRIERS),
    charts.createStackedBars({ rows, series: model.CARRIERS, formatValue: formatRoundTwh }),
    createPartsTable(`Endenergieverbrauch ${year} in TWh`, rows, model.CARRIERS, (value) => formatNumber(value), "Sektor"),
    createSourceLine("ageb"),
  );
}

function renderEnergyUse() {
  const rows = model.getEnergyUse();
  getElement("purpose-chart").replaceChildren(
    createLegend(model.PURPOSES),
    charts.createStackedBars({ rows, series: model.PURPOSES, formatValue: formatRoundTwh }),
    createPartsTable("Endenergieverbrauch 2024 nach Zweck in TWh", rows, model.PURPOSES, (value) => formatNumber(value), "Sektor"),
    createSourceLine("agebUse"),
  );
}

function renderPowerMix() {
  const items = model.getPowerMix();
  items.at(-1).note = "vorläufig";
  const order = Object.keys(model.POWER_SOURCES).reverse(); // the legend reads like the stack, from the top
  getElement("power-chart").replaceChildren(
    createLegend(model.POWER_SOURCES, order),
    charts.createColumns({ items, series: model.POWER_SOURCES, ticks: [0, 200, 400, 600], formatValue: formatTwh, formatTick: String, labelEvery: 5 }),
    createPartsTable("Bruttostromerzeugung in TWh", items, model.POWER_SOURCES, (value) => formatNumber(value, 1), "Jahr"),
    createSourceLine("bdew"),
  );
}

function renderGrid() {
  getElement("grid-chart").replaceChildren(
    charts.createSimpleBars({
      rows: data.GRID_LEVELS.map((level) => ({ label: level.name, hint: level.range, value: level.length, detail: level.role })),
      formatValue: (value) => `${formatNumber(value * 1000)} km`,
    }),
    createTable({
      caption: "Stromkreislänge je Netzebene 2024",
      head: ["Netzebene", "Spannung", "Länge in km"],
      rows: data.GRID_LEVELS.map((level) => [level.name, level.range, formatNumber(level.length * 1000)]),
    }),
    createSourceLine("monitoring"),
  );
  const series = { investment: "Investitionen" };
  const items = data.TRANSMISSION_INVESTMENT.map(([year, million]) => ({
    label: String(year),
    note: year === 2025 ? "Planwert" : "",
    total: million / 1000,
    parts: { investment: million / 1000 },
  }));
  getElement("investment-chart").replaceChildren(
    charts.createColumns({ items, series, ticks: [0, 5, 10, 15, 20, 25], formatValue: (value) => `${formatNumber(value, 1)} Mrd. €`, formatTick: String, labelEvery: 3 }),
    createTable({
      caption: "Investitionen der Übertragungsnetzbetreiber in Mrd. Euro",
      head: ["Jahr", "Mrd. Euro"],
      rows: items.map((item) => [item.label + (item.note ? ` (${item.note})` : ""), formatNumber(item.total, 1)]),
    }),
    createSourceLine("monitoring"),
  );
}

function createRegionMap(metric, className) {
  const { label, unit } = model.REGION_METRICS[metric];
  const formatValue = (value) => `${formatAmount(value)} ${unit}`;
  const ranked = model.rankStates(metric);
  const points = ranked.map((state) => ({ ...state, center: STATE_SHAPES[state.name].center, note: label }));
  if (metric === "wind") {
    points.push({ name: "Nord- und Ostsee", value: data.CAPACITY_TOTALS_MW.offshore / 1000, center: [150, -45], note: "Wind auf See" });
  }
  const max = Math.max(...points.map((point) => point.value));
  return charts.createBubbleMap({ size: MAP_SIZE, shapes: STATE_SHAPES, points, max, className, title: `${label} je Bundesland in ${unit}`, formatValue });
}

function renderCapacityMap(metric) {
  const { label, source } = model.REGION_METRICS[metric];
  const abroad = data.PLANTS_ABROAD_MW[metric];
  const note = abroad
    ? createElement("p", { className: "source", text: `Dazu kommen ${formatNumber(abroad / 1000, 1)} GW in ${metric === "pumpedStorage" ? "Österreich und Luxemburg" : "Österreich und der Schweiz"}, die direkt in das deutsche Netz einspeisen.` })
    : "";
  getElement("capacity-map").replaceChildren(createRegionMap(metric, "supply"), note);
  getElement("karte-leistung").firstElementChild.textContent = `${label}: installierte Leistung in GW`;
  getElement("capacity-map-source").replaceChildren(createSourceLine(source, "map"));
}

function renderRegions() {
  getElement("withdrawal-map").replaceChildren(createRegionMap("withdrawal", "use"));
  getElement("withdrawal-map-source").replaceChildren(createSourceLine("monitoring", "map"));
  getElement("region-table").replaceChildren(
    createTable({
      caption: "Installierte Leistung und Stromentnahme je Bundesland",
      head: ["Bundesland", "Wind an Land, GW", "Photovoltaik, GW", "Wasserkraft, GW", "Biomasse, GW", "Pumpspeicher, GW", "Kohle und Gas, GW", "Stromentnahme 2024, TWh"],
      rows: data.STATES.map((state) => [
        state.name,
        formatNumber(state.wind / 1000, 1),
        formatNumber(state.solar / 1000, 1),
        formatNumber(state.hydro / 1000, 2),
        formatNumber(state.biomass / 1000, 2),
        formatNumber(state.pumpedStorage / 1000, 2),
        formatNumber(state.fossil, 1),
        formatNumber(model.getWithdrawal(state), 1),
      ]),
    }),
  );
}

// ---------- Ausblick ----------

function renderDemand(scenario) {
  const rows = model.getDemand();
  const { name, summary } = data.SCENARIOS.find((candidate) => candidate.id === scenario);
  getElement("demand-summary").replaceChildren(createElement("b", { text: `${name}: ` }), summary);
  // One scale for all scenarios, so that switching between them shows a real difference.
  const max = Math.max(...rows.map((row) => row.total));
  getElement("demand-chart").replaceChildren(
    createLegend(model.DEMAND_SECTORS),
    charts.createStackedBars({ rows: model.getDemand(scenario), max, series: model.DEMAND_SECTORS, formatValue: formatRoundTwh }),
    createTable({
      caption: "Nettostromverbrauch nach Bereichen und Bruttostromverbrauch in TWh",
      head: ["Szenario", ...Object.values(model.DEMAND_SECTORS), "Netto", "Brutto (mit Netzverlusten und Eigenbedarf)"],
      rows: rows.map((row) => [row.label, ...Object.values(row.parts).map((value) => formatNumber(value, 1)), formatNumber(row.total, 1), formatNumber(row.gross, 1)]),
    }),
    createSourceLine("gridPlan"),
  );
}

function renderBuildingBlocks(scenario) {
  const formatStep = (value) => formatNumber(value, value < 100 ? 1 : 0);
  const { name, summary } = data.SCENARIOS.find((candidate) => candidate.id === scenario);
  getElement("scenario-summary").replaceChildren(createElement("b", { text: `${name}: ` }), summary);
  const body = model.getBuildingBlocks(scenario).map((block) => {
    const cells = block.steps.map((value, index) => {
      const bar = createElement("span", { className: `step step-${index}` });
      bar.style.width = `${Math.max(1, (100 * value) / block.max)}%`;
      return createElement("td", { "data-label": ["2024", "2037", "2045"][index] }, createElement("span", { text: formatStep(value) }), bar);
    });
    // Electrolysis starts at almost nothing: "× 293" would be true but says little.
    const factor = block.factor > 100 ? "neu" : block.factor >= 10 ? `× ${formatNumber(block.factor)}` : `× ${formatNumber(block.factor, 1)}`;
    const head = createElement("th", { scope: "row" }, block.name, createElement("small", { text: block.unit === "GW" ? "Gigawatt" : "Millionen" }));
    return createElement("tr", {}, head, ...cells, createElement("td", { className: "factor", "data-label": "bis 2045", text: factor }));
  });
  getElement("blocks-body").replaceChildren(...body);
}

function renderExpansion() {
  const rows = model.getExpansion();
  getElement("target-chart").replaceChildren(
    charts.createTargets({ rows, formatValue: formatGw }),
    createSourceLine("renewables", "renewablesAct", "offshoreAct"),
  );
  getElement("pace-body").replaceChildren(
    ...rows.map((row) =>
      createElement(
        "tr",
        {},
        createElement("th", { scope: "row", text: row.name }),
        createElement("td", { text: `${formatNumber(row.pace, 1)} GW` }),
        createElement("td", { text: `${formatNumber(row.needed, 1)} GW` }),
        createElement("td", { className: "factor", text: `× ${formatNumber(row.ratio, 1)}` }),
      ),
    ),
  );
}

function renderCosts() {
  const groups = { renewable: "Wind und Sonne", dispatchable: "Regelbare Kraftwerke" };
  const formatRange = ([low, high]) => `${formatNumber(low, 1)} bis ${formatNumber(high, 1)} ct`;
  getElement("cost-chart").replaceChildren(
    createLegend(groups),
    charts.createRanges({ rows: data.GENERATION_COST, ticks: [0, 10, 20, 30, 40, 50], groups, formatRange, formatTick: String }),
    createTable({
      caption: "Stromgestehungskosten neuer Anlagen 2024 in Cent je kWh",
      head: ["Technik", "von", "bis"],
      rows: data.GENERATION_COST.map(({ name, range }) => [name, ...range.map((value) => formatNumber(value, 1))]),
    }),
    createSourceLine("generationCost"),
  );
}

function renderSources() {
  getElement("source-list").replaceChildren(
    ...Object.values(data.SOURCES).map((source) =>
      createElement(
        "li",
        {},
        createElement("a", { href: source.url, rel: "noopener", text: source.title }),
        createElement("span", { text: `${source.publisher}, ${source.asOf}` }),
      ),
    ),
  );
}

/** Links [data-source] in the text to their source, so that addresses live in data.js only. */
function linkSources() {
  for (const link of document.querySelectorAll("a[data-source]")) {
    link.href = data.SOURCES[link.dataset.source].url;
    link.rel = "noopener";
  }
}

// ---------- Navigation and sharing ----------

/** Marks the section being read in the navigation bar and keeps that entry visible on phones. */
function startScrollSpy() {
  const nav = getElement("sections");
  const links = new Map([...nav.querySelectorAll("a")].map((link) => [link.hash.slice(1), link]));
  const observer = new IntersectionObserver(
    (entries) => {
      const entered = entries.find((entry) => entry.isIntersecting);
      if (!entered) return;
      for (const link of links.values()) link.removeAttribute("aria-current");
      const link = links.get(entered.target.id);
      link.setAttribute("aria-current", "location");
      nav.scrollTo({ left: link.offsetLeft - nav.clientWidth / 2 + link.offsetWidth / 2 });
    },
    { rootMargin: "-30% 0px -65% 0px" },
  );
  for (const id of links.keys()) observer.observe(getElement(id));
}

async function sharePage() {
  const current = document.querySelector('#sections a[aria-current="location"]');
  const url = new URL(current?.hash ?? "", location.href.split("#")[0]).href;
  try {
    if (navigator.share) await navigator.share({ title: document.title, url });
    else {
      await navigator.clipboard.writeText(url);
      showToast("Link kopiert.");
    }
  } catch (error) {
    // AbortError: the user closed the share sheet, which is no failure.
    if (error.name !== "AbortError") showToast(`Der Link ließ sich nicht kopieren: ${url}`, { duration: 15_000 });
  }
}

/**
 * A click on a heading goes to it, which puts its link into the address bar, and also copies the
 * link: an installed app has no address bar to copy it from.
 */
async function copyHeadingLink(event) {
  const link = event.target.closest("a.anchor");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const url = new URL(link.hash, location.href.split("#")[0]).href;
  try {
    await navigator.clipboard.writeText(url);
    showToast("Link zu diesem Abschnitt kopiert.");
  } catch {
    // No clipboard (plain http in the local network, or permission denied): show the link instead.
    showToast(`Link zu diesem Abschnitt: ${url}`, { duration: 15_000 });
  }
}

let install = null;
const updates = startUpdates({
  isBusy: () => false,
  confirmLoss: () => true,
  onChange: (status) => {
    install?.refresh();
    getElement("version").textContent = `Version ${describeVersion(status.current)}`;
  },
  toast: showToast,
});
install = startInstallButton({ button: getElement("install"), dialog: getElement("install-dialog"), toast: showToast, updates });

renderIntroduction();
startPicker("year-picker", renderFinalEnergy);
renderEnergyUse();
renderPowerMix();
renderGrid();
renderRegions();
startPicker("capacity-picker", renderCapacityMap);
startPicker("demand-picker", renderDemand);
startPicker("scenario-picker", renderBuildingBlocks);
renderExpansion();
renderCosts();
renderSources();
linkSources();
startScrollSpy();
getElement("share").addEventListener("click", sharePage);
document.addEventListener("click", copyHeadingLink);
