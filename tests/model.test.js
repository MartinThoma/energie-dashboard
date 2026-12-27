// The numbers of the page: that the figures typed into data.js are complete and add up to the totals
// their sources print, and that the text of index.html says what the data says.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import * as data from "../src/data.js";
import { CITIES_WITHOUT_HEAT_PLAN, HEAT_PLAN_LINKS } from "../src/heat-plan-links.js";
import { HEAT_DEMAND } from "../src/heat-demand.js";
import { HEAT_PLAN_SERIES } from "../src/heat-plan-series.js";
import { STATE_SHAPES } from "../src/map-data.js";
import * as model from "../src/model.js";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const sum = (values) => values.reduce((total, value) => total + value, 0);
const assertClose = (actual, expected, tolerance) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} is not within ${tolerance} of ${expected}`);

for (const year of data.FINAL_ENERGY_YEARS) {
  test(`final energy by sector and carrier adds up to the balance: ${year}`, () => {
    const rows = model.getFinalEnergy(year);
    assert.equal(rows.length, 4);
    for (const row of rows) assertClose(sum(Object.values(row.parts)), row.total, 0.1);
    const total = model.convertPjToTwh(data.FINAL_ENERGY_PJ.all.total[data.FINAL_ENERGY_YEARS.indexOf(year)]);
    assertClose(sum(rows.map((row) => row.total)), total, 0.1);
    assertClose(sum(Object.values(model.getFinalEnergyByCarrier(year))), total, 0.1);
  });
}

for (const [sector, { total, ...purposes }] of Object.entries(data.ENERGY_USE_2024_PJ)) {
  test(`energy use by purpose adds up to the final energy of the sector: ${sector}`, () => {
    assertClose(sum(Object.values(purposes)), total, 0.2);
    assertClose(total, data.FINAL_ENERGY_PJ[sector].total[data.FINAL_ENERGY_YEARS.indexOf(2024)], 0.1);
  });
}

[2024, 2025].forEach((year, index) => {
  test(`the emissions of the sectors add up to the total: ${year}`, () => {
    const total = data.EMISSIONS_KT[data.EMISSION_YEARS.indexOf(year)];
    assertClose(sum(Object.values(data.EMISSIONS_BY_SECTOR_KT).map((values) => values[index])), total, 0.5);
  });
});

test("the emissions chart has one place per year from 1990 to the target for 2030", () => {
  const items = model.getEmissions();
  assert.equal(data.EMISSIONS_KT.length, data.EMISSION_YEARS.length);
  assert.deepEqual(items.map((item) => Number(item.label)), Array.from({ length: 41 }, (_, i) => 1990 + i));
  assert.deepEqual(items.filter((item) => item.value === null).map((item) => item.label), ["2026", "2027", "2028", "2029"]);
  assert.equal(items.at(-1).isPlanned, true);
  assertClose(items.at(-1).value, 0.35 * items[0].value, 0.01);
});

for (const [index, { year, title, text, source }] of data.EMISSION_MILESTONES.entries()) {
  test(`a milestone stands at a year with emissions, after the one before it, and names its source: ${year} ${title}`, () => {
    assert.ok(data.EMISSION_YEARS.includes(year));
    assert.ok(index === 0 || year > data.EMISSION_MILESTONES[index - 1].year);
    assert.ok(data.SOURCES[source]);
    assert.doesNotMatch(text, /\.$/, "the list puts the link to the source before the full stop");
  });
}

test("the text about 2023 names the year with the largest drop of the emissions", () => {
  const drops = data.EMISSIONS_KT.slice(1).map((value, i) => data.EMISSIONS_KT[i] - value);
  assert.equal(data.EMISSION_YEARS[drops.indexOf(Math.max(...drops)) + 1], 2023);
});

test("the parts of the household power price add up to the price, the largest first", () => {
  const values = model.getPowerPrice().map((row) => row.value);
  assertClose(sum(values), data.POWER_PRICE_2026.total, 0.05);
  assert.deepEqual(values, values.toSorted((a, b) => b - a));
});

test("primary energy sources add up to the total", () => {
  const { total, ...sources } = data.PRIMARY_ENERGY_2024_PJ;
  assertClose(sum(Object.values(sources)), total, 0.2);
});

data.POWER_YEARS.forEach((year, index) => {
  test(`power sources add up to the gross generation: ${year}`, () => {
    const item = model.getPowerMix()[index];
    assert.equal(item.label, String(year));
    assertClose(sum(Object.values(item.parts)), data.POWER_GENERATION_TWH.total[index], 0.4);
  });
  test(`generation and exchange add up to the gross consumption: ${year}`, () => {
    const { total, exchange, grossConsumption } = data.POWER_GENERATION_TWH;
    assertClose(total[index] + exchange[index], grossConsumption[index], 0.2);
  });
});

test("the stacked view of the power generation starts with hydro power and gas", () => {
  const parts = Object.keys(model.getPowerMix()[0].parts);
  assert.deepEqual(parts, Object.keys(model.POWER_SOURCES));
  assert.deepEqual(parts.slice(0, 2), ["hydro", "gas"]);
});

test("the CO₂ view lists the power sources from nuclear at the top to coal at the bottom", () => {
  const fromTheTop = [...model.POWER_WITHOUT_CO2.toReversed(), ...model.POWER_WITH_CO2];
  assert.deepEqual(fromTheTop, ["nuclear", "solar", "wind", "hydro", "other", "biomass", "gas", "coal"]);
});

test("the CO₂ view puts every power source on exactly one side of the axis", () => {
  const sides = [...model.POWER_WITHOUT_CO2, ...model.POWER_WITH_CO2];
  assert.deepEqual([...sides].sort(), Object.keys(model.POWER_SOURCES).sort());
  assert.ok(model.POWER_WITHOUT_CO2.includes("nuclear"));
});

test("the voltage levels add up to the length of the power grid", () => {
  assertClose(sum(data.GRID_LEVELS.map((level) => level.length)), data.GRID_FACTS.totalLength, 0.15);
});

data.SCENARIO_COLUMNS.forEach((column, index) => {
  test(`power demand by sector adds up to the net demand: ${column}`, () => {
    const { net, gross, ...sectors } = data.DEMAND_TWH;
    assertClose(sum(Object.values(sectors).map((values) => values[index])), net[index], 0.3);
    assert.ok(gross[index] > net[index]);
  });
});

for (const [id, key, total, tolerance] of [
  ["photovoltaics", "solar", data.CAPACITY_TOTALS_MW.solar, 1],
  ["onshore-wind", "wind", data.CAPACITY_TOTALS_MW.wind, 1],
  ["coal-and-gas", "fossil", data.FOSSIL_TOTAL_GW, 0.1],
  ["hydro-power", "hydro", data.PLANT_TOTALS_MW.hydro - data.PLANTS_ABROAD_MW.hydro, 0.5],
  ["biomass", "biomass", data.PLANT_TOTALS_MW.biomass - data.PLANTS_ABROAD_MW.biomass, 0.5],
  ["pumped-storage", "pumpedStorage", data.PLANT_TOTALS_MW.pumpedStorage - data.PLANTS_ABROAD_MW.pumpedStorage, 0.5],
]) {
  test(`the states add up to the installed capacity of Germany: ${id}`, () => {
    assertClose(sum(data.STATES.map((state) => state[key])), total, tolerance);
  });
}

test("every state has a shape on the map", () => {
  assert.equal(data.STATES.length, 16);
  assert.deepEqual(data.STATES.map((state) => state.name).sort(), Object.keys(STATE_SHAPES).sort());
});

for (const scenario of ["A", "B", "C"]) {
  test(`one scenario shows today, 2037 and 2045: ${scenario}`, () => {
    assert.deepEqual(model.getDemand(scenario).map((row) => row.label), ["2024", `${scenario} 2037`, `${scenario} 2045`]);
  });
}

for (const { id, values } of data.BUILDING_BLOCKS) {
  test(`a building block has today's value and every scenario: ${id}`, () => {
    assert.equal(values.length, data.SCENARIO_COLUMNS.length);
    assert.ok(values.every((value) => value > 0));
    assert.equal(model.getRobustMinimum(id), Math.min(...values.slice(4)));
  });
}

