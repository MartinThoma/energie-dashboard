// Turns the raw source tables of data.js into what the charts and texts show. No DOM access, so
// tests/model.test.js covers all of it. The sentences of index.html carry their numbers in
// <data data-fact="…"> elements; getFacts() is where each of those numbers is computed.

import * as data from "./data.js";
import { CITIES_WITHOUT_HEAT_PLAN, HEAT_PLAN_LINKS } from "./heat-plan-links.js";
import { HEAT_PLAN_SERIES } from "./heat-plan-series.js";
import { HEAT_DEMAND } from "./heat-demand.js";
import { getBackup, getBackupShare, findLulls, formatLullDates, getLullTotals, HARDEST_WEEK, LONGEST_LULL, LULL_RULE, LULLS } from "./lull.js";
import { LULL_LIMITS, LULL_UNSHIFTED_PEAK, LULL_WIND_INDEX } from "./lull-data.js";

const PJ_PER_TWH = 3.6;
const NORTHERN_WIND_STATES = ["Niedersachsen", "Schleswig-Holstein", "Brandenburg", "Mecklenburg-Vorpommern", "Sachsen-Anhalt"];
const LARGE_CONSUMER_STATES = ["Nordrhein-Westfalen", "Bayern", "Baden-Württemberg", "Hessen"];

export const convertPjToTwh = (petajoule) => petajoule / PJ_PER_TWH;
const sum = (values) => values.reduce((total, value) => total + value, 0);

