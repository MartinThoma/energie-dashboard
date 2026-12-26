#!/usr/bin/env node
// Writes src/lull-data.js: where the electricity of scenario C 2045 would come from in every hour, with
// the weather of 2025. This is a simplified calculation of this project, not a result of the grid
// operators; DESIGN.md explains it and compares it with theirs. The result is committed.
//
// Usage: node scripts/build-lull.mjs <folder>   downloads into the folder what is not there yet (needs unzip)
//
// Weather and today's demand: Bundesnetzagentur | SMARD.de and Deutscher Wetterdienst, both CC BY 4.0.
// Scenario: grid development plan 2037/2045 (2025), second draft, chapters 2 and 3 ("NEP" below).

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const TARGET = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "lull-data.js");
const SMARD = "https://www.smard.de/app/chart_data";
const DWD = "https://opendata.dwd.de/climate_environment/CDC/observations_germany/climate/hourly/air_temperature/historical/";
const HOUR = 3_600_000;
const WEEKS = 52;
const HOURS = WEEKS * 168;
/** Monday of week 1 of 2025, midnight CET. CET all year, so that every day has 24 hours. */
const START = Date.UTC(2024, 11, 29, 23);

/** SMARD ids: hourly output or demand in MWh, and capacity in MW. */
const SERIES = { windOnshore: 4067, windOffshore: 1225, solar: 4068, hydro: 1226, demand: 410 };
const CAPACITY = { windOnshore: 186, windOffshore: 4076 };
/** DWD stations in or near large cities, spread over the country; each counts the same. */
const STATIONS = { Berlin: "00433", Hamburg: "01975", München: "03379", Köln: "02667", Frankfurt: "01420", Stuttgart: "04931", Hannover: "02014", Leipzig: "02932", Düsseldorf: "01078", Bremen: "00691", Erfurt: "01270", Dresden: "01048" };

/** Scenario C 2045. GW: NEP table 1 and 8. TWh: NEP figures 6 and 21. Hours: NEP figure 33. */
const SCENARIO = {
  gw: { solar: 440, windOnshore: 176, windOffshore: 70, hydrogen: 81.3, biomass: 3, waste: 1.9 },
  /** What the plants could supply before curtailment: the TWh of figure 21 plus the 7.7 TWh of table 15, by share. */
  potentialTwh: { solar: 414.8 * 1.0068, windOnshore: 473.4 * 1.0068, windOffshore: 247.5 * 1.0068 },
  hydroTwh: 18.1, biomassTwh: 9, wasteTwh: 5.7,
  /** Demand without electrolysis and district heating. `other`: appliances, industry, buses and trains. */
  demandTwh: { other: 76 + 86 + 354.5 + 16.9, dataCentres: 116.2, electricCars: 166.1, heating: 82.1 + 27 + 8.6 + 5.4 },
  /** Losses in both grids and the plants' own use, on top of the demand. */
  lossesTwh: 34.8 + 40.6 + 0.6,
  /** Households that shift their demand to the market or the grid: NEP table 6. */
  flexibleCars: 0.8,
  /** Small and large batteries, and pumped storage with the energy of today's plants (BMWK: 39 GWh). */
  storage: { gw: 80.9 + 94.1 + 11.9, gwh: 192.4 + 187.5 + 39, efficiency: (50.4 + 35.8 + 13.2) / (54.8 + 38.9 + 14.4) },
  /** Electrolysis (241.0 TWh in 3516 h) and heat pumps and boilers of district heating (29.0 in 2955, 1.8 in 1424). */
  flexibleGw: 241000 / 3516 + 29000 / 2955 + 1800 / 1424,
  /** NEP table 11: what all neighbours together can send to Germany. */
  importGw: 8.4 + 3 + 5.5 + 3 + 2.6 + 5.5 + 2 + 4.8 + 4.8 + 5 + 1.4 + 3 + 0.6,
};
/** The years whose mean yield stands for average wind and rivers. */
const NORMAL_YEARS = [2021, 2022, 2023, 2024, 2025];
/** NEP takes the weather of this year, so its heating demand belongs to the temperatures of this year. */
const NEP_WEATHER_YEAR = 2012;