for (const entry of model.getExpansion()) {
  test(`the needed expansion reaches the 2030 target in the remaining months: ${entry.id}`, () => {
    assert.equal(data.EXPANSION.find(({ id }) => id === entry.id).additionsMw.length, 12);
    assertClose(entry.current + (entry.needed / 12) * data.MONTHS_TO_2030, entry.targets[0][1], 0.001);
  });
}

for (const [id, source] of Object.entries(data.SOURCES)) {
  test(`a source names publisher, title, date and address: ${id}`, () => {
    assert.ok(source.publisher && source.title && source.asOf);
    assert.equal(new URL(source.url).protocol, "https:");
  });
}

test("source links in the text point to known sources", () => {
  const keys = [...html.matchAll(/data-source="([^"]+)"/g)].map((match) => match[1]);
  assert.ok(keys.length > 5);
  assert.deepEqual(keys.filter((key) => !data.SOURCES[key]), []);
});

test("the distribution plans add up to the published totals for 2033 and 2045", () => {
  const until2033 = data.DISTRIBUTION_PLANS.reduce((sum, level) => sum + level.bn[0], 0);
  assert.ok(Math.abs(until2033 - data.DISTRIBUTION_INVESTMENT_BN[2033]) < 1.5, `${until2033}`);
  assert.ok(Math.abs(model.sumDistribution("bn") - data.DISTRIBUTION_INVESTMENT_BN[2045]) < 1.5);
  assert.ok(Math.abs(model.sumDistribution("km", ["high"]) - 38.6) < 0.2, "text: 38,6 Tsd. km high voltage");
});

