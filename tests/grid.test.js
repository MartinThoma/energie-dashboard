// The generated data of the grid map (scripts/build-grid.mjs) and the planned lines in data.js.
import assert from "node:assert/strict";
import { test } from "node:test";
import { PLANNED_DC_LINES, GAS_TRANSMISSION_KM, SOURCES } from "../src/data.js";
import { projectToMap, projectToUtm32 } from "../src/geo.js";
import { GAS_PIPELINES, GAS_STORAGES } from "../src/grid-gas.js";
import { POWER_LINES } from "../src/grid-power.js";
import { MAP_ORIGIN, MAP_SIZE } from "../src/map-data.js";

const checkOnMap = ([x, y]) => x >= 0 && y >= 0 && x <= MAP_SIZE.width && y <= MAP_SIZE.height;

test("the projection gives the UTM coordinates of a known point", () => {
  // 9° E is the central meridian of zone 32: easting 500 km; Berlin lies about 300 km east of it.
  assert.equal(Math.round(projectToUtm32(9, 48)[0]), 500000);
  const [easting, northing] = projectToUtm32(13.405, 52.52);
  assert.ok(Math.abs(easting - 798500) < 1000 && Math.abs(northing - 5828000) < 1000, `${easting} ${northing}`);
});

for (const [id, layer, minKm, maxKm] of [
  ["380-kv", POWER_LINES.kv380, 15000, 25000],
  ["220-kv", POWER_LINES.kv220, 5000, 12000],
  ["gas-large", GAS_PIPELINES.large, 3000, 10000],
  ["gas-small", GAS_PIPELINES.small, 10000, GAS_TRANSMISSION_KM],
]) {
  test(`a grid layer has lines on the map and a plausible length: ${id}`, () => {
    assert.ok(layer.km >= minKm && layer.km <= maxKm, `${layer.km} km`);
    const points = [...layer.path.matchAll(/(-?\d+) (-?\d+)/g)].map((match) => [Number(match[1]), Number(match[2])]);
    assert.ok(points.length > 100);
    assert.deepEqual(points.filter((point) => !checkOnMap(point)), []);
  });
}

test("gas storage sites lie on the map", () => {
  assert.ok(GAS_STORAGES.length > 40);
  assert.deepEqual(GAS_STORAGES.filter(({ center }) => !checkOnMap(center)), []);
});

test("gas storage sites give their size only as a reported number", () => {
  for (const key of ["workingGas", "withdrawal", "startYear"]) {
    assert.deepEqual(GAS_STORAGES.filter((storage) => storage[key] !== null && !Number.isInteger(storage[key])), [], key);
  }
  assert.ok(GAS_STORAGES.filter(({ workingGas }) => workingGas !== null).length > 40);
});

for (const line of PLANNED_DC_LINES) {
  const id = line.code;
  test(`a direct-current line under construction runs between two places in Germany: ${id}`, () => {
    for (const [, lon, lat] of [line.from, line.to]) assert.ok(checkOnMap(projectToMap(lon, lat, MAP_ORIGIN)));
  });
  test(`a direct-current line under construction runs from north to south: ${id}`, () => {
    assert.ok(line.from[2] > line.to[2]);
  });
  test(`a direct-current line under construction has its progress and sources: ${id}`, () => {
    assert.ok(line.doneKm > 0 && line.doneKm < line.km, `${line.doneKm} of ${line.km} km`);
    assert.ok(line.commissioning >= 2026);
    assert.ok(SOURCES[line.source] && (line.cost === null || SOURCES[line.cost.source]));
  });
}