const sum = (values) => values.reduce((total, value) => total + value, 0);
/** The file has steps of 0.1 GW; the dispatch works with the same numbers, so that every hour adds up. */
const round = (value) => Math.round(value * 10) / 10;
const roundDown = (value) => Math.floor(value * 10) / 10;
const createHours = (getValue) => Float64Array.from({ length: HOURS }, (_, hour) => getValue(hour));
const scaleTo = (values, total) => {
  const factor = total / sum(values);
  return values.map((value) => value * factor);
};

// ---------- Downloads ----------

const folder = process.argv[2];
if (!folder) throw new Error("Usage: node scripts/build-lull.mjs <folder>");
mkdirSync(folder, { recursive: true });

async function download(url, name) {
  const path = join(folder, name);
  if (!existsSync(path)) {
    const response = await fetch(url, { signal: AbortSignal.timeout(60_000) });
    if (!response.ok) throw new Error(`${response.status} ${url}`);
    writeFileSync(path, Buffer.from(await response.arrayBuffer()));
  }
  return path;
}
const downloadJson = async (path) => JSON.parse(readFileSync(await download(`${SMARD}/${path}`, path.replaceAll("/", "_")), "utf8"));

/** A SMARD series as a map from the start of the hour or year to the value. */
async function readSmard(id, resolution, from = 0, to = Infinity) {
  const { timestamps } = await downloadJson(`${id}/DE/index_${resolution}.json`);
  const values = new Map();
  for (const time of timestamps.filter((start) => start > from - 8 * 24 * HOUR && start < to)) {
    const { series } = await downloadJson(`${id}/DE/${id}_DE_${resolution}_${time}.json`);
    for (const [start, value] of series) values.set(start, value);
  }
  return values;
}

async function readHours(id) {
  const values = await readSmard(id, "hour", START, START + HOURS * HOUR);
  return createHours((hour) => {
    const value = values.get(START + hour * HOUR);
    if (!Number.isFinite(value)) throw new Error(`SMARD ${id} has no value for hour ${hour}`);
    return value / 1000;
  });
}

const readYears = async (id) =>
  new Map([...(await readSmard(id, "year"))].map(([start, value]) => [new Date(start + 12 * HOUR).getUTCFullYear(), value]));

/** Mean temperature of the stations by hour (UTC), from the year before NEP_WEATHER_YEAR on. */
async function readTemperatures() {
  const listing = readFileSync(await download(DWD, "dwd.html"), "utf8");
  const sums = new Map();
  for (const station of Object.values(STATIONS)) {
    const name = listing.match(new RegExp(`stundenwerte_TU_${station}_\\d+_\\d+_hist\\.zip`))[0];
    const text = execFileSync("unzip", ["-p", await download(DWD + name, name), "produkt_tu_stunde_*"], { encoding: "utf8", maxBuffer: 2 ** 28 });
    for (const line of text.split("\n").slice(1)) {
      const [, stamp, , value] = line.split(";");
      const year = Number(stamp?.slice(0, 4));
      if (!([2011, 2012, 2024, 2025].includes(year)) || Number(value) < -90) continue;
      const time = Date.UTC(year, Number(stamp.slice(4, 6)) - 1, Number(stamp.slice(6, 8)), Number(stamp.slice(8, 10)));
      const entry = sums.get(time) ?? [0, 0];
      sums.set(time, [entry[0] + Number(value), entry[1] + 1]);
    }
  }
  return new Map([...sums].map(([time, [total, count]]) => [time, total / count]));
}

// ---------- Weather ----------

/** Yield of the years in full-load hours; the capacity is the mean of the start and the end of the year. */
function getYields(output, capacity) {
  return new Map(NORMAL_YEARS.map((year) => [year, output.get(year) / ((capacity.get(year) + capacity.get(year + 1)) / 2)]));
}

/** 2025 against the mean of NORMAL_YEARS. */
const getIndex = (yields) => yields.get(2025) / (sum([...yields.values()]) / yields.size);