for (const [technology, key, tolerance] of [
  ["wind", "added", 0.2],
  ["wind", "approved", 0.2],
  ["wind", "plan2037", 0.3],
  ["solar", "added", 0.5],
  ["solar", "plan2037", 0.3],
]) {
  test(`the expansion of the states adds up to the published total: ${technology}-${key}`, () => {
    assert.deepEqual(Object.keys(data.STATE_EXPANSION).sort(), data.STATES.map((state) => state.name).sort());
    assertClose(sum(Object.values(data.STATE_EXPANSION).map((entry) => entry[technology][key])), data.STATE_EXPANSION_TOTALS[technology][key], tolerance);
  });
}

test("the wind turbines of the states add up to the published number", () => {
  assert.deepEqual(Object.keys(data.STATE_TURBINES).sort(), data.STATES.map((state) => state.name).sort());
  assert.equal(sum(Object.values(data.STATE_TURBINES)), data.TURBINES_TOTAL);
});

test("the planned wind turbines cover every state and leave the gap to the national total that the source has", () => {
  const rows = model.getWindPipeline();
  assert.deepEqual(rows.map((row) => row.name).sort(), data.STATES.map((state) => state.name).sort());
  assert.deepEqual(rows.slice(0, 2).map((row) => [row.name, row.turbines]), [["Niedersachsen", 3094], ["Nordrhein-Westfalen", 3023]]);
  assert.equal(data.WIND_PIPELINE_TOTALS.turbines - sum(rows.map((row) => row.turbines)), 196);
  assertClose(sum(rows.map((row) => row.inProcedure.gw)), 49.83, 0.01);
  assertClose(sum(rows.map((row) => row.approved.gw)), 56.0, 0.1);
});

for (const [scenario, added, total] of [["A", 10833, 21893], ["C", 15792, 26851]]) {
  test(`the capacity of a scenario converts into a number of wind turbines: ${scenario}`, () => {
    const demand = model.getTurbineDemand(scenario);
    assertClose(demand.added, added, 1);
    assertClose(demand.total, total, 1);
  });
}

test("the pace of a state is set against what it needs, the largest gap first", () => {
  const rows = model.getStatePace("wind");
  assert.equal(rows[0].name, "Brandenburg");
  assertClose(rows[0].pace, (0.1329 * 12) / 11, 0.001);
  assertClose(rows[0].needed, ((20.3 - 9.6756) * 12) / 133, 0.001);
  assert.equal(rows.find((row) => row.name === "Nordrhein-Westfalen").gap, 0);
  assert.equal(rows.find((row) => row.name === "Berlin").needed, 0);
});

