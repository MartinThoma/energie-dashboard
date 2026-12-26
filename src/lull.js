// The electricity of scenario C 2045 hour by hour with the weather of 2025, without DOM. It decodes
// lull-data.js, which scripts/build-lull.mjs calculates, and derives the rest from the balance of each hour.

import { BUILDING_BLOCKS } from "./data.js";
import { LULL_DIGITS, LULL_FLOW_OFFSET, LULL_LIMITS, LULL_START, LULL_WEEKS } from "./lull-data.js";

const HOUR = 3_600_000;
export const HOURS_PER_WEEK = 168;
export const WEEK_COUNT = LULL_WEEKS.demand.length;

/**
 * Where the electricity comes from, from the bottom of the stack up. The order keeps colours apart that are
 * hard to tell from each other: solar and hydrogen would touch if solar were above wind.
 */
export const LULL_SOURCES = {
  steady: "Wasser, Biomasse, Abfall",
  sun: "Photovoltaik",
  wind: "Wind",
  discharge: "Speicher",
  hydrogenPower: "Wasserstoffkraftwerke",
  imports: "Import",
};
/** What takes the electricity that nobody needs in the same hour. */
export const LULL_USES = { charging: "Speicher laden", flexible: "Elektrolyse und Fernwärme", surplus: "übrig (Export oder abgeregelt)" };

const findLargest = (items, getValue) => items.reduce((best, item) => (getValue(item) > getValue(best) ? item : best));
const sum = (values) => values.reduce((total, value) => total + value, 0);
const roundTenth = (value) => Math.round(value * 10) / 10;

/** The GW of one week, one value per hour. */
function decodeWeek(text, offset = 0) {
  return Array.from({ length: HOURS_PER_WEEK }, (_, hour) => (LULL_DIGITS.indexOf(text[2 * hour]) * 64 + LULL_DIGITS.indexOf(text[2 * hour + 1])) / 10 - offset);
}

/** German date and time of an hour in CET, which the calculation uses all year. */
function formatTime(time, options) {
  return new Intl.DateTimeFormat("de-DE", { timeZone: "UTC", ...options }).format(time + HOUR);
}

/** One hour in GW. What renewables and storage leave open comes from hydrogen first and then from abroad. */
function createHour(time, { steady, wind, sun, demand, flow }) {
  const gap = roundTenth(demand + flow - steady - wind - sun);
  const parts = {
    steady,
    sun,
    wind,
    discharge: Math.max(0, -flow),
    hydrogenPower: Math.min(LULL_LIMITS.hydrogen, Math.max(0, gap)),
    imports: roundTenth(Math.max(0, gap - LULL_LIMITS.hydrogen)),
  };
  const uses = {
    charging: Math.max(0, flow),
    flexible: Math.min(LULL_LIMITS.flexible, Math.max(0, -gap)),
    surplus: roundTenth(Math.max(0, -gap - LULL_LIMITS.flexible)),
  };
  return { time, parts, uses, demand, total: sum(Object.values(parts)) };
}

const sumParts = (hours, pick, keys) => Object.fromEntries(Object.keys(keys).map((key) => [key, sum(hours.map((hour) => pick(hour)[key]))]));

/** GWh of some hours by source, and the demand. */
const sumHours = (hours) => ({ parts: sumParts(hours, (hour) => hour.parts, LULL_SOURCES), uses: sumParts(hours, (hour) => hour.uses, LULL_USES), demand: sum(hours.map((hour) => hour.demand)) });

/** "13. bis 19. Januar", with the month twice where it changes. */
function formatDates(first, last) {
  const isSameMonth = formatTime(first, { month: "numeric" }) === formatTime(last, { month: "numeric" });
  const from = isSameMonth ? `${formatTime(first, { day: "numeric" })}.` : formatTime(first, { day: "numeric", month: "long" });
  return `${from} bis ${formatTime(last, { day: "numeric", month: "long" })}`;
}

function createWeek(index) {
  const start = LULL_START + index * HOURS_PER_WEEK * HOUR;
  const [steady, wind, sun, demand] = ["steady", "wind", "solar", "demand"].map((key) => decodeWeek(LULL_WEEKS[key][index]));
  const flows = decodeWeek(LULL_WEEKS.storageFlow[index], LULL_FLOW_OFFSET).map(roundTenth);
  const hours = flows.map((flow, hour) => createHour(start + hour * HOUR, { steady: steady[hour], wind: wind[hour], sun: sun[hour], demand: demand[hour], flow }));
  const totals = sumHours(hours);
  const getShare = (value) => (100 * value) / totals.demand;
  return {
    number: index + 1,
    dates: formatDates(start, start + (HOURS_PER_WEEK - 24) * HOUR),
    month: formatTime(start + (HOURS_PER_WEEK / 2) * HOUR, { month: "short" }),
    hours,
    ...totals,
    /** Percent of the demand of the week. */
    shares: { renewable: getShare(totals.parts.sun + totals.parts.wind), hydrogenPower: getShare(totals.parts.hydrogenPower), imports: getShare(totals.parts.imports) },
  };
}

