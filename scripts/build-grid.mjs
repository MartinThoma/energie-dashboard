#!/usr/bin/env node
// Writes the two data files of the grid map from open data sets, cut to Germany and simplified:
//
// - src/grid-power.js: lines of 220 kV and more and direct-current links, from "Prebuilt Electricity
//   Network for PyPSA-Eur based on OpenStreetMap Data" (https://zenodo.org/records/18619025).
//   © OpenStreetMap contributors, ODbL 1.0: the generated file is a derived database under the
//   ODbL as well (https://opendatacommons.org/licenses/odbl/1-0/).
// - src/grid-gas.js: gas transmission pipelines and storage sites, from SciGRID_gas IGGIELGNC-1
//   (https://zenodo.org/records/5509988), © DLR, CC BY 4.0, changed: cut and simplified.
//
// Run it only when a new version of a data set comes out; the results are committed.
//
// Usage: node scripts/build-grid.mjs <lines.csv> <links.csv> <PipeSegments.geojson> <Storages.geojson>

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { projectToMap } from "../src/geo.js";
import { MAP_ORIGIN, STATE_SHAPES } from "../src/map-data.js";

const SRC = join(dirname(fileURLToPath(import.meta.url)), "..", "src");
const TOLERANCE_KM = 0.8; // Douglas-Peucker; one unit of the map is one kilometre
const [linesFile, linksFile, pipesFile, storagesFile] = process.argv.slice(2);
if (!storagesFile) throw new Error("Usage: node scripts/build-grid.mjs <lines.csv> <links.csv> <PipeSegments.geojson> <Storages.geojson>");

// ---------- Germany as polygons in map coordinates ----------

const rings = Object.values(STATE_SHAPES).flatMap(({ path }) =>
  path
    .split("Z")
    .filter(Boolean)
    .map((ring) => ring.slice(1).split("L").map((point) => point.split(" ").map(Number))),
);

