// Entry point: draws every figure of the page from data.js through model.js, and wires the
// controls, the share button and the generic install and update modules. The page keeps no user
// data and no unsaved work.

import * as charts from "./charts.js";
import * as data from "./data.js";
import { startInstallButton } from "./install.js";
import { projectToMap } from "./geo.js";
import { addIcons, createIcon } from "./icons.js";
import { GAS_PIPELINES, GAS_STORAGES } from "./grid-gas.js";
import { POWER_LINES } from "./grid-power.js";
import { MAP_ORIGIN, MAP_SIZE, STATE_SHAPES } from "./map-data.js";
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

function renderPowerMix(view) {
  const items = model.getPowerMix();
  items.at(-1).note = "vorläufig";
  const series = model.POWER_SOURCES;
  const options = { items, series, formatValue: formatTwh, formatTick: String, labelEvery: 5 };
  const parts =
    view === "co2"
      ? [
          createElement(
            "div",
            { className: "legend-groups" },
            // Each legend reads like its half of the chart, from the top.
            createElement("div", {}, createElement("p", { text: "Über der Achse: kein CO₂ im Betrieb" }), createLegend(series, [...model.POWER_WITHOUT_CO2].reverse())),
            createElement("div", {}, createElement("p", { text: "Unter der Achse: CO₂ aus dem Schornstein" }), createLegend(series, model.POWER_WITH_CO2)),
          ),
          charts.createColumns({ ...options, ticks: [-400, -200, 0, 200], split: { above: model.POWER_WITHOUT_CO2, below: model.POWER_WITH_CO2, labels: ["ohne CO₂", "mit CO₂"] } }),
          createElement("p", {
            className: "source",
            text: "Biomasse und Abfall stoßen beim Verbrennen CO₂ aus. Beim biogenen Teil zählt die Klimabilanz es als neutral, weil die Pflanzen es vorher aus der Luft geholt haben. Bau der Anlagen und Brennstoffe sind nicht gezählt.",
          }),
        ]
      : [
          createLegend(series, Object.keys(series).reverse()), // the legend reads like the stack, from the top
          charts.createColumns({ ...options, ticks: [0, 200, 400, 600] }),
        ];
  getElement("power-chart").replaceChildren(
    ...parts,
    createPartsTable("Bruttostromerzeugung in TWh", items, series, (value) => formatNumber(value, 1), "Jahr"),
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

/** A legend of lines: `items` are [class, text], `kind` "line", "dashed" or "dot". */
function createLineLegend(items) {
  return createElement(
    "ul",
    { className: "legend" },
    ...items.map(([key, text, kind = "line"]) => createElement("li", {}, createElement("i", { className: `swatch ${kind} c-${key}` }), text)),
  );
}

const formatKm = (km) => `${formatNumber(km)} km`;

/** A list of facts in the detail panel under the grid map. */
function createFactList(rows) {
  return createElement("dl", { className: "fact-list" }, ...rows.filter(Boolean).map(([term, ...values]) => createElement("div", {}, createElement("dt", { text: term }), createElement("dd", {}, ...values))));
}

function createProgress(part, whole) {
  const progress = createElement("progress", { max: whole, value: part, "aria-hidden": "true" }); // the text beside it says the same
  progress.textContent = `${formatNumber((100 * part) / whole)}%`;
  return progress;
}

function describeDcCost(line) {
  if (line.cost) return line.cost.text;
  const { planned, spent } = data.DC_COSTS_BN;
  return `keine Angabe je Leitung. DC3, DC4 und SuedOstLink mit SuedOstLink+ zusammen: ursprünglich ${formatNumber(planned, 1)} Mrd. Euro geplant, rund ${formatNumber(spent, 1)} Mrd. Euro bis November 2025 ausgegeben`;
}

function createDcLineDetail(line) {
  const [from, to] = [line.from[0], line.to[0]];
  return [
    createElement("p", { className: "detail-title" }, createElement("strong", { text: `${line.name} (${line.code})` }), ` ${from} → ${to}`),
    createFactList([
      ["Leistung", `${formatNumber(line.gw)} GW Gleichstrom`],
      ["Baufortschritt", `${formatKm(line.doneKm)} von ${formatKm(line.km)} fertig`, createProgress(line.doneKm, line.km)],
      ["Bauphase", line.phase],
      ["Fertigstellung", `geplant ${line.commissioning}, noch nicht in Betrieb`],
      ["Kosten", describeDcCost(line)],
      ["Bauweise", line.build],
      ["Netzbetreiber", line.operators],
      ["Energiefluss", `meist von Nord nach Süd, von ${from} nach ${to}. Gleichstrom kann auch umgekehrt fließen.`],
    ]),
    createSourceLine(line.source, line.cost?.source ?? "dcCosts"),
  ];
}

function createStorageDetail(storage) {
  const gasLink = (id, text) => createElement("a", { href: data.SOURCES[id].url, rel: "noopener", text });
  return [
    createElement("p", { className: "detail-title" }, createElement("strong", { text: storage.name }), " Untertagespeicher für Erdgas"),
    createFactList([
      ["Arbeitsgas", storage.workingGas === null ? "im Datensatz nur geschätzt" : `${formatNumber(storage.workingGas)} Mio. m³`],
      storage.withdrawal === null ? null : ["Ausspeichern", `bis zu ${formatNumber(storage.withdrawal)} Mio. m³ am Tag`],
      storage.startYear === null ? null : ["In Betrieb seit", String(storage.startYear)],
      ["Füllstand heute", gasLink("gasSupply", "alle deutschen Speicher bei der Bundesnetzagentur"), ", Zeitreihen für ", gasLink("agsi", "Deutschland bei AGSI+ (englisch)")],
    ]),
    createSourceLine("scigridGas"),
  ];
}

/** The panel under the grid map: a hint, then the details of the route or site the reader picked. */
function createDetailPanel(hint) {
  return createElement("div", { className: "network-detail", "aria-live": "polite" }, createElement("p", { className: "detail-hint", text: hint }));
}

function renderPowerNetwork() {
  const lines = data.PLANNED_DC_LINES;
  const routes = lines.map((line) => {
    const [a, b] = [line.from, line.to].map(([, lon, lat]) => projectToMap(lon, lat, MAP_ORIGIN).map(Math.round));
    return {
      key: "dc",
      path: `M${a.join(" ")}L${b.join(" ")}`,
      content: { title: `${line.name} (${line.code})`, rows: [{ series: "dc", value: `${formatNumber(line.gw)} GW`, label: `Gleichstrom, ${line.from[0]} → ${line.to[0]}` }] },
    };
  });
  const layers = ["kv220", "kv380", "dc"].map((key) => ({ key, path: POWER_LINES[key].path }));
  const levels = [
    ["kv380", "380 kV"],
    ["kv220", "220 kV"],
    ["dc", "Gleichstrom, in Betrieb"],
  ];
  const panel = createDetailPanel("Eine gestrichelte Leitung antippen, anklicken oder mit der Tab-Taste wählen: Hier erscheinen Leistung, Baufortschritt, Kosten und Fließrichtung.");
  const showLine = (index) => panel.replaceChildren(...createDcLineDetail(lines[index]));
  getElement("network-map").replaceChildren(
    createLineLegend([...levels, ["dc", "Gleichstrom, im Bau (Verlauf schematisch)", "dashed"]]),
    charts.createNetworkMap({ size: MAP_SIZE, shapes: STATE_SHAPES, layers, routes, className: "power", title: "Höchstspannungsnetz und große Gleichstromleitungen im Bau", onSelect: showLine }),
    panel,
    createElement("p", {
      className: "source",
      text: "Länge der Trassen an Land; die Stromkreislänge ist größer, weil viele Masten zwei oder mehr Stromkreise tragen. Anbindungen der Windparks auf See sind nicht eingezeichnet. Die Leitungen im Bau sind als gerade Linie zwischen ihren Endpunkten gezeichnet; die Trassen verlaufen anders. Wie viel Strom gerade durch eine Leitung fließt, veröffentlichen die Netzbetreiber nicht als offene Daten.",
    }),
    createTable({
      caption: "Höchstspannungsnetz in Deutschland",
      head: ["Leitung", "Länge", "Leistung", "Fertigstellung", "Kosten"],
      rows: [
        ...levels.map(([key, text]) => [text, formatKm(POWER_LINES[key].km), "", "in Betrieb", ""]),
        ...lines.map((line) => [
          `${line.name} (${line.code}), ${line.from[0]} → ${line.to[0]}`,
          `${formatKm(line.km)}, davon ${formatKm(line.doneKm)} fertig`,
          `${formatNumber(line.gw)} GW`,
          `geplant ${line.commissioning}`,
          line.cost ? line.cost.text : "nur gemeinsam angegeben",
        ]),
      ],
    }),
    createSourceLine("osmGrid", "gridExpansion", "map"),
  );
}

function renderGasNetwork() {
  const layers = ["small", "large"].map((key) => ({ key: `gas-${key}`, path: GAS_PIPELINES[key].path }));
  const sites = GAS_STORAGES.map((storage) => ({
    center: storage.center,
    content: { title: storage.name, rows: [{ value: storage.workingGas === null ? "geschätzt" : `${formatNumber(storage.workingGas)} Mio. m³`, label: "Arbeitsgas" }] },
  }));
  const total = GAS_PIPELINES.large.km + GAS_PIPELINES.small.km;
  const panel = createDetailPanel("Einen Speicher antippen, anklicken oder mit der Tab-Taste wählen: Hier erscheinen seine Größe und Links zum aktuellen Füllstand.");
  const showStorage = (index) => panel.replaceChildren(...createStorageDetail(GAS_STORAGES[index]));
  getElement("network-map").replaceChildren(
    createLineLegend([
      ["gas-large", "Fernleitung ab 1.000 mm Durchmesser"],
      ["gas-small", "kleinere Fernleitung"],
      ["storage", "Untertagespeicher", "dot"],
    ]),
    charts.createNetworkMap({ size: MAP_SIZE, shapes: STATE_SHAPES, layers, sites, className: "gas", title: "Ferngasnetz und Gasspeicher", onSelect: showStorage }),
    panel,
    createElement("p", {
      className: "source",
      text: `Datenstand 2021, Leitungen gerade zwischen ihren Knotenpunkten. Der Datensatz enthält rund ${formatKm(total)} der ${formatKm(data.GAS_TRANSMISSION_KM)} Fernleitungen (Monitoringbericht 2025). Die seit Ende 2022 gebauten LNG-Terminals an Nord- und Ostsee fehlen. Gasflüsse je Leitung gibt es nicht als offene Daten.`,
    }),
    createTable({
      caption: "Ferngasnetz und Gasspeicher im Datensatz",
      head: ["Teil", "Länge bzw. Arbeitsgas"],
      rows: [
        ["Fernleitungen ab 1.000 mm Durchmesser", formatKm(GAS_PIPELINES.large.km)],
        ["kleinere Fernleitungen", formatKm(GAS_PIPELINES.small.km)],
        ["Untertagespeicher", `${GAS_STORAGES.length} Speicher`],
        ...GAS_STORAGES.map((storage) => [`Speicher ${storage.name}`, storage.workingGas === null ? "geschätzt" : `${formatNumber(storage.workingGas)} Mio. m³`]),
      ],
    }),
    createSourceLine("scigridGas", "monitoring", "gasSupply", "map"),
  );
}

function renderNetworkMap(kind) {
  if (kind === "gas") renderGasNetwork();
  else renderPowerNetwork();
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
  const { source } = model.REGION_METRICS[metric];
  const abroad = data.PLANTS_ABROAD_MW[metric];
  const note = abroad
    ? createElement("p", { className: "source", text: `Dazu kommen ${formatNumber(abroad / 1000, 1)} GW in ${metric === "pumpedStorage" ? "Österreich und Luxemburg" : "Österreich und der Schweiz"}, die direkt in das deutsche Netz einspeisen.` })
    : "";
  getElement("capacity-map").replaceChildren(createRegionMap(metric, "supply"), note);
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

const CAR_ICONS = { Strom: "bolt", Benzin: "fuel", Diesel: "fuel" };
const HEATER_ICONS = ["heatPump", "heatPump", "radiator", "flame", "drop"];
const LAMP_ICONS = ["led", "compactLamp", "halogen", "bulb"];

function createCarRanges() {
  const cars = model.getCarRanges();
  return [
    charts.createSimpleBars({
      rows: cars.map((car) => ({ label: car.name, icon: createIcon(CAR_ICONS[car.carrier]), hint: car.litres ? `(${formatNumber(car.litres, 1)} Liter ${car.carrier})` : "(Strom)", value: car.km })),
      formatValue: (km) => `${formatNumber(km)} km`,
    }),
    createElement("p", { className: "source", text: "Annahmen: Kompaktwagen; Elektroauto 18 kWh je 100 km mit Ladeverlusten, Benziner 6,5 Liter, Diesel 5,5 Liter je 100 km." }),
    createTable({
      caption: "Reichweite mit 100 kWh",
      head: ["Auto", "Verbrauch je 100 km", "100 kWh sind", "Reichweite"],
      rows: cars.map((car) => [
        car.name,
        car.litres ? `${formatNumber(car.litresPer100Km, 1)} Liter` : `${formatNumber(car.kwhPer100Km)} kWh`,
        car.litres ? `${formatNumber(car.litres, 1)} Liter` : "100 kWh",
        `${formatNumber(car.km)} km`,
      ]),
    }),
    createSourceLine("adacEv", "heatingValues"),
  ];
}

function createHeat() {
  const heaters = model.getHeat();
  return [
    charts.createSimpleBars({
      rows: heaters.map((heater, index) => ({ label: heater.name, icon: createIcon(HEATER_ICONS[index]), hint: `(100 kWh ${heater.carrier})`, value: heater.heat, detail: heater.note })),
      formatValue: (kwh) => `${formatNumber(kwh)} kWh`,
    }),
    createElement("p", { className: "source", text: "Wärmepumpen: Jahresarbeitszahl, im Feldtest gemessen 3,4 (Luft) und 4,3 (Erdreich) im Altbau. Kessel: gerundete Annahmen für den Jahresnutzungsgrad." }),
    createTable({
      caption: "Nutzbare Wärme aus 100 kWh",
      head: ["Heizung", "Energie", "Wärme"],
      rows: heaters.map((heater) => [heater.name, `100 kWh ${heater.carrier}`, `${formatNumber(heater.heat)} kWh`]),
    }),
    createSourceLine("heatPumpField"),
  ];
}

function createLightHours() {
  const lamps = model.getLightHours();
  return [
    charts.createSimpleBars({
      rows: lamps.map((lamp, index) => ({ label: lamp.name, icon: createIcon(LAMP_ICONS[index]), hint: `(${lamp.watts} W)`, value: lamp.hours })),
      formatValue: (hours) => `${formatNumber(hours)} Stunden`,
    }),
    createTable({
      caption: "Stunden Licht mit 800 Lumen aus 100 kWh",
      head: ["Lampe", "Leistung", "Stunden"],
      rows: lamps.map((lamp) => [lamp.name, `${lamp.watts} W`, formatNumber(lamp.hours)]),
    }),
    createSourceLine("lightbulbs"),
  ];
}

const EFFICIENCY_VIEWS = {
  car: { summary: "So weit fährt ein Kompaktwagen mit 100 kWh.", create: createCarRanges },
  heat: { summary: "So viel nutzbare Wärme bringen 100 kWh ins Haus.", create: createHeat },
  light: { summary: "So viele Stunden leuchten 800 Lumen mit 100 kWh, so hell wie eine alte 60‑Watt-Glühlampe.", create: createLightHours },
};

function renderEfficiency(kind) {
  const view = EFFICIENCY_VIEWS[kind];
  getElement("efficiency-summary").textContent = view.summary;
  getElement("efficiency-chart").replaceChildren(...view.create());
}

const DISTRIBUTION_VIEWS = {
  bn: { summary: "Investitionen in Mrd. Euro, ohne reinen Ersatz alter Anlagen", unit: "Mrd. Euro", format: (value) => `${formatNumber(value, 1)} Mrd. Euro` },
  km: { summary: "Leitungen in km, gebaut oder verstärkt; die Umspannwerke zählen hier zur unteren Ebene", unit: "km", format: (value) => formatKm(Math.round(value * 10) * 100) },
};

function renderDistributionPlans(unit) {
  const view = DISTRIBUTION_VIEWS[unit];
  const rows = model.getDistributionPlans(unit);
  const { high, mediumLow } = data.DISTRIBUTION_COVERAGE_PERCENT;
  getElement("distribution-summary").textContent = `${view.summary}.`;
  getElement("distribution-chart").replaceChildren(
    charts.createSimpleBars({ rows: rows.map((row) => ({ ...row, detail: `davon bis 2033: ${view.format(row.until2033)}` })), formatValue: view.format }),
    createElement("p", { className: "source", text: `Die Pläne decken ${high}% der Hochspannung und rund ${mediumLow}% der Mittel- und Niederspannung ab. Nicht gezeigt: ${view.format(model.sumDistribution(unit, ["other"]))} für das Gesamtnetz und Sonstiges.` }),
    createTable({
      caption: `Ausbau der Verteilnetze in ${view.unit}`,
      head: ["Netzebene", "2024 bis 2033", "2034 bis 2045", "zusammen"],
      rows: rows.map((row) => [row.label, view.format(row.until2033), view.format(row.value - row.until2033), view.format(row.value)]),
    }),
    createSourceLine("distributionPlans", "monitoring"),
  );
}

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

/** The sentences above the chart: how fast fossil heating ends, and what happens to networks and demand. */
function describeHeatPlan(plan) {
  const [first, last] = [plan.rows[0], plan.rows.at(-1)];
  const formatPercent = (value) => `${formatNumber(value)}%`;
  const milestones = plan.rows.filter((row) => ["2030", "2040"].includes(row.label));
  if (!milestones.some((row) => row.label > "2030") && !milestones.includes(last)) milestones.push(last);
  const formatFossil = ({ label, parts }) => (parts.fossilHeating < 0.5 ? `${label} keine` : `${label} noch ${formatPercent(parts.fossilHeating)}`);
  const [networksNow, networksThen] = [first, last].map((row) => Math.round(row.parts.heatNetworks));
  const networks = networksNow === networksThen
    ? (networksNow ? `Der Anteil der Wärmenetze bleibt bei ${formatPercent(networksNow)}.` : "Wärmenetze spielen keine Rolle.")
    : `Wärmenetze ${networksThen > networksNow ? "wachsen" : "schrumpfen"} von ${formatPercent(networksNow)} auf ${formatPercent(networksThen)}.`;
  const saving = Math.round(plan.saving);
  const demand = saving ? `${saving > 0 ? "sinkt" : "steigt"} bis ${last.label} um ${formatPercent(Math.abs(saving))}` : `bleibt bis ${last.label} gleich`;
  return `Gas, Öl und Kohle in Heizungen liefern ${milestones.map(formatFossil).join(" und ")} der Energie für Wärme. ${networks} Der Energiebedarf ${demand}.`;
}

/** Draws one heat plan. `energy` formats the energy beside a bar and in the table, `scope` says what the plan counts. */
function drawHeatPlan(plan, { energy, scope, sourceLine }) {
  const formatPercent = (value) => `${formatNumber(value)}%`;
  getElement("heat-plan-summary").replaceChildren(createElement("b", { text: `${plan.name}: ` }), describeHeatPlan(plan));
  getElement("heat-plan-chart").replaceChildren(
    createLegend(model.HEAT_GROUPS),
    // The bars show shares, so every plan has the same scale; the energy stands beside them.
    charts.createStackedBars({ rows: plan.rows, series: model.HEAT_GROUPS, formatValue: formatPercent, formatTotal: (_, row) => `${energy.format(row.energy)} ${energy.unit}` }),
    createElement("p", { className: "source", text: `${scope} Wärmenetze sind heute noch nicht klimaneutral. Die Pläne grenzen verschieden ab, ihre Energiemengen sind nicht direkt vergleichbar.` }),
    createTable({
      caption: `Energie für Wärme, ${plan.name}`,
      head: ["Jahr", ...Object.values(model.HEAT_GROUPS), `Energie in ${energy.unit}`],
      rows: plan.rows.map((row) => [row.label, ...Object.values(row.parts).map(formatPercent), energy.format(row.energy)]),
    }),
    sourceLine,
  );
}

function renderHeatPlan(id) {
  const plan = model.getHeatPlan(id);
  getElement("heat-plan-city").value = "";
  drawHeatPlan(plan, { energy: { unit: "TWh", format: formatAmount }, scope: plan.scope, sourceLine: createSourceLine(plan.source) });
}

function renderCityHeatPlan(name) {
  const plan = model.getCityHeatPlan(name);
  for (const input of getElement("heat-plan-picker").querySelectorAll("input")) input.checked = false;
  const page = /^\d/.test(plan.page) ? `PDF-Seite ${plan.page}` : plan.page;
  const scope = [
    `Zieljahr ${plan.target}.`,
    model.HEAT_BASES[plan.basis],
    plan.note ? `${plan.note}.` : "",
    "„Andere“ sind vor allem Biomasse, Solarwärme und grüne Gase, dazu alles, was der Plan nicht zuordnet. Anteile auf etwa 2 Prozentpunkte genau.",
  ].filter(Boolean).join(" ");
  const sourceLine = createElement("p", { className: "source" }, "Quelle: ", createElement("a", { href: plan.link.url, rel: "noopener", text: `Wärmeplan ${name}` }), ` (${plan.link.year}), ${page}`);
  // A town needs a thousandth of a large city, so all cities are in GWh.
  drawHeatPlan(plan, { energy: { unit: "GWh", format: (value) => formatNumber(value * 1000) }, scope, sourceLine });
}

/** Fills the list of cities and connects it with the radio buttons: one of the two is always chosen. */
function startHeatPlanPicker() {
  const select = getElement("heat-plan-city");
  select.append(...model.getHeatPlanRegions().map(({ region, cities }) =>
    createElement("optgroup", { label: region }, ...cities.map((name) => createElement("option", { value: name, text: name })))));
  select.addEventListener("change", () => (select.value ? renderCityHeatPlan(select.value) : showHeatPlan("all")));
  const picker = getElement("heat-plan-picker");
  // A browser that restores the form after a reload may bring back that no button was chosen.
  if (!picker.querySelector("input:checked")) picker.querySelector("input").checked = true;
  startPicker("heat-plan-picker", renderHeatPlan);
}

function showHeatPlan(id) {
  getElement("heat-plan-picker").querySelector(`[value="${id}"]`).checked = true;
  renderHeatPlan(id);
}

/** Shows a city from the search in the chart and takes the reader there. */
function showCityInChart(name) {
  const detailed = data.HEAT_PLANS.find((plan) => plan.name === name);
  if (detailed) showHeatPlan(detailed.id);
  else {
    getElement("heat-plan-city").value = name;
    renderCityHeatPlan(name);
  }
  getElement("waerme-mix").scrollIntoView();
  getElement("heat-plan-city").focus({ preventScroll: true });
}

const MAX_CITIES = 6;

/** One hit of the city search: the link to the plan and a way to its chart, or what is known about a missing one. */
function createCityItem({ name, year, url, kind = "PDF", status }) {
  const label = status ? `Stand in ${name}` : `Wärmeplan ${name}`;
  const title = url ? createElement("a", { href: url, rel: "noopener", text: label }) : createElement("b", { text: name });
  const item = createElement("li", {}, title, createElement("span", { text: status ?? (year ? `${kind} von ${year}` : kind) }));
  if (data.HEAT_PLANS.some((plan) => plan.name === name) || model.getCityHeatPlan(name)) {
    const button = createElement("button", { type: "button", text: "Im Diagramm zeigen", "aria-label": `Im Diagramm zeigen: ${name}` });
    button.addEventListener("click", () => showCityInChart(name));
    item.append(button);
  }
  return item;
}

/** Lists the cities that match the query, each linked to its heat plan. */
function renderCitySearch() {
  const query = getElement("city-query").value.trim();
  const cities = model.findHeatPlans(query);
  const shown = cities.slice(0, MAX_CITIES);
  const hidden = cities.length - shown.length;
  let status = "";
  if (query && !cities.length) status = `Keine Stadt mit „${query}“ gefunden.`;
  else if (hidden) status = `${cities.length} Städte gefunden, hier die ersten ${MAX_CITIES}.`;
  else if (query) status = cities.length === 1 ? "1 Stadt gefunden." : `${cities.length} Städte gefunden.`;
  getElement("city-status").textContent = status;
  getElement("city-results").replaceChildren(
    ...shown.map(createCityItem),
  );
}

const joinNames = (names) => new Intl.ListFormat("de-DE").format(names);

function renderStatePace(technology) {
  const all = model.getStatePace(technology);
  const rows = all.filter(model.checkNeedsExpansion);
  const omitted = all.filter((row) => !model.checkNeedsExpansion(row)).map((row) => row.name);
  const onTrack = rows.filter((row) => row.gap === 0).map((row) => row.name);
  const shrinking = rows.filter((row) => row.pace < 0).map((row) => row.name);
  const formatPace = (value) => formatNumber(value, 2);
  const isWind = technology === "wind";
  const describeRow = (row) => [
    { value: `${formatPace(row.pace)} GW`, label: "Zubau pro Jahr" },
    { value: `${formatPace(row.needed)} GW`, label: "nötig pro Jahr" },
    { value: `${formatNumber(row.current, 1)} GW`, label: "heute in Betrieb" },
    { value: `${formatNumber(row.plan2037, 1)} GW`, label: "Szenario B 2037" },
    ...(isWind ? [{ value: `${formatNumber(row.approved, 1)} GW`, label: "2026 genehmigt" }] : []),
  ];
  getElement("pace-summary").textContent = `Schnell genug: ${joinNames(onTrack)}. Am meisten fehlt: ${joinNames(rows.slice(0, 3).map((row) => row.name))}.`;
  getElement("pace-chart").replaceChildren(
    createElement(
      "ul",
      { className: "legend" },
      ...[["built", "gebaut, abzüglich Stilllegungen"], ["gap", "fehlt"], ["need", "nötig bis 2037"]].map(([key, text]) => createElement("li", {}, createElement("i", { className: `swatch ${key}` }), text)),
    ),
    charts.createPaceBars({ rows: rows.map((row) => ({ ...row, details: describeRow(row) })), formatValue: formatPace, unit: "GW" }),
    createElement("p", {
      className: "source",
      text: [
        "Die Verteilung auf die Länder ist ein Rechenergebnis der Netzbetreiber, kein Ziel der Länder.",
        isWind ? `Ein einzelnes Jahr sagt nicht alles: ${rows[0].name} hat 2026 Windräder mit ${formatNumber(rows[0].approved, 1)} GW genehmigt, die noch nicht laufen.` : "Nachmeldungen für November fehlen noch, sie machen rund 1% aus.",
        shrinking.length ? `Unter null heißt: In ${joinNames(shrinking)} ging mehr Leistung vom Netz als ans Netz.` : "",
        omitted.length ? `${joinNames(omitted)} brauchen nach dem Plan kaum weiteren Ausbau und sind nur in der Tabelle.` : "",
      ].filter(Boolean).join(" "),
    }),
    createTable({
      caption: `${isWind ? "Wind an Land" : "Photovoltaik"} je Bundesland in GW`,
      head: ["Bundesland", "Zubau pro Jahr", "nötig pro Jahr", "in Betrieb, Nov. 2026", "Szenario B 2037", ...(isWind ? ["2026 genehmigt"] : [])],
      rows: [...all, model.getTotalPace(technology)].map((row) => [row.name, formatPace(row.pace), formatPace(row.needed), formatNumber(row.current, 1), formatNumber(row.plan2037, 1), ...(isWind ? [formatNumber(row.approved, 1)] : [])]),
    }),
    createSourceLine("renewables", "gridPlan"),
  );
}

function renderStateBatteries() {
  const all = model.getStateBatteries();
  // Up to 0.1 GW the plan is no more than a single project.
  const rows = all.filter((row) => row.plan2037 > 0.1);
  const omitted = all.filter((row) => row.plan2037 <= 0.1).map((row) => row.name);
  const formatBattery = (value) => formatNumber(value, 1);
  const describeRow = (row) => [
    { value: `${formatNumber(row.now, 2)} GW`, label: "in Betrieb, November 2026" },
    { value: `${formatBattery(row.plan2037)} GW`, label: "Szenario B 2037" },
  ];
  getElement("battery-chart").replaceChildren(
    createElement(
      "ul",
      { className: "legend" },
      ...[["built", "in Betrieb"], ["gap", "noch nicht gebaut"], ["need", "Plan 2037"]].map(([key, text]) => createElement("li", {}, createElement("i", { className: `swatch ${key}` }), text)),
    ),
    charts.createPaceBars({ rows: rows.map((row) => ({ name: row.name, pace: row.now, needed: row.plan2037, details: describeRow(row) })), formatValue: formatBattery, unit: "GW" }),
    createElement("p", {
      className: "source",
      text: `Der Plan stützt sich auf Projekte, die den Netzbetreibern gemeldet sind. Er ist kein Ziel der Länder und kein berechneter Bedarf. Heimspeicher sind nicht enthalten. ${joinNames(omitted)} haben im Plan höchstens 0,1 GW und sind nur in der Tabelle.`,
    }),
    createTable({
      caption: "Großbatterien je Bundesland in GW",
      head: ["Bundesland", "in Betrieb, Nov. 2026", "Szenario B 2037"],
      rows: [...all, { name: "Deutschland", ...data.BATTERY_TOTALS }].map((row) => [row.name, formatNumber(row.now, 2), formatBattery(row.plan2037)]),
    }),
    createSourceLine("plants", "gridPlan"),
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
startPicker("power-picker", renderPowerMix);
renderGrid();
renderRegions();
startPicker("capacity-picker", renderCapacityMap);
startPicker("network-picker", renderNetworkMap);
addIcons();
startPicker("efficiency-picker", renderEfficiency);
startPicker("demand-picker", renderDemand);
startPicker("distribution-picker", renderDistributionPlans);
startPicker("scenario-picker", renderBuildingBlocks);
renderExpansion();
getElement("city-query").addEventListener("input", renderCitySearch);
renderCitySearch(); // The browser may keep the text of the field over a reload.
startHeatPlanPicker();
startPicker("pace-picker", renderStatePace);
renderStateBatteries();
renderCosts();
renderSources();
linkSources();
startScrollSpy();
getElement("share").addEventListener("click", sharePage);
document.addEventListener("click", copyHeadingLink);
