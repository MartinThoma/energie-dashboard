// Entry point: draws every figure of the page from data.js through model.js, and wires the
// controls, the share button and the generic install and update modules. The page keeps no user
// data and no unsaved work.

import * as charts from "./charts.js";
import { startCitySearch } from "./city-search.js";
import * as data from "./data.js";
import { startInstallButton } from "./install.js";
import { projectToMap } from "./geo.js";
import { addIcons, createIcon } from "./icons.js";
import { GAS_PIPELINES, GAS_STORAGES } from "./grid-gas.js";
import { POWER_LINES } from "./grid-power.js";
import * as lull from "./lull.js";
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

/** Puts the link to the shown view into the heading of the figure and, if the reader chose it, into the address bar. */
function linkView(figure, view, isChoice) {
  figure.querySelector("a.anchor").hash = view;
  // Not for the first drawing of the page and not for a link, whose address is already there.
  if (isChoice) history.replaceState(history.state, "", `#${view}`);
}

/**
 * Radio buttons that look like a segmented control; calls `onChange(value)` at once and on every change.
 * Every view has an address of its own, the `data-view` of its button: the link of the heading and the
 * address bar follow the choice, and opening the link chooses the view.
 */
function startPicker(id, onChange) {
  const picker = getElement(id);
  const figure = picker.closest("figure");
  const showChecked = (isChoice) => {
    const { value, dataset } = picker.querySelector("input:checked");
    linkView(figure, dataset.view, isChoice);
    onChange(value);
  };
  const checkLinkedView = () => {
    const input = [...picker.querySelectorAll("input")].find(({ dataset }) => `#${dataset.view}` === location.hash);
    if (input) input.checked = true;
    return Boolean(input);
  };
  checkLinkedView();
  showChecked(false);
  picker.addEventListener("change", () => showChecked(true));
  addEventListener("hashchange", () => checkLinkedView() && showChecked(false));
}

/** Makes `figure` the target of a link that has no element in index.html, such as the one to a city. */
function placeViewTarget(figure, view) {
  figure.querySelector(".view-target.dynamic")?.remove();
  if (document.getElementById(view)) return;
  figure.prepend(createElement("span", { className: "view-target dynamic", id: view }));
}

/**
 * A chart of the five largest cities, each of which the reader can remove, and any other city can be added.
 * The elements of the chart have ids that begin with `prefix`. `draw(cities, createRemoveButton)` draws it.
 * `getLink(cities)` is the address of the view, and `readLink(address)` returns its cities or undefined.
 * `getNote` says what is special about a city in the list, `describeCity` what a screen reader hears about
 * an added one. Returns a function to call when something else about the view has changed.
 */
function startCityComparison({ prefix, draw, getLink, readLink, getNote, describeCity }) {
  const getPart = (part) => getElement(`${prefix}-${part}`);
  const [chart, reset] = [getPart("chart"), getPart("reset")];
  const figure = chart.closest("figure");
  let cities = model.LARGEST_CITIES;

  function createRemoveButton(name) {
    const button = createElement("button", { type: "button", className: "button ghost remove", "aria-label": `${name} entfernen`, title: `${name} entfernen` }, createIcon("close"));
    button.addEventListener("click", () => removeCity(name));
    return button;
  }

  function showCities(isChoice) {
    const link = getLink(cities);
    placeViewTarget(figure, link);
    linkView(figure, link, isChoice);
    reset.hidden = !model.createCityChoice(cities);
    draw(cities, createRemoveButton);
  }

  function changeCities(names, message) {
    cities = model.orderCities(names);
    showCities(true);
    getPart("status").textContent = message;
  }

  function addCity(name) {
    setSearchedCity("");
    if (!cities.includes(name)) changeCities([...cities, name], `${name} hinzugefügt. ${describeCity(name)}`);
  }

  /** The button that had the focus is gone, so the one that takes its place gets it. */
  function removeCity(name) {
    const index = cities.indexOf(name);
    changeCities(cities.filter((city) => city !== name), `${name} entfernt.`);
    const buttons = chart.querySelectorAll(".remove");
    (buttons[index] ?? buttons[index - 1] ?? reset).focus();
  }

  function readAddress() {
    const names = readLink(decodeURIComponent(location.hash.slice(1)));
    cities = names ?? cities;
    return Boolean(names);
  }

  const setSearchedCity = startCitySearch({
    input: getPart("city"),
    list: getPart("list"),
    status: getPart("hits"),
    getNote: (city) => (cities.includes(city.name) ? "schon im Vergleich" : getNote(city)),
    onChoose: addCity,
  });
  reset.addEventListener("click", () => {
    changeCities(model.LARGEST_CITIES, "Die fünf größten Städte im Vergleich.");
    chart.querySelector(".remove").focus();
  });
  addEventListener("hashchange", () => {
    if (!readAddress()) return;
    showCities(false);
    // The browser looked for the target before it existed.
    document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  });
  readAddress();
  showCities(false);
  return () => showCities(true);
}

// ---------- Heute ----------

