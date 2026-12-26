import assert from "node:assert/strict";
import { test } from "node:test";
import { BUILDING_BLOCKS, GRID_PLAN_C_2045 } from "../src/data.js";
import { LULL_LIMITS, LULL_UNSHIFTED_PEAK } from "../src/lull-data.js";
import * as lull from "../src/lull.js";

const hours = lull.LULL_YEAR.flatMap((week) => week.hours);
const sum = (values) => values.reduce((total, value) => total + value, 0);
const getCapacity = (id) => BUILDING_BLOCKS.find((block) => block.id === id).values.at(-1);

test("the year has 52 weeks of 168 hours, from Monday to Sunday", () => {
  assert.equal(hours.length, 8736);
  assert.equal(new Date(hours[0].time + 3_600_000).toISOString(), "2024-12-30T00:00:00.000Z");
  assert.deepEqual(lull.getDays(lull.LULL_YEAR[2]).map((day) => day.name), ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]);
});

test("in every hour the sources supply what the demand and the other uses take", () => {
  const wrong = hours.filter(({ parts, uses, demand }) => Math.abs(sum(Object.values(parts)) - demand - sum(Object.values(uses))) > 0.01);
  assert.deepEqual(wrong, []);
});

for (const [id, getValue, limit] of [
  ["sun", ({ parts }) => parts.sun, getCapacity("solar")],
  ["wind", ({ parts }) => parts.wind, getCapacity("windOnshore") + getCapacity("windOffshore")],
  ["discharge", ({ parts }) => parts.discharge, LULL_LIMITS.storageGw],
  ["charging", ({ uses }) => uses.charging, LULL_LIMITS.storageGw],
  ["hydrogen", ({ parts }) => parts.hydrogenPower, getCapacity("thermal")],
  ["imports", ({ parts }) => parts.imports, LULL_LIMITS.imports],
]) {
  test(`nothing supplies more than scenario C builds: ${id}`, () => {
    const values = hours.map(getValue);
    assert.ok(Math.min(...values) >= 0);
    assert.ok(Math.max(...values) <= limit + 0.05, `${Math.max(...values)} GW of ${limit} GW`);
  });
}

test("the storage never holds more than its capacity or less than nothing", () => {
  let level = Math.floor(LULL_LIMITS.storageGwh / 2);
  const levels = hours.map(({ parts, uses }) => (level += uses.charging * LULL_LIMITS.storageEfficiency - parts.discharge));
  assert.ok(Math.min(...levels) >= -0.5, `${Math.min(...levels)} GWh`);
  assert.ok(Math.max(...levels) <= LULL_LIMITS.storageGwh + 0.5, `${Math.max(...levels)} GWh`);
});

test("imports start only when all hydrogen plants run", () => {
  assert.deepEqual(hours.filter(({ parts }) => parts.imports > 0 && parts.hydrogenPower < LULL_LIMITS.hydrogen), []);
});

test("shifting the cars lowers the peak, and the grid operators, who shift less, lie in between", () => {
  const { residualPeak } = lull.getLullTotals();
  assert.ok(residualPeak < GRID_PLAN_C_2045.residualPeak && GRID_PLAN_C_2045.residualPeak < LULL_UNSHIFTED_PEAK, `${residualPeak} GW`);
});

for (const [id, week, dates] of [
  ["two-months", 1, "30. Dezember bis 5. Januar"],
  ["one-month", 3, "13. bis 19. Januar"],
  ["last", 52, "22. bis 28. Dezember"],
]) {
  test(`a week names its first and last day: ${id}`, () => assert.equal(lull.LULL_YEAR[week - 1].dates, dates));
}

for (const [id, address, week] of [
  ["first", "dunkelflaute-kw-1", 1],
  ["last", "dunkelflaute-kw-52", 52],
  ["too-large", "dunkelflaute-kw-53", undefined],
  ["zero", "dunkelflaute-kw-0", undefined],
  ["figure", "dunkelflaute-woche", undefined],
]) {
  test(`the link to a week opens it: ${id}`, () => assert.equal(lull.readWeekLink(address), week));
}

test("a lull is every stretch of 48 hours in which wind and solar supply less than a tenth of their capacity", () => {
  const capacity = getCapacity("solar") + getCapacity("windOnshore") + getCapacity("windOffshore");
  const isLull = (first) => sum(hours.slice(first, first + 48).map(({ parts }) => parts.wind + parts.sun)) / 48 < 0.1 * capacity;
  const expected = new Set();
  for (let first = 0; first + 48 <= hours.length; first++) if (isLull(first)) for (let hour = first; hour < first + 48; hour++) expected.add(hour);
  const found = lull.LULLS.flatMap(({ start, end }) => Array.from({ length: end - start }, (_, index) => start + index));
  assert.deepEqual(found, [...expected].sort((a, b) => a - b));
  assert.ok(lull.LULLS.every(({ start }, index) => !index || start > lull.LULLS[index - 1].end));
});

test("a lull that crosses Sunday night is marked in both weeks", () => {
  assert.deepEqual([3, 4].map((week) => lull.getWeekLulls(week).length), [1, 1]);
  assert.equal(lull.getWeekLulls(3)[0].end, 168);
  assert.equal(lull.getWeekLulls(4)[0].start, 0);
  assert.deepEqual(lull.getWeekLulls(24), []);
  assert.equal(sum(lull.LULL_YEAR.flatMap(lull.getDays).map((day) => day.lullHours)), sum(lull.LULLS.map(({ start, end }) => end - start)));
});
