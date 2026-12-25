// The generated data of the grid map (scripts/build-grid.mjs) and the planned lines in data.js.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ELECTROLYSERS, GAS_TRANSMISSION_KM, HYDROGEN, HYDROGEN_LINES, HYDROGEN_PLACES, PLANNED_DC_LINES, SOURCES } from "../src/data.js";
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

/** Length in km of the straight lines between the places of a hydrogen route. */
function measureRoute({ via }) {
  const points = via.map((place) => projectToMap(...HYDROGEN_PLACES[place], MAP_ORIGIN));
  return points.slice(1).reduce((sum, [x, y], index) => sum + Math.hypot(x - points[index][0], y - points[index][1]), 0);
}

for (const line of HYDROGEN_LINES) {
  const id = line.name;
  test(`a hydrogen line runs between known places on the map: ${id}`, () => {
    assert.ok(line.via.length >= 2);
    for (const place of line.via) assert.ok(HYDROGEN_PLACES[place] && checkOnMap(projectToMap(...HYDROGEN_PLACES[place], MAP_ORIGIN)), place);
  });
  test(`a hydrogen line has a status, a date and a source: ${id}`, () => {
    assert.ok(["operating", "building", "planned", "idea"].includes(line.status));
    assert.ok(line.date && SOURCES[line.source]);
  });
  // A place of the same name elsewhere would make the straight line longer than the pipe, or far too short.
  if (line.km !== null) {
    test(`a hydrogen line is drawn between the right places for its length: ${id}`, () => {
      const drawn = measureRoute(line);
      assert.ok(drawn <= 1.05 * line.km + 2 && drawn >= 0.5 * line.km - 2, `${Math.round(drawn)} km drawn, ${line.km} km long`);
    });
  }
}

test("a hydrogen line names its planning stage exactly when it is only an idea or under review", () => {
  assert.deepEqual(HYDROGEN_LINES.filter(({ status, stage }) => (status === "idea") !== Boolean(stage)), []);
});

test("the hydrogen line to Plattling is credited to the heat plan and not to the national plan", () => {
  const line = HYDROGEN_LINES.find(({ via }) => via.includes("Plattling"));
  assert.deepEqual([line.status, line.source, line.ids, line.km], ["idea", "plattlingHeatPlan", null, null]);
});

test("the operating hydrogen lines add up to the published length", () => {
  const total = HYDROGEN_LINES.filter(({ status }) => status === "operating").reduce((sum, { km }) => sum + (km ?? 0), 0);
  assert.ok(Math.abs(total - HYDROGEN.operatingKm) <= 1, `${total} km`);
});

test("every place of the hydrogen network is on a line", () => {
  const used = new Set(HYDROGEN_LINES.flatMap(({ via }) => via));
  assert.deepEqual(Object.keys(HYDROGEN_PLACES).filter((place) => !used.has(place)), []);
});

for (const plant of ELECTROLYSERS) {
  test(`an electrolyser has a place on the map, a size and a source: ${plant.name}`, () => {
    assert.ok(checkOnMap(projectToMap(...plant.at, MAP_ORIGIN)));
    assert.ok(plant.mw >= 20 && plant.date && SOURCES[plant.source]);
  });
}