/**
 * Wind output of the future fleet. The hourly use of today's capacity is scaled so that a normal year gives
 * the yield of the NEP. Linear, although new turbines gain most in weak wind: that would flatter the lulls.
 */
function scaleWind(output, capacity, gw, potential, index) {
  const getCapacity = (hour) => {
    const share = (START + hour * HOUR - Date.UTC(2025, 0, 1)) / (365 * 24 * HOUR);
    return (capacity.get(2025) + share * (capacity.get(2026) - capacity.get(2025))) / 1000;
  };
  const use = createHours((hour) => output[hour] / getCapacity(hour));
  const target = (potential * index * 1000) / gw;
  // Clipping at the capacity takes some energy away, so the factor is searched.
  let [low, high] = [0.5, 5];
  for (let i = 0; i < 60; i++) {
    const factor = (low + high) / 2;
    if (sum(use.map((value) => Math.min(1, value * factor))) < target) low = factor;
    else high = factor;
  }
  return { factor: low, values: use.map((value) => gw * Math.min(1, value * low)) };
}

/** Mean temperature of the `hours` up to `time`. */
function getMeanTemperature(temperatures, time, hours) {
  const values = Array.from({ length: hours }, (_, i) => temperatures.get(time - i * HOUR)).filter(Number.isFinite);
  return sum(values) / values.length;
}

/** How far the mean of the last three days is below 15 °C, for every hour from `start` on. */
const createCold = (temperatures, start) =>
  createHours((hour) => Math.max(0, 15 - getMeanTemperature(temperatures, start + (Math.floor(hour / 24) * 24 + 23) * HOUR, 72)));

/**
 * Electricity for heating by hour, in arbitrary units: heat by the cold of the last three days plus a constant
 * amount for hot water, more by day than by night. The efficiency falls with the outside temperature
 * (Ruhnau et al. 2019, air source heat pumps, corrected by 0.85).
 */
function createHeating(temperatures, start, hotWater) {
  const getEfficiency = (lift) => 0.85 * (6.08 - 0.09 * lift + 0.0005 * lift ** 2);
  const day = createCold(temperatures, start);
  return createHours((hour) => {
    const outside = temperatures.get(start + hour * HOUR) ?? getMeanTemperature(temperatures, start + hour * HOUR, 24);
    const isDay = hour % 24 >= 6 && hour % 24 < 22;
    const rhythm = isDay ? 1.1 : 0.8;
    return rhythm * (day[hour] / getEfficiency(Math.max(15, 40 - outside)) + hotWater / getEfficiency(Math.max(15, 50 - outside)));
  });
}

// ---------- Dispatch ----------

/** Fills the lowest hours of a day until `energy` is used up; no hour gets more than `limit`. */
function fillValleys(levels, energy, limit) {
  let [low, high] = [Math.min(...levels), Math.max(...levels) + energy];
  const getFill = (level) => levels.map((value) => Math.min(limit, Math.max(0, level - value)));
  for (let i = 0; i < 60; i++) {
    const level = (low + high) / 2;
    if (sum(getFill(level)) < energy) low = level;
    else high = level;
  }
  return getFill(high);
}

/** The same for every 24 hours of the year, the first from hour `first` on; `sign` -1 cuts the peaks instead. */
function spreadByDay(residual, energyPerDay, limit, { sign = 1, first = 0 } = {}) {
  const result = new Float64Array(HOURS);
  for (let day = 0; day < HOURS / 24; day++) {
    const hours = Array.from({ length: 24 }, (_, hour) => (first + day * 24 + hour) % HOURS);
    const levels = hours.map((hour) => sign * residual[hour]);
    fillValleys(levels, energyPerDay, limit).forEach((value, index) => (result[hours[index]] = value));
  }
  return result;
}

/**
 * What a gap (positive) or a surplus (negative) in GW costs: hydrogen plants first, then imports, and a
 * shortage last. The square keeps the plants level, so that they also fill the storage before a peak.
 * A surplus is worth something up to the capacity of electrolysis and district heating.
 */