function renderIntroduction() {
  const parts = model.getFinalEnergyByCarrier(2024);
  getElement("intro-chart").replaceChildren(
    charts.createSegmentedBar({ parts, series: model.CARRIERS, title: "Endenergie 2024 nach Energieträgern", formatValue: formatRoundTwh, emphasis: "electricity" }),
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

/** What the numbers in the chart of the emissions stand for, each with its source. */
function createMilestoneList() {
  const items = data.EMISSION_MILESTONES.map(({ year, title, text, source }, index) => {
    const { url, publisher } = data.SOURCES[source];
    return createElement(
      "li",
      {},
      charts.createMilestoneBadge(index + 1),
      createElement("p", {}, createElement("strong", { text: `${year}: ${title}.` }), ` ${text} (`, createElement("a", { href: url, rel: "noopener", text: publisher }), ")."),
    );
  });
  return createElement("ol", { className: "milestone-list" }, ...items);
}

function renderEmissions() {
  const items = model.getEmissions();
  getElement("emissions-chart").replaceChildren(
    charts.createColumns({
      items,
      series: "emissions",
      ticks: [0, 500, 1000, 1500],
      formatValue: (value) => `${formatNumber(value)} Mio. t`,
      formatTick: (value) => formatNumber(value),
      formatLabel: (value) => formatNumber(value),
      labelEvery: 10,
      milestones: data.EMISSION_MILESTONES,
    }),
    createElement("p", { className: "milestone-hint", text: "Die Nummern zeigen, wann etwas geschah, nicht wie viel CO₂ es sparte." }),
    createMilestoneList(),
    createTable({
      caption: "Treibhausgase in Mio. t CO₂-Äquivalent",
      head: ["Jahr", "Mio. t"],
      rows: items.filter((item) => item.value !== null).map((item) => [item.label + (item.note ? ` (${item.note})` : ""), formatNumber(item.value)]),
    }),
    createSourceLine("emissions", "climateAct"),
  );
}

function renderPowerPrice() {
  const rows = model.getPowerPrice();
  const formatPrice = (value) => `${formatNumber(value, 1)} ct`;
  getElement("power-price-chart").replaceChildren(
    charts.createSimpleBars({ rows, formatValue: formatPrice }),
    createTable({
      caption: "Strompreis für Haushalte 2026 in Cent je kWh",
      head: ["Bestandteil", "Cent je kWh"],
      rows: [...rows.map((row) => [row.label, formatNumber(row.value, 2)]), ["Zusammen, gerundet", formatNumber(data.POWER_PRICE_2026.total, 1)]],
    }),
    createSourceLine("powerPrice"),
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
          charts.createAreas({ ...options, ticks: [-400, -200, 0, 200], split: { above: model.POWER_WITHOUT_CO2, below: model.POWER_WITH_CO2, labels: ["ohne CO₂", "mit CO₂"] } }),
          createElement("p", {
            className: "source",
            text: "Biomasse und Abfall stoßen beim Verbrennen CO₂ aus. Beim biogenen Teil zählt die Klimabilanz es als neutral, weil die Pflanzen es vorher aus der Luft geholt haben. Bau der Anlagen und Brennstoffe sind nicht gezählt.",
          }),
        ]
      : [
          createLegend(series, Object.keys(series).reverse()), // the legend reads like the stack, from the top
          charts.createAreas({ ...options, ticks: [0, 200, 400, 600] }),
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
  const items = data.TRANSMISSION_INVESTMENT.map(([year, million]) => ({
    label: String(year),
    isPlanned: year === 2025,
    note: year === 2025 ? "Planwert" : "",
    value: million / 1000,
  }));
  getElement("investment-chart").replaceChildren(
    charts.createColumns({
      items,
      series: "investment",
      ticks: [0, 5, 10, 15, 20, 25],
      formatValue: (value) => `${formatNumber(value, 1)} Mrd. €`,
      formatTick: String,
      formatLabel: (value) => formatNumber(value, 1),
      labelEvery: 3,
    }),
    createTable({
      caption: "Investitionen der Übertragungsnetzbetreiber in Mrd. Euro",
      head: ["Jahr", "Mrd. Euro"],
      rows: items.map((item) => [item.label + (item.note ? ` (${item.note})` : ""), formatNumber(item.value, 1)]),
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

/** A legend for the parts of one quantity, such as built and missing: `items` are [class, text]. */
function createStateLegend(items) {
  return createElement("ul", { className: "legend" }, ...items.map(([key, text]) => createElement("li", {}, createElement("i", { className: `swatch ${key}` }), text)));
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

/**
 * A network map and its panel, side by side on wide screens. The panel shows the `overview` of the whole
 * network, and the details of the route or site the reader picks until they go back to the overview.
 */
function createNetworkView(mapOptions, overview, createDetail) {
  const panel = createElement("div", { className: "network-detail", "aria-live": "polite", tabindex: "-1" }, ...overview);
  const backButton = createElement("button", { className: "button small detail-back", type: "button", text: "Zurück zur Übersicht" });
  const showDetail = (index) => panel.replaceChildren(...createDetail(index), backButton);
  const map = charts.createNetworkMap({ size: MAP_SIZE, shapes: STATE_SHAPES, ...mapOptions, onSelect: showDetail });
  const showOverview = () => {
    charts.clearSelection(map);
    panel.replaceChildren(...overview);
  };
  backButton.addEventListener("click", () => {
    showOverview();
    panel.focus({ preventScroll: true }); // the button is gone, and the map would select a mark again
  });
  map.addEventListener("click", (event) => event.target.closest(".mark") || showOverview());
  return createElement("div", { className: "network-view" }, map, panel);
}

/** The panel's content while nothing is picked: facts about the whole network and what can be picked. */
function createOverview(title, rows, hint, ...sources) {
  return [
    createElement("p", { className: "detail-title" }, createElement("strong", { text: title })),
    createFactList(rows),
    createElement("p", { className: "detail-hint", text: hint }),
    createSourceLine(...sources),
  ];
}

function createPowerOverview() {
  const { total, operating } = data.EXPANSION_LAW_KM;
  const lines = data.PLANNED_DC_LINES;
  const extraHigh = data.GRID_LEVELS.find(({ id }) => id === "extraHigh");
  return createOverview(
    "Das Höchstspannungsnetz im Überblick",
    [
      ["Stromkreise 2024", formatKm(extraHigh.length * 1000)],
      ["Aufgabe", "Strom über weite Strecken zwischen den Regionen und mit dem Ausland austauschen"],
      ["Gesetzlich geplanter Ausbau", `${formatKm(operating)} von ${formatKm(total)} in Betrieb`, createProgress(operating, total)],
      ["Große Gleichstromleitungen im Bau", `${lines.length} mit zusammen ${formatNumber(lines.reduce((sum, { gw }) => sum + gw, 0))} GW`],
      ["Höchste Last 2024", `${formatNumber(data.GRID_FACTS.peakLoad, 1)} GW`],
      ["Netzbetreiber", "50Hertz, Amprion, TenneT und TransnetBW"],
    ],
    "Eine gestrichelte Leitung antippen, anklicken oder mit der Tab-Taste wählen: Dann stehen hier Leistung, Baufortschritt, Kosten und Fließrichtung.",
    "monitoring",
    "gridMonitoring",
    "gridExpansion",
  );
}

function createGasOverview() {
  const { gasStorages, gasStorageTwh, gasFillNovember2026, gasFillTarget, gasConsumption2025Twh, gasImportShares } = data.SECURITY;
  return createOverview(
    "Das Gasnetz im Überblick",
    [
      ["Fernleitungen Ende 2024", formatKm(data.GAS_TRANSMISSION_KM)],
      ["Gasverbrauch 2025", `${formatNumber(gasConsumption2025Twh)} TWh`],
      ["Einfuhr 2025", `Norwegen ${formatNumber(gasImportShares.norway)}%, Niederlande ${formatNumber(gasImportShares.netherlands)}%, Belgien ${formatNumber(gasImportShares.belgium)}%, LNG über deutsche Häfen ${formatNumber(gasImportShares.lng, 1)}%`],
      ["Untertagespeicher", `${formatNumber(gasStorages)} mit zusammen ${formatNumber(gasStorageTwh, 1)} TWh`],
      ["Füllstand am 1. November 2026", `${formatNumber(gasFillNovember2026)}%, Vorgabe ${formatNumber(gasFillTarget)}%`, createProgress(gasFillNovember2026, 100)],
    ],
    "Einen Speicher antippen, anklicken oder mit der Tab-Taste wählen: Dann stehen hier seine Größe und Links zum aktuellen Füllstand.",
    "monitoring",
    "gas2025",
    "gasStorageBdew",
    "gasScenarios",
  );
}

function createHydrogenOverview() {
  const { operatingKm, nextKm, coreKm, coreYear, electrolysisMw, electrolysisBuildingMw, industryKm } = data.HYDROGEN;
  return createOverview(
    "Das Wasserstoffnetz im Überblick",
    [
      ["Genehmigtes Kernnetz", `${formatKm(operatingKm)} von ${formatKm(coreKm)} in Betrieb`, createProgress(operatingKm, coreKm)],
      ["Ausbau", `rund ${formatKm(nextKm)} mehr bis Ende 2027, das ganze Kernnetz bis ${coreYear}`],
      ["Elektrolyseure in Betrieb", `${formatNumber(electrolysisMw)} MW Ende September 2026. Anlagen in der Inbetriebnahme wie Lingen zählen dort noch nicht mit.`],
      ["Elektrolyseure im Bau oder beschlossen", `${formatNumber(electrolysisBuildingMw)} MW`],
      ["Ältere Leitungen der Chemieindustrie, nicht eingezeichnet", `rund ${formatKm(industryKm.rhineRuhr)} an Rhein und Ruhr, ${formatKm(industryKm.centralGermany)} um Leuna und Bitterfeld, ${formatKm(industryKm.heide)} von Heide nach Brunsbüttel`],
    ],
    "Eine Leitung oder einen Elektrolyseur antippen, anklicken oder mit der Tab-Taste wählen: Dann stehen hier Stand, Länge oder Leistung und die Quelle.",
    "hydrogenFnb",
    "hydrogenCoreGrid",
    "hydrogenMonitor",
    "hydrogenIndustry",
  );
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
  getElement("network-map").replaceChildren(
    createLineLegend([...levels, ["dc", "Gleichstrom, im Bau (Verlauf schematisch)", "dashed"]]),
    createNetworkView({ layers, routes, className: "power", title: "Höchstspannungsnetz und große Gleichstromleitungen im Bau" }, createPowerOverview(), (index) => createDcLineDetail(lines[index])),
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
  getElement("network-map").replaceChildren(
    createLineLegend([
      ["gas-large", "Fernleitung ab 1.000 mm Durchmesser"],
      ["gas-small", "kleinere Fernleitung"],
      ["storage", "Untertagespeicher", "dot"],
    ]),
    createNetworkView({ layers, sites, className: "gas", title: "Ferngasnetz und Gasspeicher" }, createGasOverview(), (index) => createStorageDetail(GAS_STORAGES[index])),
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

const HYDROGEN_STATUS = { operating: "in Betrieb", building: "im Bau", planned: "konkret geplant", idea: "Idee oder in Prüfung" };

function createHydrogenLineDetail(line) {
  const isOperating = line.status === "operating";
  return [
    createElement("p", { className: "detail-title" }, createElement("strong", { text: line.name }), ` Wasserstoffleitung${line.status === "idea" ? "," : ""} ${HYDROGEN_STATUS[line.status]}`),
    createFactList([
      ["Verlauf (schematisch)", line.via.join(" → ")],
      ["Länge", line.km === null ? "keine Angabe" : formatKm(line.km)],
      line.stage && ["Planungsstand", line.stage],
      ["Fertigstellung", isOperating ? line.date : `${line.status === "idea" ? "angestrebt" : "geplant"} ${line.date}`],
      line.build && ["Bauweise", line.build],
      line.operators && ["Betreiber", line.operators],
      line.ids && ["Nummer im Netzentwicklungsplan", line.ids],
    ]),
    line.note ? createElement("p", { text: line.note }) : "",
    createSourceLine(...new Set([line.source, ...(line.ids ? ["hydrogenStatus"] : []), ...(line.km === null ? [] : ["hydrogenCoreGrid"])])),
  ];
}

function createElectrolyserDetail(plant) {
  return [
    createElement("p", { className: "detail-title" }, createElement("strong", { text: plant.name }), ` Elektrolyseur${plant.producing ? "" : " im Bau"}`),
    createFactList([
      ["Elektrische Leistung", `${formatNumber(plant.mw)} MW`],
      ["Stand", plant.date],
    ]),
    plant.note ? createElement("p", { text: plant.note }) : "",
    createSourceLine(plant.source),
  ];
}

/** Length of a line through these points of the map. */
const measurePath = (points) => points.slice(1).reduce((sum, [x, y], index) => sum + Math.hypot(x - points[index][0], y - points[index][1]), 0);

function renderHydrogenNetwork() {
  const lines = data.HYDROGEN_LINES;
  const plants = data.ELECTROLYSERS;
  const projectPlace = ([lon, lat]) => projectToMap(lon, lat, MAP_ORIGIN).map(Math.round);
  // Ideas first, then the longest line first: what is further along or shorter lies on top and can still be picked.
  const drawnLines = lines
    .map((line) => ({ ...line, points: line.via.map((place) => projectPlace(data.HYDROGEN_PLACES[place])) }))
    .sort((a, b) => (b.status === "idea") - (a.status === "idea") || measurePath(b.points) - measurePath(a.points));
  const routes = drawnLines.map((line) => ({
    key: "hydrogen",
    status: line.status,
    hasFlow: false,
    path: `M${line.points.map((point) => point.join(" ")).join("L")}`,
    content: { title: line.name, rows: [{ series: "hydrogen", value: line.km === null ? "Länge offen" : formatKm(line.km), label: HYDROGEN_STATUS[line.status] }] },
  }));
  const drawnPlants = [...plants].reverse(); // the largest one that produces hydrogen on top
  const sites = drawnPlants.map((plant) => ({
    center: projectPlace(plant.at),
    isOpen: !plant.producing,
    content: { title: `Elektrolyseur ${plant.name}`, rows: [{ value: `${formatNumber(plant.mw)} MW`, label: plant.producing ? "erzeugt Wasserstoff" : "im Bau" }] },
  }));
  const createDetail = (index) => (index < lines.length ? createHydrogenLineDetail(drawnLines[index]) : createElectrolyserDetail(drawnPlants[index - lines.length]));
  getElement("network-map").replaceChildren(
    createLineLegend([
      ["hydrogen", "Leitung in Betrieb"],
      ["hydrogen", "im Bau", "dashed"],
      ["hydrogen", "konkret geplant", "dotted"],
      ["hydrogen", "Idee oder in Prüfung (nur Süddeutschland)", "faint"],
      ["storage", "Elektrolyseur ab 20 MW, erzeugt Wasserstoff", "dot"],
      ["storage", "Elektrolyseur im Bau", "ring"],
    ]),
    createNetworkView({ layers: [], routes, sites, className: "hydrogen", title: "Wasserstoffleitungen und große Elektrolyseure" }, createHydrogenOverview(), createDetail),
    createElement("p", {
      className: "source",
      text: "Leitungen gerade zwischen ihren Orten, die Trassen verlaufen anders. „Konkret geplant“ heißt: in der Entwurfsplanung oder weiter, oder ein Raumordnungs- oder Genehmigungsverfahren läuft oder wird vorbereitet. Der Umsetzungsstand ist vom September 2025, spätere Baubeginne und Inbetriebnahmen sind aus Meldungen ergänzt. „Idee oder in Prüfung“ heißt: Projektidee, Grundlagenermittlung oder Machbarkeitsprüfung. Die Linienart zeigt den Planungsstand, nicht die Genehmigung: Diese blassen Leitungen gehören zum genehmigten Kernnetz, nur Moosburg–Dingolfing–Plattling nicht. Solche frühen Planungen sind nur für Bayern und Baden-Württemberg eingezeichnet. Es fehlen auch Stichleitungen unter 10 km, außer dem Zubringer nach Moosburg, und Leitungen innerhalb von Berlin und Hamburg.",
    }),
    createElement("p", {
      className: "source",
      text: "Die Elektrolyseure sind eine Auswahl aus veröffentlichten Meldungen. Der Elektrolyseur in Leuna (24 MW) ist nach Auskunft des Landes vom Juli 2026 nicht im regulären Betrieb und deshalb nicht eingezeichnet.",
    }),
    createTable({
      caption: "Wasserstoffleitungen und große Elektrolyseure",
      head: ["Leitung oder Elektrolyseur", "Stand", "Länge bzw. Leistung", "Fertigstellung"],
      rows: [
        ...lines.map((line) => [line.name, HYDROGEN_STATUS[line.status], line.km === null ? "keine Angabe" : formatKm(line.km), line.date]),
        ...plants.map((plant) => [`Elektrolyseur ${plant.name}`, plant.producing ? "erzeugt Wasserstoff" : "im Bau", `${formatNumber(plant.mw)} MW`, plant.date]),
      ],
    }),
    createSourceLine("hydrogenStatus", "hydrogenCoreGrid", "plattlingHeatPlan", "electrolysisLeuna", "geonames", "map"),
  );
}

function renderNetworkMap(kind) {
  if (kind === "gas") renderGasNetwork();
  else if (kind === "hydrogen") renderHydrogenNetwork();
  else renderPowerNetwork();
}

function createRegionMap(metric, series) {
  const { label, unit } = model.REGION_METRICS[metric];
  const formatValue = (value) => `${formatAmount(value)} ${unit}`;
  const ranked = model.rankStates(metric);
  const points = ranked.map((state) => ({ ...state, center: STATE_SHAPES[state.name].center, note: label }));
  if (metric === "wind") {
    points.push({ name: "Nord- und Ostsee", value: data.CAPACITY_TOTALS_MW.offshore / 1000, center: [150, -45], note: "Wind auf See" });
  }
  const max = Math.max(...points.map((point) => point.value));
  return charts.createBubbleMap({ size: MAP_SIZE, shapes: STATE_SHAPES, points, max, series, title: `${label} je Bundesland in ${unit}`, formatValue });
}

/** Bubbles have the colour the energy source has in the other charts; coal and gas share the one of gas. */
const CAPACITY_SERIES = { wind: "wind", solar: "solar", hydro: "hydro", biomass: "biomass", pumpedStorage: "hydro", fossil: "gas" };

function renderCapacityMap(metric) {
  const { source } = model.REGION_METRICS[metric];
  const abroad = data.PLANTS_ABROAD_MW[metric];
  const note = abroad
    ? createElement("p", { className: "source", text: `Dazu kommen ${formatNumber(abroad / 1000, 1)} GW in ${metric === "pumpedStorage" ? "Österreich und Luxemburg" : "Österreich und der Schweiz"}, die direkt in das deutsche Netz einspeisen.` })
    : "";
  getElement("capacity-map").replaceChildren(createRegionMap(metric, CAPACITY_SERIES[metric]), note);
  getElement("capacity-map-source").replaceChildren(createSourceLine(source, "map"));
}

function renderRegions() {
  getElement("withdrawal-map").replaceChildren(createRegionMap("withdrawal", "withdrawal"));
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
const CARRIER_SERIES = { Strom: "electricity", Benzin: "oil", Diesel: "oil", Heizöl: "oil", Erdgas: "gas" };
const HEATER_ICONS = ["heatPump", "heatPump", "radiator", "flame", "drop"];
const LAMP_ICONS = ["led", "compactLamp", "halogen", "bulb"];

function createCarRanges() {
  const cars = model.getCarRanges();
  return [
    charts.createSimpleBars({
      rows: cars.map((car) => ({ label: car.name, series: CARRIER_SERIES[car.carrier], icon: createIcon(CAR_ICONS[car.carrier]), hint: car.litres ? `(${formatNumber(car.litres, 1)} Liter ${car.carrier})` : "(Strom)", value: car.km })),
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
      rows: heaters.map((heater, index) => ({ label: heater.name, series: CARRIER_SERIES[heater.carrier], icon: createIcon(HEATER_ICONS[index]), hint: `(100 kWh ${heater.carrier})`, value: heater.heat, detail: heater.note })),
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

function createLightDays() {
  const lamps = model.getLightDays();
  return [
    charts.createSimpleBars({
      rows: lamps.map((lamp, index) => ({ label: lamp.name, series: CARRIER_SERIES.Strom, icon: createIcon(LAMP_ICONS[index]), hint: `(${lamp.watts} W)`, value: lamp.days })),
      formatValue: (days) => `${formatNumber(days)} Tage`,
    }),
    createTable({
      caption: "Tage Dauerlicht mit 800 Lumen aus 100 kWh",
      head: ["Lampe", "Leistung", "Tage"],
      rows: lamps.map((lamp) => [lamp.name, `${lamp.watts} W`, formatNumber(lamp.days)]),
    }),
    createSourceLine("lightbulbs"),
  ];
}

const EFFICIENCY_VIEWS = {
  car: { summary: "So weit fährt ein Kompaktwagen mit 100 kWh.", create: createCarRanges },
  heat: { summary: "So viel nutzbare Wärme bringen 100 kWh ins Haus.", create: createHeat },
  light: { summary: "So viele Tage brennt eine Lampe mit 100 kWh rund um die Uhr. Alle Lampen sind mit 800 Lumen so hell wie eine alte 60‑Watt-Glühlampe.", create: createLightDays },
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
    createStateLegend([["first", "bis 2033"], ["later", "2034 bis 2045"]]),
    charts.createSimpleBars({ rows: rows.map((row) => ({ ...row, firstPart: row.until2033, detail: `davon bis 2033: ${view.format(row.until2033)}` })), formatValue: view.format }),
    createElement("p", { className: "source", text: `Die Pläne decken ${high}% der Hochspannung und rund ${mediumLow}% der Mittel- und Niederspannung ab. Nicht gezeigt: ${view.format(model.sumDistribution(unit, ["other"]))} für das Gesamtnetz und Sonstiges.` }),
    createTable({
      caption: `Ausbau der Verteilnetze in ${view.unit}`,
      head: ["Netzebene", "2024 bis 2033", "2034 bis 2045", "zusammen"],
      rows: rows.map((row) => [row.label, view.format(row.until2033), view.format(row.value - row.until2033), view.format(row.value)]),
    }),
    createSourceLine("distributionPlans", "monitoring"),
  );
}

const TRAIT_ICONS = { power: "bolt", renewables: "windTurbine", hydrogenDemand: "molecule", hydrogenImports: "ship", flexibility: "battery", largeConsumers: "factory" };

function renderScenarioProfile(scenario) {
  const rows = model.getScenarioProfile().map((trait) => ({ ...trait, icon: createIcon(TRAIT_ICONS[trait.id]) }));
  getElement("scenario-profile").replaceChildren(
    createElement("p", { className: "chart-title", text: `Szenario ${scenario} im Vergleich mit den anderen` }),
    charts.createLevelTracks({ rows, levels: data.SCENARIO_LEVELS, selected: scenario }),
    createElement("p", { className: "source", text: "Schematische Einordnung der Netzbetreiber (Abbildung 3), keine Messwerte. Wie viel Wasserstoff eingeführt wird, legt der Plan nicht fest." }),
    createTable({
      caption: `Einordnung der Szenarien, Stufe 1 (niedrig) bis ${data.SCENARIO_LEVELS} (hoch)`,
      head: ["Merkmal", ...data.SCENARIOS.map(({ name }) => name)],
      rows: rows.map((row) => [row.name, ...row.scenarios.map(({ level }) => String(level))]),
    }),
    createSourceLine("gridPlan"),
  );
}

function renderDemand(scenario) {
  renderScenarioProfile(scenario);
  const rows = model.getDemand();
  const { name, summary } = data.SCENARIOS.find((candidate) => candidate.id === scenario);
  getElement("demand-summary").replaceChildren(createElement("b", { text: `${name}: ` }), summary);
  // One scale for all scenarios, so that switching between them shows a real difference.
  const max = Math.max(...rows.map((row) => row.total));
  getElement("demand-chart").replaceChildren(
    createElement("p", { className: "chart-title", text: "Nettostromverbrauch nach Bereichen" }),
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

const LULL_STEP_MS = 900;
/** GW without decimals: the calculation is not more exact than that. */
const formatHourGw = (value) => (value < 0.5 ? "unter 1 GW" : `${formatNumber(value)} GW`);

/** Draws the week hour by hour, its key figures and its days as a table. */
function drawLullWeek(week) {
  const spans = lull.getWeekLulls(week.number);
  const items = week.hours.map((hour, index) => ({
    label: `${lull.formatHour(hour.time)}${spans.some(({ start, end }) => index >= start && index < end) ? " (Dunkelflaute)" : ""}`,
    parts: hour.parts,
    demand: hour.demand,
    rows: Object.keys(lull.LULL_USES).filter((key) => hour.uses[key] > 0).map((key) => ({ label: lull.LULL_USES[key], value: formatHourGw(hour.uses[key]) })),
  }));
  const days = lull.getDays(week);
  const chart = getElement("lull-chart");
  const notes = getElement("lull-notes");
  const isTableOpen = notes.querySelector(".table-view")?.open ?? false;
  charts.hideTooltip();
  chart.replaceChildren(
    charts.createWeekAreas({ items, days, spans, spanName: "Dunkelflaute", series: lull.LULL_SOURCES, demandName: "Verbrauch", ticks: [0, 100, 200, 300], max: 340, formatValue: formatHourGw, formatTick: String }),
  );
  notes.replaceChildren(
    createTable({
      caption: `Strom in Kalenderwoche ${week.number}, ${week.dates}, in GWh je Tag`,
      head: ["Tag", ...Object.values(lull.LULL_SOURCES), "Verbrauch", ...Object.values(lull.LULL_USES), "Stunden in einer Dunkelflaute"],
      rows: days.map((day) => [`${day.name} ${day.date}`, ...[...Object.values(day.parts), day.demand, ...Object.values(day.uses), day.lullHours].map((value) => formatNumber(value))]),
    }),
    createSourceLine("smard", "dwd", "gridPlanResults", "gridPlan"),
  );
  notes.querySelector(".table-view").open = isTableOpen;
  getElement("lull-week").replaceChildren(createElement("b", { text: `KW ${week.number}` }), ` ${week.dates}`);
  const { shares } = week;
  for (const [id, value] of [["renewable", shares.renewable], ["hydrogen", shares.hydrogenPower], ["import", shares.imports]]) getElement(`lull-${id}`).textContent = formatShare(value);
  getElement("lull-backup").textContent = `${formatNumber(lull.getBackup(lull.findHardestHour(week.hours)))} GW`;
}

/**
 * The weeks of the lull chart: a slider, buttons for the next and the previous week, and one that plays the
 * year until the reader stops it. The link follows the week, but not while the year is playing.
 */
function startLullWeeks() {
  const [chart, slider, play, status] = ["lull-chart", "lull-slider", "lull-play", "lull-status"].map(getElement);
  const figure = chart.closest("figure");
  let timer = null;

  const describeWeek = ({ number, dates, shares }) => `Kalenderwoche ${number}, ${dates}: ${formatShare(shares.renewable)} Wind und Sonne, ${formatShare(shares.hydrogenPower + shares.imports)} Wasserstoff und Import${lull.getWeekLulls(number).length ? ", mit Dunkelflaute" : ""}`;
  const getWeek = () => lull.LULL_YEAR[slider.valueAsNumber - 1];

  function showWeek(number) {
    slider.value = number;
    slider.setAttribute("aria-valuetext", describeWeek(getWeek()));
    getElement("lull-strip").querySelector(".current")?.classList.remove("current");
    getElement("lull-strip").querySelectorAll("span")[number - 1].classList.add("current");
    drawLullWeek(getWeek());
  }

  function linkWeek(isChoice) {
    const link = lull.createWeekLink(slider.value);
    placeViewTarget(figure, link);
    linkView(figure, link, isChoice);
  }

  function showPlayButton(isPlaying) {
    play.replaceChildren(createIcon(isPlaying ? "pause" : "play"), isPlaying ? "Anhalten" : "Jahr abspielen");
  }

  /** `isChoice` is false when the reader has left the figure: the address may already name another section. */
  function stopPlaying(isChoice) {
    if (timer === null) return;
    clearInterval(timer);
    timer = null;
    showPlayButton(false);
    linkWeek(isChoice);
    status.textContent = describeWeek(getWeek());
  }

  const getNeighbour = (step) => ((slider.valueAsNumber - 1 + step + lull.WEEK_COUNT) % lull.WEEK_COUNT) + 1;

  function chooseWeek(number) {
    stopPlaying(false);
    showWeek(number);
    linkWeek(true);
  }

  function moveWeek(step) {
    chooseWeek(getNeighbour(step));
    status.textContent = describeWeek(getWeek());
  }

  play.addEventListener("click", () => {
    if (timer !== null) return stopPlaying(true);
    status.textContent = "";
    showPlayButton(true);
    showWeek(getNeighbour(1));
    timer = setInterval(() => showWeek(getNeighbour(1)), LULL_STEP_MS);
  });
  getElement("lull-previous").addEventListener("click", () => moveWeek(-1));
  getElement("lull-next").addEventListener("click", () => moveWeek(1));
  slider.addEventListener("input", () => {
    stopPlaying(false);
    showWeek(slider.valueAsNumber);
  });
  slider.addEventListener("change", () => linkWeek(true));
  // The hour that has the focus would vanish with the next week.
  chart.addEventListener("focusin", () => stopPlaying(true));
  document.addEventListener("visibilitychange", () => document.hidden && stopPlaying(false));
  new IntersectionObserver(([entry]) => entry.isIntersecting || stopPlaying(false)).observe(figure);

  const strip = charts.createWeekStrip({
    weeks: lull.LULL_YEAR.map((week) => ({ parts: week.shares })),
    series: { hydrogenPower: "", imports: "" },
    max: lull.getBackupShare(lull.HARDEST_WEEK),
    spans: lull.LULLS,
    hours: lull.WEEK_COUNT * lull.HOURS_PER_WEEK,
  });
  // For the mouse: the slider below does the same with the keyboard and by touch.
  strip.addEventListener("click", (event) => {
    const index = [...strip.children].indexOf(event.target.closest("span"));
    if (index >= 0) chooseWeek(index + 1);
  });
  getElement("lull-strip").replaceChildren(strip);
  getElement("lull-months").replaceChildren(
    ...lull.LULL_YEAR.filter(({ month }, index) => month !== lull.LULL_YEAR[index - 1]?.month).map(({ month, number }) => {
      const label = createElement("span", { text: month });
      label.style.left = `${(100 * (number - 1)) / lull.WEEK_COUNT}%`;
      return label;
    }),
  );
  getElement("lull-legend").replaceChildren(createLegend({ consumption: "Verbrauch", lull: "Dunkelflaute", ...lull.LULL_SOURCES }, ["lull", "consumption", ...Object.keys(lull.LULL_SOURCES).reverse()]));

  const readAddress = () => lull.readWeekLink(location.hash.slice(1));
  addEventListener("hashchange", () => {
    const number = readAddress();
    if (!number) return;
    stopPlaying(false);
    showWeek(number);
    linkWeek(false);
    // The browser looked for the target before it existed.
    getElement(lull.createWeekLink(number)).scrollIntoView();
  });
  showPlayButton(false);
  showWeek(readAddress() ?? lull.HARDEST_WEEK.number);
  linkWeek(false);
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

/** The course of a plan in sentences: how fast fossil heating ends, and what happens to networks and demand. */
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

/** The link to the plan of a city, or to what the city says about a plan that is not public yet. */
function createPlanLink({ name, year, url, kind = "PDF", status }) {
  if (!url) return [];
  const link = createElement("a", { href: url, rel: "noopener", text: status ? `Stand in ${name}` : `Wärmeplan ${name}` });
  return status ? [link] : [link, ` (${year ? `${kind} von ${year}` : kind})`];
}

/** Why there is no chart for a city: how far its plan is, or what the plan leaves out. */
const explainMissingMix = ({ status, noChart }) => (status ? `${status}.` : model.MISSING_CHART_REASONS[noChart]);

const ALL_PLANS = "Alle Pläne";
const formatShare = (value) => `${formatNumber(value)}%`;
/** Cities are in GWh, because a town needs a thousandth of a large city; the sum of all plans is in TWh. */
const formatMixEnergy = (name, energy) => (name === ALL_PLANS ? `${formatNumber(energy)} TWh` : `${formatNumber(energy * 1000)} GWh`);

/** One small chart of the comparison: a bar for every year of the plan. All bars are as long, because they show shares. */
function createMix({ name, plan, city }, removeButton) {
  const basis = plan ? `${plan.estimate ? "Schätzung. " : ""}${model.HEAT_BASIS_NAMES[plan.basis]}` : explainMissingMix(city);
  return createElement("div", { className: "mix" },
    createElement("div", { className: "mix-head" }, createElement("h4", { text: name }), removeButton),
    plan ? charts.createStackedBars({ rows: plan.rows, series: model.HEAT_GROUPS, formatValue: formatShare, formatTotal: (_, row) => formatMixEnergy(name, row.energy) }) : null,
    createElement("p", { className: "mix-note", text: basis }),
    city?.url ? createElement("p", { className: "mix-note" }, ...createPlanLink(city)) : null,
  );
}

/** What a plan counts and where its figures are. */
function createMixNote({ name, plan, city }) {
  const page = /^\d/.test(plan?.page) ? `PDF-Seite ${plan.page}` : plan?.page;
  const text = !plan
    ? explainMissingMix(city)
    : plan.scope ?? [plan.estimate ? `Schätzung, ${plan.estimate}.` : "", `Zieljahr ${plan.target}.`, model.HEAT_BASES[plan.basis], plan.note ? `${plan.note}.` : ""].filter(Boolean).join(" ");
  const source = data.SOURCES[plan?.source];
  const link = source ? [createElement("a", { href: source.url, rel: "noopener", text: `${source.publisher}, ${source.title}` }), ` (${source.asOf})`] : createPlanLink(city);
  return createElement("li", {}, createElement("b", { text: `${name}: ` }), text, ...(link.length ? [" ", ...link] : []), page ? `, ${page}` : "");
}

function drawHeatMixes(cities, createRemoveButton) {
  const mixes = [{ name: ALL_PLANS, plan: model.getHeatPlan("all") }, ...cities.map((name) => ({ name, plan: model.getHeatMix(name), city: model.getCity(name) }))];
  getElement("heat-plan-chart").replaceChildren(
    createLegend(model.HEAT_GROUPS),
    createElement("div", { className: "mixes" }, ...mixes.map((mix) => createMix(mix, mix.city ? createRemoveButton(mix.name) : null))),
  );
  const source = createSourceLine("heatPlansAll");
  source.append("; Wärmepläne der Städte, siehe „Quellen und was die Pläne zählen“");
  getElement("heat-plan-notes").replaceChildren(
    createElement("p", {
      className: "source",
      text: "Keine Rangliste: Die Pläne zählen Verschiedenes, was genau, steht unter jeder Stadt. Zählt bei Wärmepumpen nur der Strom, sieht ihr Anteil kleiner aus. „Andere“ sind meist Biomasse, Solarwärme und grüne Gase, dazu alles, was der Plan nicht zuordnet. Wärmenetze sind heute noch nicht klimaneutral. Anteile auf etwa 2 Prozentpunkte genau.",
    }),
    createElement("details", { className: "table-view" }, createElement("summary", { text: "Quellen und was die Pläne zählen" }), createElement("ul", { className: "plan-notes" }, ...mixes.map(createMixNote))),
    createTable({
      caption: "Energie für Wärme nach den Wärmeplänen",
      head: ["Plan und Jahr", ...Object.values(model.HEAT_GROUPS), "Energie"],
      rows: mixes.filter(({ plan }) => plan).flatMap(({ name, plan }) =>
        plan.rows.map((row) => [`${name}${plan.estimate ? " (Schätzung)" : ""}, ${row.label}`, ...Object.values(row.parts).map(formatShare), formatMixEnergy(name, row.energy)])),
    }),
    source,
  );
}

function startHeatMixes() {
  getElement("heat-plan-summary").replaceChildren(createElement("b", { text: "Alle ausgewerteten Pläne zusammen: " }), describeHeatPlan(model.getHeatPlan("all")));
  const view = "waerme-mix-";
  startCityComparison({
    prefix: "heat-plan",
    draw: drawHeatMixes,
    getLink: (cities) => view + model.createMixChoice(cities),
    readLink: (address) => (address.startsWith(view) ? model.readMixChoice(address.slice(view.length)) : undefined),
    getNote: model.getCityNote,
    describeCity: (name) => {
      const plan = model.getHeatMix(name);
      return plan ? describeHeatPlan(plan) : explainMissingMix(model.getCity(name));
    },
  });
}

// ---------- Ausblick: Wärmebedarf der Städte ----------

const demandPicker = getElement("heat-demand-picker");
const demandViews = [...demandPicker.querySelectorAll("input")];

const formatPeople = (people) => (people >= 1_000_000 ? `${formatNumber(people / 1_000_000, 2)} Mio. Einwohner` : `${formatNumber(Math.round(people / 1000))}.000 Einwohner`);
const formatPerPerson = (value) => `${formatNumber(value, 1)} MWh`;
const formatGwhTotal = (value) => `${formatNumber(value)} GWh`;

/** One sentence about an added city, for those who cannot see the change in the chart. */
function describeDemand({ label, gwh, perPerson, parts, total }) {
  if (!gwh) return `${label}: ${model.getDemandNote(model.getCity(label))}.`;
  const share = parts.households ? `, davon ${formatNumber((100 * parts.households) / total)}% für Haushalte` : "";
  return `${label} braucht ${formatGwhTotal(gwh)} im Jahr, ${formatPerPerson(perPerson)} je Einwohner${share}.`;
}

/** What the plan of a city counts, with the page: the figures of two plans are hardly ever the same quantity. */
function createDemandNote({ label, kind, page, note, gwh }) {
  const link = createPlanLink(model.getCity(label));
  if (!gwh) return createElement("li", {}, createElement("b", { text: `${label}: ` }), `${model.getDemandNote(model.getCity(label))}. `, ...link);
  const place = /^\d/.test(page) ? `PDF-Seite ${page.replace("-", " bis ").replace(", ", " und ")}` : page;
  return createElement("li", {}, createElement("b", { text: `${label}: ` }), `${model.DEMAND_KINDS[kind]}. ${note ? `${note}. ` : ""}`, ...link, `, ${place}`);
}

/** The plans are too many for the source line, so it points to their list; the population has a source of its own. */
function createDemandSource() {
  const { publisher, asOf, url } = data.SOURCES.population;
  return createElement("p", { className: "source" }, "Quelle: Wärmepläne der Städte, siehe „Quellen und was die Pläne zählen“; Einwohner: ", createElement("a", { href: url, rel: "noopener", text: publisher }), ` (${asOf})`);
}

function drawHeatDemand(cities, createRemoveButton) {
  const isPerPerson = demandPicker.querySelector("input:checked").value === "person";
  const formatValue = isPerPerson ? formatPerPerson : formatGwhTotal;
  const formatTotal = (value) => (value ? formatValue(value) : "keine Angabe");
  const rows = model.compareHeatDemand(cities, isPerPerson).map((row) => ({
    ...row,
    hint: row.people ? formatPeople(row.people) : "",
    details: row.gwh ? [{ value: isPerPerson ? formatGwhTotal(row.gwh) : formatPerPerson(row.perPerson), label: isPerPerson ? "insgesamt" : "je Einwohner" }, { value: model.DEMAND_KINDS[row.kind], label: "nennt der Plan" }] : [],
  }));
  if (!rows.length) {
    getElement("heat-demand-chart").replaceChildren(createElement("p", { className: "empty-chart", text: "Keine Stadt im Vergleich." }));
    getElement("heat-demand-notes").replaceChildren();
    return;
  }
  const used = Object.keys(model.HEAT_USERS).filter((key) => rows.some((row) => row.parts[key]));
  const showPart = (row, key) => (row.parts[key] ? formatValue(row.parts[key]).replace(/\s.*$/, "") : "–");
  getElement("heat-demand-chart").replaceChildren(
    createLegend(model.HEAT_USERS, used),
    charts.createStackedBars({ rows, series: model.HEAT_USERS, formatValue, formatTotal, createAction: ({ label }) => createRemoveButton(label) }),
  );
  getElement("heat-demand-notes").replaceChildren(
    createElement("p", {
      className: "source",
      text: "Keine Rangliste: Manche Pläne zählen die Prozesswärme der Industrie mit, andere nicht. Manche nennen die Endenergie, die in die Heizung geht, andere den kleineren Wärmebedarf, also die Wärme, die herauskommt. Auf drei Stellen gerundet.",
    }),
    createElement("details", { className: "table-view" }, createElement("summary", { text: "Quellen und was die Pläne zählen" }), createElement("ul", { className: "plan-notes" }, ...rows.map(createDemandNote))),
    createTable({
      caption: `Energie für Wärme heute in ${isPerPerson ? "MWh je Einwohner" : "GWh"}`,
      head: ["Stadt", "Einwohner", ...used.map((key) => model.HEAT_USERS[key]), "Summe", "Der Plan nennt"],
      rows: rows.map((row) => [row.label, row.people ? formatNumber(row.people) : "–", ...used.map((key) => showPart(row, key)), formatTotal(row.total).replace(/\s[GM]Wh$/, ""), model.DEMAND_KINDS[row.kind] ?? "–"]),
    }),
    createDemandSource(),
  );
}

/** Takes view and cities from an address such as "waermebedarf-gesamt+leipzig~berlin". */
function readDemandLink(address) {
  const [, view, choice] = address.match(/^([^+~]*)(.*)$/);
  const input = demandViews.find(({ dataset }) => dataset.view === view);
  if (!input) return undefined;
  input.checked = true;
  return model.readCityChoice(choice);
}

function startHeatDemand() {
  const showDemand = startCityComparison({
    prefix: "heat-demand",
    draw: drawHeatDemand,
    getLink: (cities) => demandPicker.querySelector("input:checked").dataset.view + model.createCityChoice(cities),
    readLink: readDemandLink,
    getNote: model.getDemandNote,
    describeCity: (name) => describeDemand(model.compareHeatDemand([name], false)[0]),
  });
  demandPicker.addEventListener("change", showDemand);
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
  const countTurbines = ({ name }) => data.STATE_TURBINES[name] ?? data.TURBINES_TOTAL;
  const describeRow = (row) => [
    { value: `${formatPace(row.pace)} GW`, label: "Zubau pro Jahr" },
    { value: `${formatPace(row.needed)} GW`, label: "nötig pro Jahr" },
    { value: `${formatNumber(row.current, 1)} GW`, label: "heute in Betrieb" },
    ...(isWind ? [{ value: formatNumber(countTurbines(row)), label: "Windräder heute" }] : []),
    { value: `${formatNumber(row.plan2037, 1)} GW`, label: "Szenario B 2037" },
    ...(isWind ? [{ value: `${formatNumber(row.approved, 1)} GW`, label: "2026 genehmigt" }] : []),
  ];
  getElement("pace-summary").textContent = `Schnell genug: ${joinNames(onTrack)}. Am meisten fehlt: ${joinNames(rows.slice(0, 3).map((row) => row.name))}.`;
  getElement("pace-chart").replaceChildren(
    createStateLegend([["built", "gebaut, abzüglich Stilllegungen"], ["gap", "fehlt"], ["need", "nötig bis 2037"]]),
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
      head: ["Bundesland", "Zubau pro Jahr", "nötig pro Jahr", "in Betrieb, Nov. 2026", "Szenario B 2037", ...(isWind ? ["2026 genehmigt", "Windräder in Betrieb"] : [])],
      rows: [...all, model.getTotalPace(technology)].map((row) => [row.name, formatPace(row.pace), formatPace(row.needed), formatNumber(row.current, 1), formatNumber(row.plan2037, 1), ...(isWind ? [formatNumber(row.approved, 1), formatNumber(countTurbines(row))] : [])]),
    }),
    createSourceLine("renewables", "gridPlan"),
  );
}

function renderWindPipeline() {
  const all = model.getWindPipeline();
  // The city states have five approved turbines between them.
  const rows = all.filter((row) => row.turbines > 5);
  const omitted = all.filter((row) => row.turbines <= 5).map((row) => row.name);
  const describeStage = ({ turbines, gw }) => `${formatNumber(turbines)} (${formatNumber(gw, 1)}\u00a0GW)`;
  const listed = all.reduce((total, row) => total + row.turbines, 0);
  const { turbines, gw } = data.WIND_PIPELINE_TOTALS;
  const official = data.WIND_APPROVED_OFFICIAL;
  getElement("wind-pipeline-chart").replaceChildren(
    createStateLegend([["first", "genehmigt, noch nicht in Betrieb"], ["later", "im Genehmigungsverfahren"]]),
    charts.createSimpleBars({
      rows: rows.map((row) => ({ label: row.name, value: row.turbines, firstPart: row.approved.turbines, detail: `genehmigt: ${describeStage(row.approved)}, im Verfahren: ${describeStage(row.inProcedure)}` })),
      formatValue: (value) => formatNumber(value),
    }),
    createElement("p", {
      className: "source",
      text: [
        "Ohmnify ist ein kommerzieller Anbieter, der Daten der Länder und Behörden zusammenführt; eine amtliche bundesweite Zahl der laufenden Verfahren ist uns nicht bekannt.",
        `Für die genehmigten Anlagen nennt die Bundesnetzagentur ${formatNumber(official.turbines)} Windräder mit ${formatNumber(official.mw / 1000)} GW.`,
        "Verfahren, die seit über fünf Jahren nicht vorankommen, fehlen. Für Sachsen-Anhalt gibt es keine Landesquelle, dort können Anlagen fehlen.",
        `Die Länder ergeben zusammen ${formatNumber(listed)} Anlagen, bundesweit nennt Ohmnify ${formatNumber(turbines)}.`,
        `${joinNames(omitted)} haben höchstens drei und sind nur in der Tabelle.`,
      ].join(" "),
    }),
    createTable({
      caption: `Geplante Windräder an Land je Bundesland, bundesweit ${formatNumber(turbines)} mit ${formatNumber(gw, 1)} GW`,
      head: ["Bundesland", "im Verfahren", "im Verfahren, GW", "genehmigt", "genehmigt, GW"],
      rows: all.map((row) => [row.name, ...[row.inProcedure, row.approved].flatMap((stage) => [formatNumber(stage.turbines), formatNumber(stage.gw, 1)])]),
    }),
    createSourceLine("windPipeline", "renewables"),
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
    createStateLegend([["built", "in Betrieb"], ["gap", "noch nicht gebaut"], ["need", "Plan 2037"]]),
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

function renderBatteryCapacity() {
  const { now, endOf2025 } = data.BATTERY_CAPACITY;
  const { gw, gwh, startedGwh } = model.getLeagTotals();
  const formatGwh = (value) => `${formatNumber(value, 1)} GWh`;
  getElement("battery-capacity-chart").replaceChildren(
    charts.createSimpleBars({
      rows: [
        { label: "Deutschland", hint: "Ende 2025", value: endOf2025 },
        { label: "Deutschland", hint: "Dezember 2026", value: now },
        { label: "LEAG-Projekte", hint: "bis Ende 2028", value: gwh, firstPart: startedGwh, detail: `davon im Bau: ${formatGwh(startedGwh)}, der Rest ist geplant` },
      ],
      formatValue: formatGwh,
    }),
    createElement("p", {
      className: "source",
      text: "Nutzbare Speicherkapazität der Batterien ab 1 MWh. Für Deutschland zählen nur Speicher in Betrieb, ohne offensichtlich falsche Einträge. Bis die LEAG-Projekte fertig sind, wächst auch der übrige Bestand.",
    }),
    createTable({
      caption: "Batteriespeicher der LEAG in der Lausitz",
      head: ["Projekt", "Ort", "Leistung", "Kapazität", "Stand", "Inbetriebnahme"],
      rows: [
        ...data.LEAG_BATTERIES.map((row) => [row.name, row.place, `${formatNumber(row.gw, 1)} GW`, `${formatNumber(row.gwh, 2)} GWh`, row.state, row.date]),
        ["Zusammen", "", `${formatNumber(gw, 1)} GW`, `${formatNumber(gwh, 2)} GWh`, "", ""],
      ],
    }),
    createSourceLine("storageRegister", "leagBoxberg", "leagConstruction"),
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
renderEmissions();
startPicker("power-picker", renderPowerMix);
renderPowerPrice();
renderGrid();
renderRegions();
startPicker("capacity-picker", renderCapacityMap);
startPicker("network-picker", renderNetworkMap);
addIcons();
startPicker("efficiency-picker", renderEfficiency);
startPicker("demand-picker", renderDemand);
startPicker("distribution-picker", renderDistributionPlans);
startPicker("scenario-picker", renderBuildingBlocks);
startLullWeeks();
renderExpansion();
startHeatMixes();
startHeatDemand();
startPicker("pace-picker", renderStatePace);
renderWindPipeline();
renderStateBatteries();
renderBatteryCapacity();
renderCosts();
renderSources();
linkSources();
startScrollSpy();
getElement("share").addEventListener("click", sharePage);
document.addEventListener("click", copyHeadingLink);