function checkInside([x, y], ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
// A bounding box per ring makes the test fast enough for a few hundred thousand points.
const boxes = rings.map((ring) => {
  const xs = ring.map((p) => p[0]);
  const ys = ring.map((p) => p[1]);
  return { ring, minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
});
const checkInGermany = ([x, y]) =>
  boxes.some((box) => x >= box.minX && x <= box.maxX && y >= box.minY && y <= box.maxY && checkInside([x, y], box.ring));

// The projection has to put places into the right state, or every line would be off.
for (const [place, lon, lat, state] of [
  ["Berlin", 13.405, 52.52, "Berlin"],
  ["München", 11.576, 48.137, "Bayern"],
  ["Hamburg", 9.993, 53.551, "Hamburg"],
  ["Köln", 6.958, 50.941, "Nordrhein-Westfalen"],
  ["Rostock", 12.1, 54.092, "Mecklenburg-Vorpommern"],
]) {
  const point = projectToMap(lon, lat, MAP_ORIGIN);
  const stateRings = STATE_SHAPES[state].path.split("Z").filter(Boolean).map((ring) => ring.slice(1).split("L").map((p) => p.split(" ").map(Number)));
  if (!stateRings.some((ring) => checkInside(point, ring))) throw new Error(`${place} is not in ${state}: the projection is wrong`);
}

// ---------- Lines: cut to Germany, simplify, measure ----------

/** The point where the segment from `inside` to `outside` leaves Germany, found by bisection. */
function findBorder(inside, outside) {
  let [a, b] = [inside, outside];
  for (let i = 0; i < 20; i++) {
    const middle = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    if (checkInGermany(middle)) a = middle;
    else b = middle;
  }
  return a;
}

/** The parts of a polyline that lie in Germany. */
function cutToGermany(points) {
  const parts = [];
  let part = [];
  points.forEach((point, i) => {
    const inside = checkInGermany(point);
    const previous = points[i - 1];
    if (inside) {
      if (!part.length && previous) part.push(findBorder(point, previous));
      part.push(point);
    } else if (part.length) {
      part.push(findBorder(previous, point));
      parts.push(part);
      part = [];
    }
  });
  if (part.length > 1) parts.push(part);
  return parts.filter((p) => p.length > 1);
}

const measureLength = (points) => points.slice(1).reduce((sum, p, i) => sum + Math.hypot(p[0] - points[i][0], p[1] - points[i][1]), 0);

function simplifyLine(points) {
  if (points.length < 3) return points;
  const [a, b] = [points[0], points.at(-1)];
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  let farthest = 0;
  let index = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const distance = Math.abs((b[0] - a[0]) * (a[1] - points[i][1]) - (a[0] - points[i][0]) * (b[1] - a[1])) / length;
    if (distance > farthest) [farthest, index] = [distance, i];
  }
  if (farthest <= TOLERANCE_KM) return [a, b];
  return [...simplifyLine(points.slice(0, index + 1)).slice(0, -1), ...simplifyLine(points.slice(index))];
}

/** Collects lines into one SVG path per class, and their length in Germany. */
function createLayer() {
  const layer = { path: "", km: 0 };
  layer.add = (lonLat) => {
    for (const part of cutToGermany(lonLat.map(([lon, lat]) => projectToMap(lon, lat, MAP_ORIGIN)))) {
      layer.km += measureLength(part);
      const points = simplifyLine(part).map((p) => p.map((v) => Math.round(v)));
      const unique = points.filter((p, i) => i === 0 || p[0] !== points[i - 1][0] || p[1] !== points[i - 1][1]);
      if (unique.length > 1) layer.path += `M${unique.map((p) => p.join(" ")).join("L")}`;
    }
  };
  return layer;
}

const finishLayer = ({ path, km }) => ({ path, km: Math.round(km / 100) * 100 });

// ---------- Power ----------

/** Rows of the PyPSA-Eur CSV files: the geometry is the last field, in single quotes. */
function readLines(file) {
  const [header, ...rows] = readFileSync(file, "utf8").trim().split("\n");
  const columns = header.split(",");
  return rows.map((row) => {
    const start = row.indexOf("'LINESTRING");
    const fields = Object.fromEntries(row.slice(0, start).split(",").map((value, i) => [columns[i], value]));
    const coordinates = row.slice(row.indexOf("(", start) + 1, row.lastIndexOf(")"));
    fields.points = coordinates.split(",").map((pair) => pair.trim().split(" ").map(Number));
    return fields;
  });
}

const power = { kv380: createLayer(), kv220: createLayer(), dc: createLayer() };
for (const line of readLines(linesFile)) {
  const voltage = Number(line.voltage);
  if (voltage >= 380) power.kv380.add(line.points);
  else if (voltage >= 220) power.kv220.add(line.points);
}
for (const link of readLines(linksFile)) power.dc.add(link.points);

// ---------- Gas ----------

const gas = { large: createLayer(), small: createLayer() };
for (const { geometry, properties } of JSON.parse(readFileSync(pipesFile, "utf8")).features) {
  (properties.param.diameter_mm >= 1000 ? gas.large : gas.small).add(geometry.coordinates);
}
/** A storage parameter only where the data set has the reported value ("raw"), not an estimate. */
const getReportedValue = ({ param, method }, key) => (method[key] === "raw" && param[key] !== null ? Math.round(param[key]) : null);
const storages = JSON.parse(readFileSync(storagesFile, "utf8"))
  .features.map(({ geometry, properties }) => ({ properties, center: projectToMap(...geometry.coordinates, MAP_ORIGIN) }))
  .filter(({ center }) => checkInGermany(center))
  .map(({ properties, center }) => ({
    name: properties.name,
    center: center.map((v) => Math.round(v)),
    workingGas: getReportedValue(properties, "max_workingGas_M_m3"),
    withdrawal: getReportedValue(properties, "max_cap_store2pipe_M_m3_per_d"),
    startYear: getReportedValue(properties, "start_year"),
  }))
  .sort((a, b) => a.name.localeCompare(b.name, "de"));

// ---------- Files ----------

const toLayers = (layers) => Object.fromEntries(Object.entries(layers).map(([key, layer]) => [key, finishLayer(layer)]));
writeFileSync(
  join(SRC, "grid-power.js"),
  "// Generated by scripts/build-grid.mjs; do not edit by hand. One unit is one kilometre.\n" +
    "// Source: Prebuilt Electricity Network for PyPSA-Eur based on OpenStreetMap Data, version 0.7\n" +
    "// (https://zenodo.org/records/18619025). © OpenStreetMap contributors. This file is a derived\n" +
    "// database under the Open Database License 1.0: https://opendatacommons.org/licenses/odbl/1-0/\n" +
    "// km: route length in Germany before simplification, rounded to 100 km.\n" +
    `export const POWER_LINES = ${JSON.stringify(toLayers(power))};\n`,
);
writeFileSync(
  join(SRC, "grid-gas.js"),
  "// Generated by scripts/build-grid.mjs; do not edit by hand. One unit is one kilometre.\n" +
    "// Source: SciGRID_gas IGGIELGNC-1, version 0.2 (https://zenodo.org/records/5509988), © DLR,\n" +
    "// CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/); changed: cut to Germany, simplified.\n" +
    "// Pipelines are straight between the nodes of the data set; large: diameter of 1,000 mm or more.\n" +
    "// Storages: workingGas in million m³, withdrawal in million m³ per day, startYear; null where the\n" +
    "// data set estimates the value instead of reporting it.\n" +
    `export const GAS_PIPELINES = ${JSON.stringify(toLayers(gas))};\n` +
    `export const GAS_STORAGES = ${JSON.stringify(storages)};\n`,
);
const describe = (layers) => Object.entries(toLayers(layers)).map(([key, { km, path }]) => `${key} ${km} km, ${Math.round(path.length / 1024)} KB`).join("; ");
console.log(`power: ${describe(power)}\ngas: ${describe(gas)}; ${storages.length} storages`);