function getCost(gap) {
  if (gap <= 0) return -0.3 * Math.min(-gap, SCENARIO.flexibleGw);
  const [hydrogen, foreign] = [SCENARIO.gw.hydrogen, SCENARIO.importGw];
  return gap + 0.002 * gap ** 2 + 2 * Math.max(0, gap - hydrogen) + 100 * Math.max(0, gap - hydrogen - foreign);
}

/** Charging (positive) and discharging of all storage as one, with the weather known in advance: dynamic programming over steps of 1 GWh. */
function runStorage(residual) {
  const { gw, gwh, efficiency } = SCENARIO.storage;
  const [levels, reach] = [Math.floor(gwh) + 1, Math.floor(gw)];
  const chargeReach = Math.floor(gw * efficiency);
  const choices = new Int16Array(HOURS * levels);
  let future = new Float64Array(levels);
  for (let hour = HOURS - 1; hour >= 0; hour--) {
    const costs = Float64Array.from({ length: reach + chargeReach + 1 }, (_, i) => {
      const step = i - reach;
      return getCost(residual[hour] + (step > 0 ? step / efficiency : step));
    });
    const now = new Float64Array(levels);
    for (let level = 0; level < levels; level++) {
      let best = Infinity;
      for (let next = Math.max(0, level - reach); next <= Math.min(levels - 1, level + chargeReach); next++) {
        const cost = costs[next - level + reach] + future[next];
        if (cost < best - 1e-9) {
          best = cost;
          choices[hour * levels + level] = next - level;
        }
      }
      now[level] = best;
    }
    future = now;
  }
  // The plan knows only whole GWh. Where it nearly closes the gap, the storage closes it, at most 1 GWh off the plan.
  let level = Math.floor(gwh / 2);
  let filled = level;
  const change = (flow) => filled + (flow > 0 ? flow * efficiency : flow);
  const flow = createHours((hour) => {
    level += choices[hour * levels + level];
    const missing = level - filled;
    const closing = -residual[hour];
    const isClose = Math.abs(closing) <= gw && Math.abs(change(closing) - level) <= 1 && change(closing) >= 0 && change(closing) <= gwh;
    const planned = roundDown(Math.min(gw, Math.abs(missing) / (missing > 0 ? efficiency : 1))) * Math.sign(missing);
    const chosen = isClose ? closing : planned;
    filled = change(chosen);
    return chosen;
  });
  return flow;
}

// ---------- The year ----------

const [windOnshore, windOffshore, sunToday, hydro, today] = await Promise.all(Object.values(SERIES).map(readHours));
const [onshoreYears, offshoreYears, hydroYears, onshoreCapacity, offshoreCapacity] = await Promise.all([SERIES.windOnshore, SERIES.windOffshore, SERIES.hydro, CAPACITY.windOnshore, CAPACITY.windOffshore].map(readYears));
const temperatures = await readTemperatures();

const indexes = {
  windOnshore: getIndex(getYields(onshoreYears, onshoreCapacity)),
  windOffshore: getIndex(getYields(offshoreYears, offshoreCapacity)),
  hydro: hydroYears.get(2025) / (sum(NORMAL_YEARS.map((year) => hydroYears.get(year))) / NORMAL_YEARS.length),
};
const onshore = scaleWind(windOnshore, onshoreCapacity, SCENARIO.gw.windOnshore, SCENARIO.potentialTwh.windOnshore, indexes.windOnshore);
const offshore = scaleWind(windOffshore, offshoreCapacity, SCENARIO.gw.windOffshore, SCENARIO.potentialTwh.windOffshore, indexes.windOffshore);
// SMARD misses the solar power that households use themselves, so its yield says nothing about the year: a normal year.
const sun = scaleTo(sunToday, SCENARIO.potentialTwh.solar * 1000);
const rivers = scaleTo(hydro, SCENARIO.hydroTwh * indexes.hydro * 1000);