export function formatNumber(value, digits = 0) {
  return new Intl.NumberFormat("de-DE", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
}

/** One decimal below 100, none above: 9,4 and 1.112, so that small values keep their meaning. */
export const formatAmount = (value) => formatNumber(value, Math.abs(value) < 100 && !Number.isInteger(value) ? 1 : 0);

/** The names of the series; the colour belongs to the key in styles.css and is the same in every chart. */
export const CARRIERS = {
  oil: "Mineralöl",
  electricity: "Strom",
  gas: "Gase, vor allem Erdgas",
  coal: "Kohle",
  renewables: "Erneuerbare direkt (ohne Strom)",
  districtHeat: "Fernwärme",
  other: "Sonstige",
};
export const SECTORS = { industry: "Industrie", households: "Haushalte", services: "Gewerbe, Handel, Dienstleistungen", transport: "Verkehr" };
export const PURPOSES = {
  heat: "Wärme",
  motion: "Bewegung und Antriebe",
  cold: "Kälte",
  computing: "Information und Kommunikation",
  light: "Beleuchtung",
};
/** In stacking order, from the bottom. The order passes the palette validator in both views. */
export const POWER_SOURCES = {
  hydro: "Wasser, Geothermie",
  gas: "Erdgas",
  coal: "Kohle",
  other: "Öl und sonstige fossile",
  biomass: "Biomasse, biogener Abfall",
  wind: "Wind",
  solar: "Photovoltaik",
  nuclear: "Kernenergie",
};
/**
 * The split view: sources without CO₂ from the stack above the axis (from the axis up), sources
 * that burn fuel below it (from the axis down). From top to bottom: nuclear, solar, wind, hydro, then
 * oil, biomass, gas, coal. Hydro power, oil, biomass and gas change little, so next to the axis they
 * give wind and coal an almost level base. Biomass emits CO₂ that the climate balance counts as neutral.
 */
export const POWER_WITHOUT_CO2 = ["hydro", "wind", "solar", "nuclear"];
export const POWER_WITH_CO2 = ["other", "biomass", "gas", "coal"];
export const DEMAND_SECTORS = {
  industry: "Industrie",
  services: "Gewerbe, Handel, Rechenzentren",
  households: "Haushalte",
  transport: "Verkehr",
  electrolysis: "Elektrolyse (Wasserstoff)",
  districtHeat: "Fernwärmeerzeugung",
  conversion: "Umwandlungssektor",
};

/** Groups of the heat plans, in stacking order. The order passes the palette validator in both views. */
export const HEAT_GROUPS = {
  fossilHeating: "Gas-, Öl- und Kohleheizungen",
  heatPumps: "Wärmepumpen, Stromheizungen",
  heatNetworks: "Wärmenetze",
  otherHeating: "Andere",
};
/** Who needs the heat of a city, in stacking order; checked like HEAT_GROUPS. `businesses` stands in for the two before it. */
export const HEAT_USERS = {
  households: "Haushalte",
  services: "Gewerbe, Handel, Dienstleistungen",
  industry: "Industrie",
  businesses: "Gewerbe und Industrie, nicht getrennt (teils mit öffentlichen Gebäuden)",
  publicBuildings: "Öffentliche Gebäude",
  other: "Andere",
  undivided: "nicht aufgeteilt",
};
/** `kind` in heat-demand.js: which quantity a plan names. */
export const DEMAND_KINDS = { endenergie: "Endenergie", waerme: "Wärmebedarf (Nutzwärme)" };
/** Why a city with a plan has no figure in the comparison; `missing` in heat-demand.js. */
export const MISSING_DEMAND_REASONS = {
  joint: "Energiemenge nur für mehrere Kommunen zusammen",
  unread: "Plan nicht ausgewertet",
  noFigure: "keine vergleichbare Energiemenge erfasst",
};
const HEAT_GROUP_OF_CARRIER = {
  gas: "fossilHeating",
  oil: "fossilHeating",
  coal: "fossilHeating",
  fossil: "fossilHeating",
  ambientHeat: "heatPumps",
  heatPumpPower: "heatPumps",
  directPower: "heatPumps",
  power: "heatPumps",
  decentral: "heatPumps",
  heatNetworks: "heatNetworks",
  newHeatNetworks: "heatNetworks",
  biomass: "otherHeating",
  solarThermal: "otherHeating",
  hydrogen: "otherHeating",
  climateNeutralGas: "otherHeating",
  other: "otherHeating",
  undecided: "otherHeating",
};

function groupCarriers(source, year) {
  const pick = (key) => convertPjToTwh(source[key][year]);
  return {
    oil: pick("oil"),
    electricity: pick("electricity"),
    gas: pick("gas"),
    coal: pick("hardCoal") + pick("lignite"),
    renewables: pick("renewables"),
    districtHeat: pick("districtHeat"),
    other: pick("other"),
  };
}

/** Final energy per sector and carrier in TWh, for one of FINAL_ENERGY_YEARS. */
export function getFinalEnergy(year) {
  const index = data.FINAL_ENERGY_YEARS.indexOf(year);
  return Object.entries(SECTORS).map(([id, label]) => ({
    label,
    total: convertPjToTwh(data.FINAL_ENERGY_PJ[id].total[index]),
    parts: groupCarriers(data.FINAL_ENERGY_PJ[id], index),
  }));
}

export function getFinalEnergyByCarrier(year) {
  return groupCarriers(data.FINAL_ENERGY_PJ.all, data.FINAL_ENERGY_YEARS.indexOf(year));
}

/** Final energy 2024 per sector and purpose in TWh. */
export function getEnergyUse() {
  return Object.entries(SECTORS).map(([id, label]) => {
    const use = data.ENERGY_USE_2024_PJ[id];
    // In the order of the legend, whose neighbouring colours are the ones checked against each other.
    const parts = Object.fromEntries(Object.keys(PURPOSES).map((key) => [key, convertPjToTwh(use[key])]));
    return { label, total: convertPjToTwh(use.total), parts };
  });
}

/**
 * Greenhouse gases per year in million tonnes, then the legal target for 2030. The years between have no
 * value (null), so that the target stands at its place on the time axis.
 */
export function getEmissions() {
  const items = data.EMISSION_YEARS.map((year, i) => ({ label: String(year), value: data.EMISSIONS_KT[i] / 1000, note: "" }));
  Object.assign(items.at(-1), { note: "Schätzung", hasLabel: true });
  for (let year = data.EMISSION_YEARS.at(-1) + 1; year < 2030; year += 1) items.push({ label: String(year), value: null });
  const target = items[0].value * (1 - data.EMISSION_TARGETS_PERCENT[2030] / 100);
  return [...items, { label: "2030", value: target, note: "Ziel, höchstens", isPlanned: true }];
}

/** How much more (or, below zero, less) a sector emitted in 2025 than in 2024, in million tonnes. */
export function getEmissionChange(sector) {
  const [before, after] = data.EMISSIONS_BY_SECTOR_KT[sector];
  return (after - before) / 1000;
}

/** The parts of the household power price in ct/kWh, the largest first. */
export function getPowerPrice() {
  const { procurement, gridFee, valueAddedTax, powerTax, levies } = data.POWER_PRICE_2026;
  const allLevies = sum(Object.values(levies));
  const format = (value) => formatNumber(value, 2); // rounded to one digit they would not add up
  return [
    { label: "Beschaffung und Vertrieb", value: procurement },
    {
      label: "Steuern, Abgaben und Umlagen",
      value: valueAddedTax + powerTax + allLevies,
      detail: `Mehrwertsteuer ${format(valueAddedTax)}, Umlagen und Konzessionsabgabe ${format(allLevies)}, Stromsteuer ${format(powerTax)}`,
    },
    { label: "Netzentgelte", value: gridFee },
  ];
}

export function getPowerMix() {
  const table = data.POWER_GENERATION_TWH;
  return data.POWER_YEARS.map((year, i) => {
    const amounts = {
      nuclear: table.nuclear[i],
      coal: table.lignite[i] + table.hardCoal[i],
      gas: table.gas[i],
      other: table.oil[i] + table.otherFossil[i],
      biomass: table.biomass[i] + table.waste[i],
      wind: table.windOnshore[i] + table.windOffshore[i],
      hydro: table.hydro[i] + table.geothermal[i],
      solar: table.solar[i],
    };
    // The columns stack in the order of the parts, so it has to be the order of the legend.
    const parts = Object.fromEntries(Object.keys(POWER_SOURCES).map((key) => [key, amounts[key]]));
    return { label: String(year), total: table.total[i], parts };
  });
}

/** Withdrawals from the public grid in TWh: distribution plus transmission level. */
export const getWithdrawal = (state) => state.distribution + state.transmission / 1000;

export const REGION_METRICS = {
  wind: { label: "Wind", unit: "GW", source: "renewables", getValue: (state) => state.wind / 1000 },
  solar: { label: "Photovoltaik", unit: "GW", source: "renewables", getValue: (state) => state.solar / 1000 },
  hydro: { label: "Wasserkraft", unit: "GW", source: "plants", getValue: (state) => state.hydro / 1000 },
  biomass: { label: "Biomasse", unit: "GW", source: "plants", getValue: (state) => state.biomass / 1000 },
  pumpedStorage: { label: "Pumpspeicher", unit: "GW", source: "plants", getValue: (state) => state.pumpedStorage / 1000 },
  fossil: { label: "Kohle und Gas", unit: "GW", source: "plants", getValue: (state) => state.fossil },
  withdrawal: { label: "Stromentnahme", unit: "TWh", source: "monitoring", getValue: getWithdrawal },
};

/** States with their value for one metric, largest first. */
export function rankStates(metric) {
  const { getValue } = REGION_METRICS[metric];
  return data.STATES.map((state) => ({ name: state.name, value: getValue(state) })).sort((a, b) => b.value - a.value);
}

function computeStateShare(names, getValue) {
  const chosen = data.STATES.filter((state) => names.includes(state.name));
  return (100 * sum(chosen.map(getValue))) / sum(data.STATES.map(getValue));
}

/** Demand rows for the stacked bars; the tiny negative load shifting is left to the net total. */
export function getDemand(scenario) {
  const rows = data.SCENARIO_COLUMNS.map((label, i) => ({
    label,
    total: data.DEMAND_TWH.net[i],
    gross: data.DEMAND_TWH.gross[i],
    parts: Object.fromEntries(Object.keys(DEMAND_SECTORS).map((key) => [key, data.DEMAND_TWH[key][i]])),
  }));
  // Without a scenario all columns; with one, today and that scenario's 2037 and 2045.
  return scenario ? rows.filter((row) => row.label === "2024" || row.label.startsWith(`${scenario} `)) : rows;
}

/** How the scenarios compare: which one stands on which level, per trait. */
export const getScenarioProfile = () =>
  data.SCENARIO_TRAITS.map(({ levels, ...trait }) => ({ ...trait, scenarios: Object.entries(levels).map(([id, level]) => ({ id, level })) }));

/** Building blocks for scenario "A", "B" or "C": today, 2037, 2045 and the factor until 2045. */
export function getBuildingBlocks(scenario) {
  const in2037 = data.SCENARIO_COLUMNS.indexOf(`${scenario} 2037`);
  const in2045 = data.SCENARIO_COLUMNS.indexOf(`${scenario} 2045`);
  return data.BUILDING_BLOCKS.map((block) => ({
    ...block,
    steps: [block.values[0], block.values[in2037], block.values[in2045]],
    factor: block.values[in2045] / block.values[0],
    // One scale for all scenarios, so that switching between them shows a real difference.
    max: Math.max(...block.values),
  }));
}

/** One heat plan: per year the energy in TWh and the share of each group in percent. */
export function getHeatPlan(id) {
  const plan = data.HEAT_PLANS.find((candidate) => candidate.id === id);
  const rows = plan.years.map((label, year) => {
    const parts = Object.fromEntries(Object.keys(HEAT_GROUPS).map((group) => [group, 0]));
    for (const [carrier, values] of Object.entries(plan.carriers)) parts[HEAT_GROUP_OF_CARRIER[carrier]] += values[year];
    const whole = sum(Object.values(parts));
    for (const group of Object.keys(parts)) parts[group] *= 100 / whole;
    return { label, total: 100, parts, energy: plan.unit === "GWh" ? plan.total[year] / 1000 : plan.total[year] };
  });
  return { ...plan, rows, saving: 100 * (1 - rows.at(-1).energy / rows[0].energy) };
}

/** What the shares of a city plan refer to; plans with different bases cannot be compared. */
export const HEAT_BASES = {
  umwelt: "Der Plan rechnet mit Endenergie und zählt die Umweltwärme der Wärmepumpen mit.",
  strom: "Der Plan rechnet mit Endenergie und zählt bei Wärmepumpen nur den Strom, ihr Anteil sieht dadurch klein aus.",
  waerme: "Der Plan rechnet mit dem Wärmebedarf statt mit der Endenergie.",
  unklar: "Der Plan rechnet mit Endenergie; ob er die Umweltwärme der Wärmepumpen mitzählt, ist unklar.",
};

/** The same in a few words, for the chart. */
export const HEAT_BASIS_NAMES = {
  umwelt: "Endenergie mit Umweltwärme",
  strom: "Endenergie, bei Wärmepumpen nur Strom",
  waerme: "Wärmebedarf statt Endenergie",
  unklar: "Endenergie, Umweltwärme unklar",
};

/** The heat plan of a city that has a series, in the shape of getHeatPlan(); undefined for all others. */
export function getCityHeatPlan(name) {
  const plan = HEAT_PLAN_SERIES.find((candidate) => candidate.name === name);
  if (!plan) return undefined;
  const rows = plan.years.map((label, year) => {
    const [fossilHeating, heatPumps, heatNetworks] = [plan.fossil[year], plan.heatPumps[year], plan.heatNetworks[year]];
    const named = fossilHeating + heatPumps + heatNetworks;
    const parts = { fossilHeating, heatPumps, heatNetworks, otherHeating: Math.max(0, 100 - named) };
    // The shares are rounded, so three of them can add up to 101.
    if (named > 100) for (const group of Object.keys(parts)) parts[group] *= 100 / named;
    return { label, total: 100, parts, energy: plan.total[year] / 1000 };
  });
  return { ...plan, link: getCity(name), rows, saving: 100 * (1 - rows.at(-1).energy / rows[0].energy) };
}

/** The heat plan of a city, by energy carrier where the app knows them all; undefined if there is no chart. */
export function getHeatMix(name) {
  const detailed = data.HEAT_PLANS.find((plan) => plan.name === name);
  return detailed ? getHeatPlan(detailed.id) : getCityHeatPlan(name);
}

/** Why a city with a plan has no chart; `noChart` in heat-plan-links.js. */
export const MISSING_CHART_REASONS = {
  unread: "Dieser Plan ist nicht ausgewertet, deshalb gibt es hier kein Diagramm.",
  noSeries: "Der Plan nennt keine Entwicklung für die ganze Stadt, deshalb gibt es hier kein Diagramm.",
  incomplete: "Der Plan nennt die Anteile oder die Energiemenge nicht vollständig, deshalb gibt es hier kein Diagramm.",
  overlap: "Die Anteile im Plan überschneiden sich, deshalb gibt es hier kein Diagramm.",
};

const ALL_CITIES = [...HEAT_PLAN_LINKS, ...CITIES_WITHOUT_HEAT_PLAN];

/** What is known about the plan of a city: `url`, `year` and `kind`, or a `status` if there is no public plan. */
export const getCity = (name) => ALL_CITIES.find((city) => city.name === name);

/** What the city list says about a city that has no chart. */
export const getCityNote = ({ status, noChart }) => status ?? (noChart ? "Plan ohne Diagramm" : "");

const UMLAUTS = { ä: "ae", ö: "oe", ü: "ue", ß: "ss" };
/** "Mülheim an der Ruhr" and "muelheim-an" have to meet: lower case, no umlauts, words apart by one space. */
const simplifyName = (name) => name.toLowerCase().normalize("NFC").replace(/[äöüß]/g, (letter) => UMLAUTS[letter]).replace(/[^a-z0-9]+/g, " ").trim();
/** The part of a link that stands for a city: "muelheim-an-der-ruhr". */
export const createCitySlug = (name) => simplifyName(name).replaceAll(" ", "-");
export const getCityBySlug = (slug) => ALL_CITIES.find(({ name }) => createCitySlug(name) === slug);
/** The same for people who leave out the dots: "Koln", "Munster". */
const dropUmlauts = (name) => simplifyName(name.normalize("NFD").replace(/\p{Mn}/gu, ""));

/** Cities whose name contains every word of the query, names that begin with it first; without a query all cities by name. */
export function findHeatPlans(query) {
  const words = simplifyName(query).split(" ").filter(Boolean);
  if (!words.length) return ALL_CITIES.toSorted((a, b) => a.name.localeCompare(b.name, "de-DE"));
  const isMatch = (name) => words.every((word) => name.includes(word));
  const isStart = ({ name }) => [simplifyName(name), dropUmlauts(name)].some((variant) => variant.startsWith(words[0]));
  const matches = ALL_CITIES.filter(({ name }) => isMatch(simplifyName(name)) || isMatch(dropUmlauts(name)));
  return [...matches.filter(isStart), ...matches.filter((city) => !isStart(city))];
}

/** The cities both comparisons start with, that of the heat plans and that of the demand. */
export const LARGEST_CITIES = HEAT_DEMAND.slice(0, 5).map((city) => city.name);

/** The order of the comparison: the largest cities first, then the added ones as they came. */
export const orderCities = (names) => [...LARGEST_CITIES.filter((name) => names.includes(name)), ...names.filter((name) => !LARGEST_CITIES.includes(name))];

/** The part of a link that stands for the compared cities, as the difference to the largest ones: "+bremen~berlin" adds Bremen and leaves out Berlin. */
export function createCityChoice(names) {
  const added = names.filter((name) => !LARGEST_CITIES.includes(name));
  const removed = LARGEST_CITIES.filter((name) => !names.includes(name));
  return [...added.map((name) => `+${createCitySlug(name)}`), ...removed.map((name) => `~${createCitySlug(name)}`)].join("");
}

/** The cities `createCityChoice` stands for; unknown ones are left out. `start`: the cities it changes. */
export function readCityChoice(choice, start = LARGEST_CITIES) {
  const names = new Set(start);
  for (const [, sign, slug] of choice.matchAll(/([+~])([^+~]*)/g)) {
    const name = getCityBySlug(slug)?.name;
    if (name && sign === "+") names.add(name);
    else names.delete(name);
  }
  return orderCities([...names]);
}

/**
 * The same for the heat plans, whose links began as names of single cities: "alle" stands for the largest
 * cities, "koeln+passau" for just these two. The shorter form is the link.
 */
export function createMixChoice(names) {
  const changes = `alle${createCityChoice(names)}`;
  const list = names.map(createCitySlug).join("+");
  return list && list.length < changes.length ? list : changes;
}

/** The cities `createMixChoice` stands for; undefined if it begins with neither "alle" nor a city. */
export function readMixChoice(choice) {
  const [, first, changes] = choice.match(/^([^+~]*)(.*)$/);
  if (first === "alle") return readCityChoice(changes);
  return getCityBySlug(first) && readCityChoice(`+${choice}`, []);
}

/** What the plan of a city says about the energy for heat today; without `total` if it does not say it. */
export const getHeatDemand = (name) => HEAT_DEMAND.find((city) => city.name === name) ?? { name };

/** What the city list says about a city whose demand has no figure or no sectors. */
export function getDemandNote({ name, status }) {
  const { missing, parts } = getHeatDemand(name);
  return status ?? MISSING_DEMAND_REASONS[missing] ?? (parts ? "" : "ohne Aufteilung");
}

/** The cities to compare: `total` and `parts` in GWh, or in MWh per person if `isPerPerson`. */
export const compareHeatDemand = (names, isPerPerson) =>
  names.map((name) => {
    const { total = 0, parts = total ? { undivided: total } : {}, people, ...city } = getHeatDemand(name);
    const scale = isPerPerson ? 1000 / people : 1;
    const scaled = Object.keys(HEAT_USERS).filter((key) => parts[key]).map((key) => [key, parts[key] * scale]);
    return { ...city, label: name, people, gwh: total, perPerson: total ? (total * 1000) / people : 0, total: total ? total * scale : 0, parts: Object.fromEntries(scaled) };
  });

/** The share of fossil heating in percent that a plan leaves in a year. */
export const getFossilHeating = (id, year) => getHeatPlan(id).rows.find((row) => row.label === year).parts.fossilHeating;

/** The smallest value any scenario has for 2045: what is needed whichever path is taken. */
export function getRobustMinimum(id) {
  const block = data.BUILDING_BLOCKS.find((candidate) => candidate.id === id);
  return Math.min(...block.values.slice(4));
}

/** Current capacity, targets and the yearly pace needed for 2030 against the last twelve months, in GW. */
export function getExpansion() {
  return data.EXPANSION.map((entry) => {
    const current = entry.currentMw / 1000;
    const pace = sum(entry.additionsMw) / 1000;
    const needed = ((entry.targets[0][1] - current) / data.MONTHS_TO_2030) * 12;
    return { id: entry.id, name: entry.name, current, targets: entry.targets, pace, needed, ratio: needed / pace };
  });
}

/** In GW per year: what was built in 2026, projected to twelve months, and what scenario B 2037 needs. */
function createPaceRow(name, currentMw, { added, plan2037, approved = null }) {
  const pace = ((added / 1000) * 12) / data.MONTHS_OF_ADDITIONS;
  const needed = Math.max(0, ((plan2037 - currentMw / 1000) * 12) / data.MONTHS_TO_2037);
  return { name, current: currentMw / 1000, plan2037, approved: approved === null ? null : approved / 1000, pace, needed, gap: Math.max(0, needed - pace) };
}

/** Pace of expansion per state for "wind" (onshore) or "solar", the largest gap first. */
export function getStatePace(technology) {
  return data.STATES.map((state) => createPaceRow(state.name, state[technology], data.STATE_EXPANSION[state.name][technology])).sort((a, b) => b.gap - a.gap || a.needed - a.pace - (b.needed - b.pace));
}

/** The same comparison for all states together. */
export const getTotalPace = (technology) => createPaceRow("Deutschland", sum(data.STATES.map((state) => state[technology])), data.STATE_EXPANSION_TOTALS[technology]);

/** Onshore wind turbines that are planned, per state, the most first: total, and split by stage as { turbines, gw }. */
export function getWindPipeline() {
  const createStage = ([turbines, mw]) => ({ turbines, gw: mw / 1000 });
  return Object.entries(data.WIND_PIPELINE)
    .map(([name, { inProcedure, approved }]) => ({ name, turbines: inProcedure[0] + approved[0], inProcedure: createStage(inProcedure), approved: createStage(approved) }))
    .sort((a, b) => b.turbines - a.turbines);
}

/**
 * How many onshore turbines scenario "A", "B" or "C" means in 2045 if new ones are as large as those approved
 * in 2026: `added` if every turbine of today stays, `total` if all of them are replaced.
 */
export function getTurbineDemand(scenario) {
  const newMw = data.NEW_TURBINES.mw / data.NEW_TURBINES.count;
  const currentMw = data.CAPACITY_TOTALS_MW.wind;
  const targetMw = 1000 * data.BUILDING_BLOCKS.find(({ id }) => id === "windOnshore").values[data.SCENARIO_COLUMNS.indexOf(`${scenario} 2045`)];
  return { targetGw: targetMw / 1000, added: (targetMw - currentMw) / newMw, total: targetMw / newMw };
}

/** Sum of the batteries of LEAG: GW, GWh and the GWh that are built or under construction. */
export function getLeagTotals() {
  const sumOf = (rows, key) => rows.reduce((sum, row) => sum + row[key], 0);
  return { gw: sumOf(data.LEAG_BATTERIES, "gw"), gwh: sumOf(data.LEAG_BATTERIES, "gwh"), startedGwh: sumOf(data.LEAG_BATTERIES.filter(({ started }) => started), "gwh") };
}

/** Large batteries per state in GW, the largest gap to the plan first. */
export function getStateBatteries() {
  return data.STATES.map(({ name }) => {
    const { now, plan2037 } = data.STATE_BATTERIES[name];
    return { name, now, plan2037, gap: Math.max(0, plan2037 - now) };
  }).sort((a, b) => b.gap - a.gap);
}

/** Below 0.05 GW a year the plan expects next to nothing, as for wind in the city states. */
export const checkNeedsExpansion = (row) => row.needed >= 0.05;

/** How far each car gets on 100 kWh, and how many litres that is. */
export function getCarRanges() {
  const base = data.EFFICIENCY_BASE_KWH;
  return data.CARS.map((car) => {
    const litres = car.kwhPerLitre ? base / car.kwhPerLitre : null;
    const km = car.kwhPerLitre ? (100 * litres) / car.litresPer100Km : (100 * base) / car.kwhPer100Km;
    return { ...car, litres, km };
  });
}

/** Useful heat in the house from 100 kWh of electricity, gas or oil. */
export const getHeat = () => data.HEATERS.map((heater) => ({ ...heater, heat: heater.factor * data.EFFICIENCY_BASE_KWH }));

/** Days of light at 800 lumen from 100 kWh, with the lamp on for 24 hours a day. */
export const getLightDays = () => data.LAMPS_800_LM.map((lamp) => ({ ...lamp, days: (1000 * data.EFFICIENCY_BASE_KWH) / lamp.watts / 24 }));

/** Every computed number the text of index.html mentions, formatted the way it appears there. */
/** Sum of the distribution plans in both periods, in billion € ("bn") or thousand km ("km"). */
export function sumDistribution(unit, ids = data.DISTRIBUTION_PLANS.map((level) => level.id)) {
  return data.DISTRIBUTION_PLANS.filter((level) => ids.includes(level.id) && level[unit]).reduce((sum, level) => sum + level[unit][0] + level[unit][1], 0);
}

/** Bars of the distribution plans to 2045, in billion € or thousand km, with the part until 2033. */
export function getDistributionPlans(unit) {
  return data.DISTRIBUTION_PLANS.filter((level) => level[unit] && level.id !== "other").map((level) => ({
    label: level.name,
    value: level[unit][0] + level[unit][1],
    until2033: level[unit][0],
  }));
}

export function getFacts() {
  const final2024 = data.FINAL_ENERGY_YEARS.indexOf(2024);
  const final2025 = data.FINAL_ENERGY_YEARS.indexOf(2025);
  const getChange2025 = ({ total }) => 100 * (total[final2025] / total[final2024] - 1);
  const [emissions2024, emissions2025] = data.EMISSIONS_KT.slice(-2);
  const price = data.POWER_PRICE_2026;
  const all = data.FINAL_ENERGY_PJ.all;
  const primary = data.PRIMARY_ENERGY_2024_PJ;
  const use = data.ENERGY_USE_2024_PJ.all;
  const transport = data.FINAL_ENERGY_PJ.transport;
  const demand = getDemand();
  const levels = data.GRID_LEVELS;
  const [solar, windOnshore, windOffshore] = getExpansion();
  const investment = Object.fromEntries(data.TRANSMISSION_INVESTMENT);
  const lull = getLullTotals();
  const plan = data.GRID_PLAN_C_2045;
  const pipeline = data.WIND_PIPELINE_TOTALS;
  const permits = data.PERMIT_MONTHS;
  const roundToHundreds = (value) => formatNumber(100 * Math.round(value / 100));
  const percent = (part, whole) => formatNumber((100 * part) / whole);
  return {
    finalEnergy: formatNumber(convertPjToTwh(all.total[final2024])),
    finalEnergy1990: formatNumber(convertPjToTwh(all.total[0])),
    finalEnergyCut: formatNumber(100 * (1 - all.total[final2024] / all.total[0])),
    finalEnergy2025: formatNumber(convertPjToTwh(all.total[final2025])),
    finalEnergyRise: formatNumber(getChange2025(all), 1),
    transportRise: formatNumber(getChange2025(transport), 1),
    householdsRise: formatNumber(getChange2025(data.FINAL_ENERGY_PJ.households), 1),
    servicesRise: formatNumber(getChange2025(data.FINAL_ENERGY_PJ.services), 1),
    industryDrop: formatNumber(-getChange2025(data.FINAL_ENERGY_PJ.industry), 1),
    emissions2025: formatNumber(emissions2025 / 1000),
    emissionsCut: formatNumber(100 * (1 - emissions2025 / data.EMISSIONS_KT[0])),
    emissionsDrop: formatNumber(100 * (1 - emissions2025 / emissions2024), 1),
    emissionsFromFuel: formatNumber(data.EMISSIONS_FROM_FUEL_PERCENT),
    emissionsIndustryDrop: formatNumber(-getEmissionChange("industry"), 1),
    emissionsBuildingsRise: formatNumber(getEmissionChange("buildings"), 1),
    emissionsTransportRise: formatNumber(getEmissionChange("transport"), 1),
    emissionsTarget2030: formatNumber(data.EMISSION_TARGETS_PERCENT[2030]),
    emissionsTarget2040: formatNumber(data.EMISSION_TARGETS_PERCENT[2040]),
    emissionsNeededPerYear: formatNumber(data.EMISSIONS_PROJECTION.neededPerYearMt),
    emissionsProjected2030: formatNumber(data.EMISSIONS_PROJECTION.cut2030Percent, 1),
    powerPrice: formatNumber(price.total, 1),
    powerPriceConsumption: formatNumber(price.consumptionKwh),
    powerPriceMonth: formatNumber((price.total * price.consumptionKwh) / 100 / 12),
    powerPriceProcurementShare: percent(price.procurement, price.total),
    powerPriceGridFeeDrop: formatNumber(price.gridFeeDrop, 1),
    finalEnergyTarget: formatNumber(data.FINAL_ENERGY_TARGET_2030_TWH),
    finalEnergyAim: formatNumber(data.FINAL_ENERGY_AIM_2045_PERCENT),
    lampRatio: formatNumber(data.LAMPS_800_LM.at(-1).watts / data.LAMPS_800_LM[0].watts),
    electricityShare: percent(all.electricity[final2024], all.total[final2024]),
    fossilPrimaryShare: percent(primary.hardCoal + primary.lignite + primary.oil + primary.gas, primary.total),
    heatShare: percent(use.heat, use.total),
    lightShare: percent(use.light, use.total),
    transportOilShare: percent(transport.oil[final2024], transport.total[final2024]),
    householdHeatShare: percent(data.ENERGY_USE_2024_PJ.households.heat, data.ENERGY_USE_2024_PJ.households.total),
    renewables2026: formatNumber(data.POWER_2026.renewablesShareOfConsumption, 1),
    lowMediumShare: percent(levels[2].length + levels[3].length, data.GRID_FACTS.totalLength),
    investmentFactor: formatNumber(investment[2024] / investment[2014]),
    lawKm: formatNumber(Math.round(data.EXPANSION_LAW_KM.total / 100) * 100),
    lawKmOperating: formatNumber(Math.round(data.EXPANSION_LAW_KM.operating / 100) * 100),
    dcCostPerKm: formatNumber(data.COST_PER_KM_MIO.dcCable, 1),
    acCostPerKm: formatNumber(data.COST_PER_KM_MIO.ac380, 1),
    distributionKm: formatNumber(Math.round(sumDistribution("km", ["high", "medium", "low"])) * 1000),
    distributionInvestment: formatNumber(data.DISTRIBUTION_INVESTMENT_BN[2045]),
    highVoltageShare: percent(sumDistribution("bn", ["high"]), sumDistribution("bn")),
    highVoltageInvestment: formatNumber(sumDistribution("bn", ["high"])),
    mediumVoltageInvestment: formatNumber(sumDistribution("bn", ["medium"])),
    lowVoltageInvestment: formatNumber(sumDistribution("bn", ["low"])),
    substationInvestment: formatNumber(sumDistribution("bn", ["highMedium", "mediumLow"])),
    northWindShare: formatNumber(computeStateShare(NORTHERN_WIND_STATES, (state) => state.wind)),
    northWithdrawalShare: formatNumber(computeStateShare(NORTHERN_WIND_STATES, getWithdrawal)),
    southWindShare: formatNumber(computeStateShare(LARGE_CONSUMER_STATES, (state) => state.wind)),
    southWithdrawalShare: formatNumber(computeStateShare(LARGE_CONSUMER_STATES, getWithdrawal)),
    demandFactorLow: formatNumber(demand[4].gross / demand[0].gross, 1),
    demandFactorHigh: formatNumber(demand[6].gross / demand[0].gross, 1),
    solarPace: formatNumber(solar.pace, 1),
    solarNeeded: formatNumber(solar.needed, 1),
    windPace: formatNumber(windOnshore.pace, 1),
    windNeeded: formatNumber(windOnshore.needed, 1),
    stateWindPace: formatNumber(getTotalPace("wind").pace, 1),
    stateWindNeeded: formatNumber(getTotalPace("wind").needed, 1),
    stateSolarPace: formatNumber(getTotalPace("solar").pace, 1),
    stateSolarNeeded: formatNumber(getTotalPace("solar").needed, 1),
    turbines: formatNumber(data.TURBINES_TOTAL),
    turbinesGw: formatNumber(data.CAPACITY_TOTALS_MW.wind / 1000, 1),
    turbineMw: formatNumber(data.CAPACITY_TOTALS_MW.wind / data.TURBINES_TOTAL, 1),
    newTurbineMw: formatNumber(data.NEW_TURBINES.mw / data.NEW_TURBINES.count, 1),
    turbineTargetC: formatNumber(getTurbineDemand("C").targetGw),
    turbinesAddedC: roundToHundreds(getTurbineDemand("C").added),
    turbinesTotalC: roundToHundreds(getTurbineDemand("C").total),
    turbineTargetA: formatNumber(getTurbineDemand("A").targetGw),
    turbinesTotalA: roundToHundreds(getTurbineDemand("A").total),
    pipelineGw: formatNumber(pipeline.gw),
    pipelineTurbines: formatNumber(pipeline.turbines),
    pipelineProcedure: formatNumber(pipeline.inProcedureGw),
    pipelineApproved: formatNumber(pipeline.approvedGw),
    pipelineBuilt: formatNumber(pipeline.builtGw, 1),
    pipelineYears: formatNumber(pipeline.approvedGw / pipeline.builtGw),
    permitMonths: formatNumber(permits[2025].fromFiling),
    permitMonths2024: formatNumber(permits[2024].fromFiling),
    permitMonthsIncomplete: formatNumber(permits[2025].fromFiling - permits[2025].fromComplete),
    permitMonthsComplete: formatNumber(permits[2025].fromComplete),
    permitMonthsShortest: formatNumber(permits.shortest.fromFiling),
    permitMonthsLongest: formatNumber(permits.longest.fromFiling),
    offshorePace: formatNumber(windOffshore.pace, 1),
    offshoreNeeded: formatNumber(windOffshore.needed, 1),
    minSolar: formatNumber(getRobustMinimum("solar")),
    minWindOnshore: formatNumber(getRobustMinimum("windOnshore")),
    minWindOffshore: formatNumber(getRobustMinimum("windOffshore")),
    minBatteries: formatNumber(getRobustMinimum("smallBatteries") + getRobustMinimum("largeBatteries")),
    minThermal: formatNumber(getRobustMinimum("thermal")),
    batteries2024: formatNumber(sum(data.BUILDING_BLOCKS.filter(({ id }) => ["smallBatteries", "largeBatteries"].includes(id)).map(({ values }) => values[0])), 1),
    auroraBatteries: formatNumber(data.AURORA_BATTERIES.proposed),
    auroraBatteriesReference: formatNumber(data.AURORA_BATTERIES.reference),
    auroraBatteriesSaving: formatNumber(data.AURORA_BATTERIES.savingBn),
    batteriesNow: formatNumber(data.BATTERY_TOTALS.now, 1),
    batteriesAdded: formatNumber(data.BATTERY_TOTALS.now - data.BATTERY_TOTALS.endOf2025, 1),
    batteriesPlan: formatNumber(data.BATTERY_TOTALS.plan2037),
    batteriesPerYear: formatNumber((data.BATTERY_TOTALS.plan2037 - data.BATTERY_TOTALS.now) / data.BATTERY_YEARS_TO_2037, 1),
    batteryGwhNow: formatNumber(data.BATTERY_CAPACITY.now, 1),
    batteryGwh2025: formatNumber(data.BATTERY_CAPACITY.endOf2025, 1),
    batteryMinutes: formatNumber((data.BATTERY_CAPACITY.now / ((1000 * data.POWER_2026.grossConsumption) / (365 * 24))) * 60),
    leagBatteries: formatNumber(data.LEAG_BATTERIES.length),
    leagGwh: formatNumber(getLeagTotals().gwh, 1),
    leagGw: formatNumber(getLeagTotals().gw, 1),
    simulationGw: formatNumber(data.BATTERY_SIMULATION.gw),
    simulationSpreadBefore: formatNumber(data.BATTERY_SIMULATION.spread[0]),
    simulationSpreadAfter: formatNumber(data.BATTERY_SIMULATION.spread[1]),
    simulationNegativeBefore: formatNumber(data.BATTERY_SIMULATION.negativeHours[0]),
    simulationNegativeAfter: formatNumber(data.BATTERY_SIMULATION.negativeHours[1]),
    heatPlansFinished: formatNumber(data.HEAT_PLAN_STATUS.finished),
    heatPlanPeople: percent(data.HEAT_PLAN_STATUS.peopleFinished, data.HEAT_PLAN_STATUS.people),
    heatPlansLarge: formatNumber(data.HEAT_PLAN_STATUS.large),
    heatPlansBavaria: formatNumber(data.BAVARIA_HEAT_PLANS.towns),
    heatPlansBavariaPublic: formatNumber(data.BAVARIA_HEAT_PLANS.public),
    heatPlansLargeFinished: formatNumber(data.HEAT_PLAN_STATUS.largeFinished),
    fossilHeatingNow: formatNumber(getFossilHeating("all", "heute")),
    fossilHeating2030: formatNumber(getFossilHeating("all", "2030")),
    fossilHeating2040: formatNumber(getFossilHeating("all", "2040")),
    fossilHeatingBerlin2040: formatNumber(getFossilHeating("berlin", "2040")),
    fossilHeatingMunich2040: formatNumber(getFossilHeating("munich", "2040")),
    heatPumpShareNow: formatNumber(getHeatPlan("all").rows[0].parts.heatPumps),
    heatPumpShare2045: formatNumber(getHeatPlan("all").rows.at(-1).parts.heatPumps),
    renovationAbove: percent(data.RENOVATION_ABOVE_HISTORY.municipalities, data.RENOVATION_ABOVE_HISTORY.all),
    hamburgHeatPumps: formatNumber(data.HAMBURG_PACE.heatPumpsNow),
    hamburgDecentral: formatNumber(data.HAMBURG_PACE.decentralNeeded),
    hamburgConnections: formatNumber(data.HAMBURG_PACE.connectionsNow),
    hamburgConnectionsNeeded: formatNumber(data.HAMBURG_PACE.connectionsNeeded),
    minHeatPumps: formatNumber(getRobustMinimum("heatPumps")),
    minVehicles: formatNumber(getRobustMinimum("electricVehicles")),
    fossilImports2025: formatNumber(data.FOSSIL_IMPORTS_BN[2025]),
    fossilImportsAverage: formatNumber(data.FOSSIL_IMPORTS_BN.average2008To2025),
    fossilImports2022: formatNumber(data.FOSSIL_IMPORTS_BN[2022]),
    fossilImports2026Low: formatNumber(data.FOSSIL_IMPORTS_BN.scenarios2026[0]),
    fossilImports2026High: formatNumber(data.FOSSIL_IMPORTS_BN.scenarios2026[1]),
    lifetimeSolar: formatNumber(data.PLANT_LIFETIME_YEARS.solar),
    lifetimeWind: formatNumber(data.PLANT_LIFETIME_YEARS.windOnshore),
    lifetimeBattery: formatNumber(data.PLANT_LIFETIME_YEARS.battery),
    lifetimeLinesLow: formatNumber(data.LINE_LIFETIME_YEARS[0]),
    lifetimeLinesHigh: formatNumber(data.LINE_LIFETIME_YEARS[1]),
    oilStockDays: formatNumber(data.SECURITY.oilStockDays),
    gasStorageTwh: formatNumber(data.SECURITY.gasStorageTwh, 1),
    gasStorages: formatNumber(data.SECURITY.gasStorages),
    hydrogenOperatingKm: formatNumber(data.HYDROGEN.operatingKm),
    hydrogenNextKm: formatNumber(data.HYDROGEN.nextKm),
    hydrogenCoreKm: formatNumber(data.HYDROGEN.coreKm),
    electrolysisMw: formatNumber(data.HYDROGEN.electrolysisMw),
    electrolysisBuildingMw: formatNumber(data.HYDROGEN.electrolysisBuildingMw),
    gasConsumption2025: formatNumber(data.SECURITY.gasConsumption2025Twh),
    gasImportNorway: formatNumber(data.SECURITY.gasImportShares.norway),
    gasImportNetherlands: formatNumber(data.SECURITY.gasImportShares.netherlands),
    gasImportBelgium: formatNumber(data.SECURITY.gasImportShares.belgium),
    gasImportLng: formatNumber(data.SECURITY.gasImportShares.lng, 1),
    gasColdDayStorageShare: formatNumber(data.SECURITY.gasColdDayStorageShare),
    gasFillNovember2026: formatNumber(data.SECURITY.gasFillNovember2026),
    gasFillTarget: formatNumber(data.SECURITY.gasFillTarget),
    gasColdWinterGap: formatNumber(data.SECURITY.gasColdWinterGapTwh, 1),
    nordStreamShare2022: formatNumber(data.SECURITY.nordStreamShare2022),
    gasFillJune2022: formatNumber(data.SECURITY.gasFillJune2022),
    berlinHouseholds: formatNumber(data.SECURITY.berlinHouseholds),
    berlinBusinesses: formatNumber(data.SECURITY.berlinBusinesses),
    berlinDays: formatNumber(data.SECURITY.berlinDays),
    polandFarms: formatNumber(data.SECURITY.polandFarms),
    enerconTurbines: formatNumber(data.SECURITY.enerconTurbines),
    enerconGw: formatNumber(data.SECURITY.enerconGw),
    chineseInvertersLow: formatNumber(data.SECURITY.chineseInverterShare[0]),
    chineseInvertersHigh: formatNumber(data.SECURITY.chineseInverterShare[1]),
    retrofitSystems: formatNumber(data.SECURITY.retrofitSystems),
    retrofitGw: formatNumber(data.SECURITY.retrofitGw),
    iberiaHoursSpain: formatNumber(data.SECURITY.iberiaHoursSpain),
    iberiaHoursPortugal: formatNumber(data.SECURITY.iberiaHoursPortugal),
    solarFires: formatNumber(data.SECURITY.solarFires),
    solarFiresBuilding: formatNumber(data.SECURITY.solarFiresBuilding),
    solarSystems: formatNumber(data.SECURITY.solarSystemsMillion, 1),
    batteryFailures2025: formatNumber(data.SECURITY.batteryFailures2025),
    batteryFleetGwh: formatNumber(data.SECURITY.batteryFleetGwh),
    batteryFailureDrop: formatNumber(data.SECURITY.batteryFailureDrop),
    lullRuleHours: formatNumber(LULL_RULE.hours),
    lullRuleShare: formatNumber(100 * LULL_RULE.share),
    lullCount: formatNumber(LULLS.length),
    lullCountStrict: formatNumber(findLulls(0.06).length),
    lullCountLoose: formatNumber(findLulls(0.15).length),
    lullLongestDates: formatLullDates(LONGEST_LULL),
    lullLongestDays: formatNumber((LONGEST_LULL.end - LONGEST_LULL.start) / 24),
    dwdLullsPerYear: formatNumber(data.DWD_LULLS_PER_YEAR),
    lullStorageHours: formatNumber(lull.storageHours, 1),
    lullStorageGwh: formatNumber(LULL_LIMITS.storageGwh),
    lullWeek: formatNumber(HARDEST_WEEK.number),
    lullWeekDates: HARDEST_WEEK.dates,
    lullWeekShare: formatNumber(getBackupShare(HARDEST_WEEK)),
    lullPeak: formatNumber(getBackup(lull.hardestHour)),
    lullHydrogenGw: formatNumber(LULL_LIMITS.hydrogen),
    lullImportGw: formatNumber(LULL_LIMITS.imports),
    lullLargestImport: formatNumber(lull.largestImport),
    lullHydrogenTwh: formatNumber(lull.hydrogenTwh),
    lullImportTwh: formatNumber(lull.importTwh),
    lullFlexibleCars: formatNumber(100 * LULL_LIMITS.flexibleCars),
    lullWindBelowMean: formatNumber(100 * (1 - LULL_WIND_INDEX.onshore)),
    lullFlexibleTwh: formatNumber(lull.flexibleTwh),
    lullFuelTwh: formatNumber((lull.hydrogenTwh * plan.turbineFuel) / plan.hydrogenPower),
    lullElectrolysisTwh: formatNumber(lull.flexibleTwh * plan.electrolysisEfficiency),
    lullUnshiftedPeak: formatNumber(LULL_UNSHIFTED_PEAK),
    lullResidualPeak: formatNumber(lull.residualPeak),
    planTurbineEfficiency: percent(plan.hydrogenPower, plan.turbineFuel),
    planFlexibleTwh: formatNumber(plan.flexible),
    planResidualPeak: formatNumber(plan.residualPeak),
    planImportTwh: formatNumber(plan.imports),
    planExportTwh: formatNumber(plan.exports),
    planHydrogenTwh: formatNumber(plan.hydrogenPower),
  };
}