test("the city search knows every large city and every town in Bavaria once", () => {
  const { large, largeFinished } = data.HEAT_PLAN_STATUS;
  const { towns, large: largeInBavaria, public: publicPlans } = data.BAVARIA_HEAT_PLANS;
  const all = large + towns - largeInBavaria;
  assert.equal(HEAT_PLAN_LINKS.length, largeFinished + publicPlans - largeInBavaria);
  assert.equal(HEAT_PLAN_LINKS.length + CITIES_WITHOUT_HEAT_PLAN.length, all);
  assert.equal(new Set([...HEAT_PLAN_LINKS, ...CITIES_WITHOUT_HEAT_PLAN].map(({ name }) => name)).size, all);
  assert.ok(CITIES_WITHOUT_HEAT_PLAN.every(({ status }) => status));
});

test("every link of the city search leads to the data room or, for a small town, to an encrypted page", () => {
  for (const [i, { name, year, url }] of HEAT_PLAN_LINKS.entries()) {
    if (year) assert.ok(year >= 2021 && year <= 2026, name);
    if (i >= data.HEAT_PLAN_STATUS.largeFinished) assert.match(url, /^https:\/\/[^\s"<>]+$/, name);
    else assert.match(url, /^https:\/\/datenraum-waermeplanung\.de\/public\/v1\/waermeplan\/\d{12}\/[0-9a-f-]{36}$/, name);
  }
});

for (const [id, query, expected] of [
  ["exact-name", "Köln", ["Köln"]],
  ["beginning-in-lower-case", "wupp", ["Wuppertal"]],
  ["umlaut-written-out", "Muenster", ["Münster"]],
  ["umlaut-left-out", "munster", ["Münster"]],
  ["decomposed-umlaut", "Mu\u0308nster", ["Münster"]],
  ["words-with-a-gap", "frankfurt main", ["Frankfurt am Main"]],
  ["hyphen-instead-of-space", "Bergisch-Glad", ["Bergisch Gladbach"]],
  ["city-without-plan", "dortmund", ["Dortmund"]],
  ["town-in-niederbayern", "vilshofen", ["Vilshofen an der Donau"]],
  ["town-with-umlaut-written-out", "geiselhoering", ["Geiselhöring"]],
  ["town-without-plan", "straubing", ["Straubing"]],
  ["town-in-oberfranken", "kupferberg", ["Kupferberg"]],
  ["town-with-abbreviated-name", "weiden", ["Weiden in der Oberpfalz"]],
  ["unknown-place", "Buxtehude", []],
  ["middle-of-the-name", "laaber", ["Rottenburg an der Laaber"]],
  ["munich-before-its-neighbours", "munchen", ["München", "Garching bei München", "Schwabmünchen", "Grafing bei München", "Waldmünchen"]],
  ["plan-without-chart", "passa", ["Passau"]],
]) {
  test(`the city search finds the heat plan of a city by its name: ${id}`, () => assert.deepEqual(model.findHeatPlans(query).map((city) => city.name), expected));
}

test("the city search lists names that begin with the query first", () => {
  const names = model.findHeatPlans("ha").map((city) => city.name);
  assert.ok(names.indexOf("Halle (Saale)") < names.indexOf("Ludwigshafen am Rhein"), names.join());
});

for (const [id, query] of [["empty-query", ""], ["only-spaces", "  "]]) {
  test(`the city search lists all cities by name before anything is typed: ${id}`, () => {
    const names = model.findHeatPlans(query).map((city) => city.name);
    assert.equal(names.length, HEAT_PLAN_LINKS.length + CITIES_WITHOUT_HEAT_PLAN.length);
    assert.equal(names[0], "Aachen");
    assert.ok(names.indexOf("Öhringen") === -1 && names.indexOf("Osnabrück") < names.indexOf("Paderborn"));
  });
}

test("every city of the search has a chart, a reason why not, or the status of its plan", () => {
  const detailed = data.HEAT_PLANS.map((plan) => plan.name);
  for (const city of model.findHeatPlans("")) {
    const hasChart = detailed.includes(city.name) || Boolean(model.getCityHeatPlan(city.name));
    const explanation = city.status ?? model.MISSING_CHART_REASONS[city.noChart];
    assert.equal(hasChart, !explanation, city.name);
    assert.equal(model.getCity(city.name), city);
  }
});

test("every city of the search has a link of its own that leads back to it", () => {
  const names = model.findHeatPlans("").map((city) => city.name);
  const slugs = names.map(model.createCitySlug);
  assert.deepEqual(slugs.filter((slug, index) => slugs.indexOf(slug) !== index), []);
  assert.ok(slugs.every((slug) => /^[a-z0-9-]+$/.test(slug) && slug !== "alle"));
  assert.deepEqual(slugs.map((slug) => model.getCityBySlug(slug).name), names);
});

test("the heat demand covers every city with a plan and names the page and quantity of each figure", () => {
  assert.deepEqual(HEAT_DEMAND.map((city) => city.name), HEAT_PLAN_LINKS.map((city) => city.name));
  for (const { name, total, kind, page, people, missing } of HEAT_DEMAND) {
    assert.ok(people > 500, name);
    assert.ok(total ? page && model.DEMAND_KINDS[kind] : model.MISSING_DEMAND_REASONS[missing], name);
  }
});

test("the sectors of the heat demand add up to the demand of the city", () => {
  for (const { name, total, parts } of HEAT_DEMAND) {
    if (!parts) continue;
    assert.ok(Object.keys(parts).every((key) => key in model.HEAT_USERS && key !== "undivided"), name);
    // Every part is rounded to three figures.
    assert.ok(Math.abs(sum(Object.values(parts)) / total - 1) < 0.01, `${name}: ${sum(Object.values(parts))} of ${total}`);
  }
});

test("the sectors of a city include the waste its industrial park burns", () => {
  // The plan of Gersthofen also names shares without this waste; they do not belong to the total of 610 GWh.
  const { parts } = model.getHeatDemand("Gersthofen");
  assertClose(parts.households, 118, 1);
  assertClose(parts.businesses, 460, 1);
});

test("a plan for several towns gives no energy per person of one of them", () => {
  const joint = HEAT_PLAN_LINKS.filter((city) => city.kind?.startsWith("Gemeinsamer Plan mehrerer Kommunen"));
  assert.ok(joint.length > 3);
  for (const { name } of joint) {
    assert.equal(model.getHeatDemand(name).total, undefined, name);
    assert.match(model.getDemandNote({ name }), /mehrere Kommunen/);
  }
});

test("the comparison shows the five largest cities and offers two more as a start", () => {
  const people = HEAT_DEMAND.map((city) => city.people);
  assert.deepEqual(people, people.toSorted((a, b) => b - a));
  assert.deepEqual(model.LARGEST_CITIES, ["Berlin", "Hamburg", "München", "Köln", "Frankfurt am Main"]);
});

for (const [id, names, choice] of [
  ["largest-five", ["Berlin", "Hamburg", "München", "Köln", "Frankfurt am Main"], ""],
  ["cities-added", ["Berlin", "Hamburg", "München", "Köln", "Frankfurt am Main", "Passau", "Bremen"], "+passau+bremen"],
  ["cities-removed", ["Berlin", "München", "Köln"], "~hamburg~frankfurt-am-main"],
  ["added-and-removed", ["Hamburg", "München", "Köln", "Frankfurt am Main", "Bremen"], "+bremen~berlin"],
  ["no-city", [], "~berlin~hamburg~muenchen~koeln~frankfurt-am-main"],
]) {
  test(`a link brings back the compared cities: ${id}`, () => {
    assert.equal(model.createCityChoice(names), choice);
    assert.deepEqual(model.readCityChoice(choice), names);
  });
}

for (const [id, names, choice] of [
  ["largest-five", ["Berlin", "Hamburg", "München", "Köln", "Frankfurt am Main"], "alle"],
  ["one-city", ["Köln"], "koeln"],
  ["few-cities", ["Köln", "Passau"], "koeln+passau"],
  ["changed-largest", ["Hamburg", "München", "Köln", "Frankfurt am Main", "Passau"], "alle+passau~berlin"],
  ["no-city", [], "alle~berlin~hamburg~muenchen~koeln~frankfurt-am-main"],
]) {
  test(`a link brings back the compared heat plans: ${id}`, () => {
    assert.equal(model.createMixChoice(names), choice);
    assert.deepEqual(model.readMixChoice(choice), names);
  });
}

test("a link to the heat plan of an unknown city shows nothing instead of a wrong city", () => {
  assert.equal(model.readMixChoice("atlantis"), undefined);
});

test("every heat plan in the comparison says what its shares refer to", () => {
  for (const name of [...data.HEAT_PLANS.map((plan) => plan.name), ...HEAT_PLAN_SERIES.map((plan) => plan.name)]) {
    assert.ok(model.HEAT_BASIS_NAMES[model.getHeatMix(name).basis], name);
  }
});

test("a link with unknown or repeated cities still shows the known ones", () => {
  assert.deepEqual(model.readCityChoice("+atlantis+bremen+bremen+koeln~atlantis~~berlin+"), ["Hamburg", "München", "Köln", "Frankfurt am Main", "Bremen"]);
});

test("a large city that comes back takes its old place in the comparison", () => {
  assert.deepEqual(model.orderCities(["Köln", "Bremen", "Berlin"]), ["Berlin", "Köln", "Bremen"]);
});

for (const [id, name, isPerPerson, total, keys] of [
  ["with-sectors-in-gwh", "Köln", false, 9200, ["households", "services", "industry", "publicBuildings", "other"]],
  ["with-sectors-per-person", "Köln", true, 8.98, ["households", "services", "industry", "publicBuildings", "other"]],
  ["without-sectors", "Hamburg", false, 16800, ["undivided"]],
  ["without-a-figure", "Passau", true, 0, []],
  ["without-a-plan", "Dortmund", true, 0, []],
]) {
  test(`the heat demand of a city can be compared: ${id}`, () => {
    const [row] = model.compareHeatDemand([name], isPerPerson);
    assertClose(row.total, total, 0.01);
    assert.deepEqual(Object.keys(row.parts), keys);
  });
}

test("every trait of the scenarios has a level on the scale for all three", () => {
  for (const { name, scenarios } of model.getScenarioProfile()) {
    assert.deepEqual(scenarios.map((scenario) => scenario.id), ["A", "B", "C"], name);
    assert.ok(scenarios.every(({ level }) => Number.isInteger(level) && level >= 1 && level <= data.SCENARIO_LEVELS), name);
  }
});

for (const plan of data.HEAT_PLANS) {
  test(`the carriers of a heat plan add up to its total in every year: ${plan.id}`, () => {
    plan.years.forEach((year, i) => {
      const carriers = sum(Object.values(plan.carriers).map((values) => values[i]));
      assertClose(carriers, plan.unit === "percent" ? 100 : plan.total[i], plan.unit === "GWh" ? 15 : 0.15);
    });
  });

  test(`every carrier of a heat plan belongs to a group of the chart: ${plan.id}`, () => {
    for (const row of model.getHeatPlan(plan.id).rows) {
      assert.deepEqual(Object.keys(row.parts), Object.keys(model.HEAT_GROUPS));
      assertClose(sum(Object.values(row.parts)), 100, 0.001);
    }
  });
}

test("every city of the chart has shares, a basis and a link to its plan", () => {
  assert.ok(HEAT_PLAN_SERIES.length > 150);
  for (const { name, basis, years, total, fossil, heatPumps, heatNetworks } of HEAT_PLAN_SERIES) {
    assert.ok(model.HEAT_BASES[basis], name);
    for (const values of [total, fossil, heatPumps, heatNetworks]) assert.equal(values.length, years.length, name);
    const plan = model.getCityHeatPlan(name);
    assert.match(plan.link.url, /^https:/, name);
    for (const { label, parts, energy } of plan.rows) {
      assertClose(sum(Object.values(parts)), 100, 0.001);
      assert.ok(Object.values(parts).every((value) => value >= 0) && energy > 0, `${name} ${label}`);
    }
  }
});

for (const [id, name, year, expected] of [
  ["energy-by-carrier", "Kitzingen", "2030", { fossilHeating: 67, heatPumps: 20, heatNetworks: 10, otherHeating: 3 }],
  ["small-town", "Teuschnitz", "2045", { fossilHeating: 0, heatPumps: 26, heatNetworks: 0, otherHeating: 74 }],
  ["estimate-from-a-diagram", "Plattling", "2035", { fossilHeating: 8, heatPumps: 1, heatNetworks: 5, otherHeating: 86 }],
]) {
  test(`a city plan splits the energy for heat into the groups of the chart: ${id}`, () => {
    assert.deepEqual(model.getCityHeatPlan(name).rows.find((row) => row.label === year).parts, expected);
  });
}

for (const [id, name, expected] of [["read-off-a-diagram", "Plattling", "aus Abbildung 50 des Plans abgelesen"], ["values-in-the-plan", "Kitzingen", undefined]]) {
  test(`a city plan says whether its shares are an estimate: ${id}`, () => assert.equal(model.getCityHeatPlan(name).estimate, expected));
}

for (const [id, name] of [["incomplete-series", "Hof"], ["no-series", "Passau"], ["overlapping-shares", "Regensburg"], ["city-without-plan", "Dortmund"]]) {
  test(`a city without usable shares has no chart: ${id}`, () => assert.equal(model.getCityHeatPlan(name), undefined));
}

// What the plans say in their own words about the values in their charts and tables.
for (const [id, group, expected] of [
  ["berlin", "heatNetworks", 54],
  ["hamburg", "heatNetworks", 56],
  ["munich", "heatNetworks", 62],
  ["munich", "heatPumps", 33],
]) {
  test(`the target of a heat plan equals the share its text states: ${id}-${group}`, () => assertClose(model.getHeatPlan(id).rows.at(-1).parts[group], expected, 0.6));
}

for (const [key, tolerance] of [["now", 0.001], ["plan2037", 0.15]]) {
  test(`the large batteries of the states add up to the total: ${key}`, () => {
    const rows = model.getStateBatteries();
    assert.equal(rows.length, 16);
    assertClose(sum(rows.map((row) => row[key])), data.BATTERY_TOTALS[key], tolerance);
  });
}

test("the batteries of LEAG add up to the capacity in the text and store at most four hours", () => {
  const { gw, gwh, startedGwh } = model.getLeagTotals();
  assertClose(gwh, 10.137, 0.001);
  assertClose(gw, 2.6, 0.001);
  assertClose(startedGwh, 6.137, 0.001);
  assert.deepEqual(data.LEAG_BATTERIES.filter((row) => row.gwh > 4 * row.gw + 0.001), []);
});

test("the capacity of the large batteries stores between one and four hours of their power", () => {
  // The two sources have different dates, so this only catches a wrong unit.
  const hours = data.BATTERY_CAPACITY.now / data.BATTERY_TOTALS.now;
  assert.ok(hours > 1 && hours < 4, `${hours} h`);
});

const facts = model.getFacts();
for (const [, key, text] of html.matchAll(/<data data-fact="([^"]+)">([^<]*)<\/data>/g)) {
  test(`a number in the text equals the data: ${key}`, () => assert.equal(text, facts[key]));
}

for (const [id, value, digits, expected] of [
  ["thousands-separator", 12345.6, 0, "12.346"],
  ["four-digits", 2261.3, 0, "2.261"],
  ["decimal-comma", 58.6, 1, "58,6"],
]) {
  test(`numbers are written the German way: ${id}`, () => assert.equal(model.formatNumber(value, digits), expected));
}

for (const [id, km] of [
  ["electric", 556],
  ["petrol", 176],
  ["diesel", 184],
]) {
  test(`the range on 100 kWh follows from consumption and heating value: ${id}`, () => {
    const car = model.getCarRanges()[["electric", "petrol", "diesel"].indexOf(id)];
    assert.equal(Math.round(car.km), km);
  });
}

test("a litre of petrol and diesel holds the energy the statistics give", () => {
  const [, petrol, diesel] = data.CARS;
  assertClose(petrol.kwhPerLitre, 8.75, 0.05);
  assertClose(diesel.kwhPerLitre, 9.86, 0.05);
});

test("heaters turn 100 kWh into heat by their performance factor", () => {
  assert.deepEqual(model.getHeat().map((heater) => heater.heat), [400, 300, 100, 90, 85]);
});

test("lamps of 800 lumen shine longer the fewer watts they need", () => {
  const days = model.getLightDays().map((lamp) => Math.round(lamp.days));
  assert.deepEqual(days, [595, 321, 97, 69]);
});