const { demandTwh } = SCENARIO;
const losses = 1 + SCENARIO.lossesTwh / sum(Object.values(demandTwh));
const nepStart = Date.UTC(NEP_WEATHER_YEAR, 0, 1) - HOUR;
const hotWater = (0.25 * sum(createCold(temperatures, nepStart))) / HOURS;
const heating2012 = sum(createHeating(temperatures, nepStart, hotWater));
const heating = createHeating(temperatures, START, hotWater).map((value) => (value / heating2012) * demandTwh.heating * 1000 * losses);
const appliances = scaleTo(today, demandTwh.other * 1000 * losses);
const dataCentres = (demandTwh.dataCentres * 1000 * losses) / HOURS;
/** Cars charge at home in the evening or, a smaller part, at work; the flexible ones take the best hours of the day. */
const CHARGING = [2, 2, 1, 1, 1, 1, 2, 3, 5, 5, 4, 4, 4, 4, 4, 5, 6, 9, 10, 9, 7, 5, 4, 2];
const carsPerDay = (demandTwh.electricCars * 1000 * losses) / (HOURS / 24);
const fixedCars = createHours((hour) => ((1 - SCENARIO.flexibleCars) * carsPerDay * CHARGING[hour % 24]) / sum(CHARGING));

const wind = createHours((hour) => round(onshore.values[hour] + offshore.values[hour]));
const solar = sun.map(round);
const renewable = createHours((hour) => wind[hour] + solar[hour] + rivers[hour]);
const fixed = createHours((hour) => appliances[hour] + dataCentres + heating[hour] + fixedCars[hour]);
// Not more than three times the mean power of all flexible cars at once: not every car is plugged in.
const flexibleDay = SCENARIO.flexibleCars * carsPerDay;
// Not all cars leave at the same time: a quarter each has its 24 hours from midnight, 6, 12 and 18 o'clock on.
const cars = new Float64Array(HOURS);
for (const first of [0, 6, 12, 18]) {
  const levels = createHours((hour) => fixed[hour] + cars[hour] - renewable[hour]);
  spreadByDay(levels, flexibleDay / 4, (3 * flexibleDay) / 24 / 4, { first }).forEach((value, hour) => (cars[hour] += value));
}
const demand = createHours((hour) => round(fixed[hour] + cars[hour]));
const burnt = ((SCENARIO.biomassTwh + SCENARIO.wasteTwh) * 1000) / (HOURS / 24);
const biomass = spreadByDay(createHours((hour) => demand[hour] - renewable[hour]), burnt, SCENARIO.gw.biomass + SCENARIO.gw.waste, { sign: -1 });
const steady = createHours((hour) => round(rivers[hour] + biomass[hour]));

const residual = createHours((hour) => round(demand[hour] - wind[hour] - solar[hour] - steady[hour]));
const flow = runStorage(residual);
const gap = createHours((hour) => round(residual[hour] + flow[hour]));

// ---------- The file ----------

// NEP figure 32: demand without electrolysis and district heating minus wind and solar, in the worst hour.
const findPeak = (load) => {
  const values = Array.from(load, (value, hour) => value - wind[hour] - solar[hour]);
  const peak = Math.max(...values);
  return { gw: round(peak), hour: new Date(START + (values.indexOf(peak) + 1) * HOUR).toISOString().slice(0, 13) };
};
const unshifted = createHours((hour) => fixed[hour] + (flexibleDay * CHARGING[hour % 24]) / sum(CHARGING));