export const LULL_YEAR = Array.from({ length: WEEK_COUNT }, (_, index) => createWeek(index));

const YEAR_HOURS = LULL_YEAR.flatMap((week) => week.hours);

/** GW of wind and solar in scenario C 2045. */
const RENEWABLE_GW = sum(BUILDING_BLOCKS.filter(({ id }) => ["solar", "windOnshore", "windOffshore"].includes(id)).map(({ values }) => values.at(-1)));
/** The limit of Deutscher Wetterdienst (`dwdLull`): 48 hours in which wind and solar supply on average less than 10% of their capacity. */
export const LULL_RULE = { hours: 48, share: 0.1 };

/**
 * The lulls of the year as { start, end } in hours since the first one, `end` excluded. A lull is all the hours
 * of the windows of 48 hours whose mean is below `share`, so windows that overlap are one lull.
 */
export function findLulls(share = LULL_RULE.share) {
  const { hours: length } = LULL_RULE;
  const lulls = [];
  let output = 0;
  YEAR_HOURS.forEach(({ parts }, hour) => {
    output += parts.wind + parts.sun;
    if (hour >= length) output -= YEAR_HOURS[hour - length].parts.wind + YEAR_HOURS[hour - length].parts.sun;
    if (hour < length - 1 || output / length >= share * RENEWABLE_GW) return;
    const start = hour - length + 1;
    const last = lulls.at(-1);
    if (last && start <= last.end) last.end = hour + 1;
    else lulls.push({ start, end: hour + 1 });
  });
  return lulls;
}
export const LULLS = findLulls();
export const LONGEST_LULL = findLargest(LULLS, ({ start, end }) => end - start);

/** The parts of the lulls that lie in a week, in hours since its beginning. */
export function getWeekLulls(number) {
  const first = (number - 1) * HOURS_PER_WEEK;
  return LULLS.map(({ start, end }) => ({ start: Math.max(0, start - first), end: Math.min(HOURS_PER_WEEK, end - first) })).filter(({ start, end }) => end > start);
}

/** "14. bis 22. Januar", from the first to the last hour of a lull. */
export const formatLullDates = ({ start, end }) => formatDates(YEAR_HOURS[start].time, YEAR_HOURS[end - 1].time);

/** What only hydrogen plants and neighbours can supply in an hour, in GW. */
export const getBackup = ({ parts }) => parts.hydrogenPower + parts.imports;
export const getBackupShare = ({ shares }) => shares.hydrogenPower + shares.imports;
/** The hour of a week or of the year in which hydrogen plants and neighbours have to supply most. */
export const findHardestHour = (hours) => findLargest(hours, getBackup);
/** The week with the largest share of hydrogen and imports. */
export const HARDEST_WEEK = findLargest(LULL_YEAR, getBackupShare);

/** The seven days of a week, in GWh; `lullHours` is how many hours of the day belong to a lull. */
export function getDays(week) {
  const lulls = getWeekLulls(week.number);
  return Array.from({ length: 7 }, (_, day) => {
    const hours = week.hours.slice(day * 24, day * 24 + 24);
    const { time } = hours[0];
    const lullHours = sum(lulls.map(({ start, end }) => Math.max(0, Math.min(end, day * 24 + 24) - Math.max(start, day * 24))));
    return { ...sumHours(hours), lullHours, name: formatTime(time, { weekday: "short" }), date: formatTime(time, { day: "numeric", month: "numeric" }) };
  });
}

export const formatHour = (time) => `${formatTime(time, { weekday: "long", day: "numeric", month: "long" })}, ${formatTime(time, { hour: "numeric" })}`;

export const createWeekLink = (number) => `dunkelflaute-kw-${number}`;
/** The number of the week an address names, or undefined. */
export function readWeekLink(address) {
  const number = Number(address.match(/^dunkelflaute-kw-([1-9]\d?)$/)?.[1]);
  return number <= WEEK_COUNT ? number : undefined;
}

/** The figures of the year that the text of the page names. */
export function getLullTotals() {
  const hours = YEAR_HOURS;
  const totals = sumHours(hours);
  return {
    hydrogenTwh: totals.parts.hydrogenPower / 1000,
    importTwh: totals.parts.imports / 1000,
    demandTwh: totals.demand / 1000,
    flexibleTwh: totals.uses.flexible / 1000,
    /** The largest demand that wind and solar leave open, in GW. */
    residualPeak: Math.max(...hours.map(({ demand, parts }) => demand - parts.wind - parts.sun)),
    /** How long all storage could supply the average demand. */
    storageHours: LULL_LIMITS.storageGwh / (totals.demand / hours.length),
    largestImport: Math.max(...hours.map((hour) => hour.parts.imports)),
    hardestHour: findHardestHour(hours),
  };
}