const DIGITS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
/** Two characters per hour (0 to 409.5 GW in steps of 0.1), one string per week. */
function encode(values, offset = 0) {
  const codes = Array.from(values, (value) => Math.round((value + offset) * 10));
  if (codes.some((code) => !(code >= 0 && code < 4096))) throw new Error("A value does not fit into two characters");
  const text = codes.map((code) => DIGITS[code >> 6] + DIGITS[code & 63]).join("");
  return Array.from({ length: WEEKS }, (_, week) => text.slice(week * 336, week * 336 + 336));
}
const FLOW_OFFSET = 200;
const encoded = { steady: encode(steady), wind: encode(wind), solar: encode(solar), demand: encode(demand), storageFlow: encode(flow, FLOW_OFFSET) };
const limits = {
  hydrogen: SCENARIO.gw.hydrogen,
  imports: round(SCENARIO.importGw),
  flexible: round(SCENARIO.flexibleGw),
  flexibleCars: SCENARIO.flexibleCars,
  storageGw: round(SCENARIO.storage.gw),
  storageGwh: round(SCENARIO.storage.gwh),
  storageEfficiency: Number(SCENARIO.storage.efficiency.toFixed(6)),
};
writeFileSync(
  TARGET,
  `// Generated by scripts/build-lull.mjs: do not edit. A simplified calculation of this project: the electricity of
// scenario C 2045 in the ${HOURS} hours of the calendar weeks 1 to 52 of 2025 (CET all year), with their weather.
// Derived from data of "Bundesnetzagentur | SMARD.de" and Deutscher Wetterdienst, both CC BY 4.0
// (https://creativecommons.org/licenses/by/4.0/), changed: scaled to the plants and the demand of the scenario.

/** Start of the first hour. */
export const LULL_START = ${START};
/** GW, for the storage also GWh; \`flexible\` is electrolysis and district heating. */
export const LULL_LIMITS = ${JSON.stringify(limits)};
export const LULL_DIGITS = "${DIGITS}";
/** Taken off \`storageFlow\` in GW: charging is positive, discharging negative. */
export const LULL_FLOW_OFFSET = ${FLOW_OFFSET};
/** The full-load hours of the wind turbines in 2025 as a part of the mean of ${NORMAL_YEARS[0]} to ${NORMAL_YEARS.at(-1)}. */
export const LULL_WIND_INDEX = ${JSON.stringify({ onshore: Number(indexes.windOnshore.toFixed(3)), offshore: Number(indexes.windOffshore.toFixed(3)) })};
/** The largest demand minus wind and solar in GW, if no car shifted its charging. */
export const LULL_UNSHIFTED_PEAK = ${findPeak(unshifted).gw};
/** One string per week, two digits per hour, in steps of 0.1 GW. */
export const LULL_WEEKS = ${JSON.stringify(encoded, null, 1)};
`,
);

// ---------- Report: compare with the NEP before committing the file ----------

const toTwh = (values) => (sum(values) / 1000).toFixed(1).padStart(7);
const pick = (getValue) => gap.map((value, hour) => getValue(value, hour));
const { hydrogen: hydrogenGw } = SCENARIO.gw;
const rows = [
  ["water, biomass, waste", steady, 32.8],
  ["wind onshore", onshore.values, 473.4],
  ["wind offshore", offshore.values, 247.5],
  ["solar", solar, 414.8],
  ["storage out", flow.map((value) => Math.max(0, -value)), 99.4],
  ["storage in", flow.map((value) => Math.max(0, value)), 108.1],
  ["hydrogen", pick((value) => Math.min(hydrogenGw, Math.max(0, value))), 32.1],
  ["imports (NEP: net)", pick((value) => Math.max(0, value - hydrogenGw)), 91],
  ["demand", demand, 1014.8],
  ["electrolysis, heat", pick((value) => Math.min(SCENARIO.flexibleGw, Math.max(0, -value))), 271.8],
  ["surplus", pick((value) => Math.max(0, -value - SCENARIO.flexibleGw)), 7.7],
];
console.log("2025 against a normal year", indexes, "heating TWh", toTwh(heating));
for (const [name, values, nep] of rows) console.log(name.padEnd(22), toTwh(values), "TWh, NEP", String(nep).padStart(7), " max", Math.max(...values).toFixed(0), "GW");
console.log("largest residual load", findPeak(demand), "without shifting cars", findPeak(unshifted), "NEP 164.3 GW, December evening");
console.log("uncovered hours", gap.filter((value) => value > hydrogenGw + SCENARIO.importGw).length);
console.log("max supply", Math.max(...gap.map((v, h) => steady[h] + wind[h] + solar[h] + Math.max(0, -flow[h]) + Math.max(0, v))));
