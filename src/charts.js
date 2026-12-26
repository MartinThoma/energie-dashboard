// The chart kit: stacked bars, areas, columns, ranges, targets and a bubble map, built from HTML
// elements (SVG only for the maps and the shapes of the areas) so that text never scales with the drawing and lines wrap on phones.
// Sizes and positions are set through element.style, because the Content-Security-Policy forbids
// style attributes in markup. Colours come from classes "c-<series>" in styles.css.
//
// Each chart is one tab stop: the arrow keys move between its marks, and focus shows the same
// tooltip as the pointer. The tooltip only repeats what the table or the list under each figure also has.

const SVG = "http://www.w3.org/2000/svg";

export function createElement(tag, { className, text, ...attributes } = {}, ...children) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  for (const [name, value] of Object.entries(attributes)) {
    if (value !== undefined && value !== false) element.setAttribute(name, value === true ? "" : value);
  }
  element.append(...children.filter((child) => child !== null && child !== undefined));
  return element;
}

function createSvgElement(tag, attributes = {}) {
  const element = document.createElementNS(SVG, tag);
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  return element;
}

// ---------- Tooltip ----------

let tooltip = null;
let tooltipMark = null;

function getTooltip() {
  if (!tooltip) {
    tooltip = createElement("div", { className: "tooltip", "aria-hidden": "true" });
    document.body.append(tooltip);
    addEventListener("scroll", followScroll, { passive: true });
    addEventListener("keydown", (event) => event.key === "Escape" && hideTooltip());
  }
  return tooltip;
}

export function hideTooltip() {
  tooltip?.classList.remove("visible");
}

/**
 * Moving the focus to a mark outside the window scrolls the page, and the tooltip has to survive
 * that: it follows a focused mark, and closes when the page scrolls away under the pointer.
 */
function followScroll() {
  if (!tooltip?.classList.contains("visible")) return;
  if (tooltipMark === document.activeElement) placeTooltip();
  else hideTooltip();
}

function placeTooltip() {
  const anchor = tooltipMark.getBoundingClientRect();
  const { width, height } = tooltip.getBoundingClientRect();
  const left = Math.min(Math.max(8, anchor.left + anchor.width / 2 - width / 2), document.documentElement.clientWidth - width - 8);
  const above = anchor.top - height - 8;
  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${above > 8 ? above : Math.min(anchor.bottom + 8, innerHeight - height - 8)}px`;
}

/** `rows` are { value, label, series }; the value leads, the name follows. `note` is a last line of text. */
function showTooltip(mark, { title, rows, note }) {
  const box = getTooltip();
  box.replaceChildren(
    createElement("strong", { text: title }),
    ...rows.map((row) =>
      createElement(
        "span",
        { className: "tooltip-row" },
        createElement("i", { className: row.series ? `key c-${row.series}` : "key" }),
        createElement("b", { text: row.value }),
        createElement("span", { text: row.label }),
      ),
    ),
    ...(note ? [createElement("span", { text: note })] : []),
  );
  box.classList.add("visible");
  tooltipMark = mark;
  placeTooltip();
}

/** Makes `marks` ([element, content]) one tab stop with arrow keys, and gives each a tooltip. */
function connectMarks(container, marks) {
  container.setAttribute("role", "group");
  marks.forEach(([element, content], index) => {
    element.classList.add("mark");
    element.tabIndex = index === 0 ? 0 : -1;
    element.setAttribute("role", "img");
    element.setAttribute("aria-label", `${content.title}: ${content.rows.map((row) => `${row.label} ${row.value}`).join(", ")}${content.note ? `. ${content.note}` : ""}`);
    element.addEventListener("pointerenter", () => showTooltip(element, content));
    element.addEventListener("pointerleave", hideTooltip);
    element.addEventListener("focus", () => showTooltip(element, content));
    element.addEventListener("blur", hideTooltip);
    element.addEventListener("click", () => showTooltip(element, content));
    element.addEventListener("keydown", (event) => {
      const target = { ArrowRight: index + 1, ArrowDown: index + 1, ArrowLeft: index - 1, ArrowUp: index - 1, Home: 0, End: marks.length - 1 }[event.key];
      const next = marks[target]?.[0];
      if (!next || next === element) return;
      event.preventDefault();
      element.tabIndex = -1;
      next.tabIndex = 0;
      next.focus();
    });
  });
}

// ---------- Parts every figure shares ----------

export function createLegend(series, used = Object.keys(series)) {
  return createElement(
    "ul",
    { className: "legend" },
    ...used.map((key) => createElement("li", {}, createElement("i", { className: `swatch c-${key}` }), series[key])),
  );
}

export function createTable({ caption, head, rows }) {
  const headRow = createElement("tr", {}, ...head.map((text) => createElement("th", { scope: "col", text })));
  const body = rows.map(([first, ...cells]) =>
    createElement("tr", {}, createElement("th", { scope: "row", text: first }), ...cells.map((text) => createElement("td", { text }))),
  );
  const table = createElement(
    "table",
    {},
    createElement("caption", { text: caption }),
    createElement("thead", {}, headRow),
    createElement("tbody", {}, ...body),
  );
  return createElement(
    "details",
    { className: "table-view" },
    createElement("summary", { text: "Als Tabelle" }),
    createElement("div", { className: "table-scroll", role: "region", tabindex: "0", "aria-label": caption }, table),
  );
}

/** Hides each text inside a segment wherever the segment is too narrow for it. */
const fitObserver =
  typeof ResizeObserver === "undefined"
    ? null
    : new ResizeObserver((entries) => {
        for (const { target } of entries) {
          for (const label of target.children) label.classList.toggle("hidden", label.scrollWidth + 5 > target.clientWidth);
        }
      });

/** A part of a bar with its value inside, below its `name` if there is one. */
function createSegment(key, share, text, name) {
  const segment = createElement(
    "span",
    { className: `segment c-${key}` },
    name ? createElement("span", { className: "segment-name", text: name }) : null,
    createElement("span", { className: "segment-label", text }),
  );
  segment.style.flexGrow = String(share);
  fitObserver?.observe(segment);
  return segment;
}

const describeParts = (parts, series, formatValue) =>
  Object.entries(parts)
    .filter(([, value]) => value > 0)
    .map(([key, value]) => ({ series: key, label: series[key], value: formatValue(value) }));

// ---------- Charts ----------

/**
 * One row of a bar chart: the name, the bar and the value at the end of the bar (on phones: name and
 * value above the bar). `share` is the length of the bar as a part of the longest one, 0 to 1.
 */
function createBarRow({ name, value, bar, share, detail }) {
  const row = createElement(
    "div",
    { className: "bar-row" },
    createElement("div", { className: "bar-name" }, name, detail ? createElement("p", { className: "bar-detail", text: detail }) : null),
    createElement("div", { className: "bar-track" }, bar),
    createElement("b", { className: "bar-value", text: value }),
  );
  row.style.setProperty("--share", share);
  return row;
}

/** The name of a bar, with an icon before it and a hint behind it. */
const createBarName = ({ label, hint, icon = null }) =>
  createElement("span", {}, icon, createElement("strong", { text: label }), hint ? " " : null, hint ? createElement("span", { className: "bar-hint", text: hint.replaceAll(" ", "\u00a0") }) : null);

/**
 * Horizontal stacked bars: rows of { label, total, parts, hint, details }. All rows share one scale.
 * `details` only show on hover. `createAction` makes the button of a row; it stands beside the row,
 * because a row is an image to screen readers and would hide a button inside it.
 */
export function createStackedBars({ rows, series, formatValue, formatTotal = formatValue, max = Math.max(...rows.map((row) => row.total)), createAction = null }) {
  const chart = createElement("div", { className: createAction ? "bars with-actions" : "bars" });
  const marks = [];
  for (const row of rows) {
    const bar = createElement("div", { className: "bar" });
    for (const [key, value] of Object.entries(row.parts)) {
      if (value > 0) bar.append(createSegment(key, value, formatValue(value).replace(/\s.*$/, "")));
    }
    const line = createBarRow({ name: row.hint ? createBarName(row) : createElement("span", { text: row.label }), value: formatTotal(row.total, row), bar, share: max ? row.total / max : 0 });
    chart.append(line);
    if (createAction) chart.append(createAction(row));
    marks.push([line, { title: `${row.label}, ${formatTotal(row.total, row)}`, rows: [...describeParts(row.parts, series, formatValue), ...(row.details ?? [])] }]);
  }
  connectMarks(chart, marks);
  return chart;
}

/** "Gase, vor allem Erdgas" and "Erneuerbare direkt (ohne Strom)" without what follows the name. */
const shortenName = (name) => name.split(/[,(]/)[0].trim();

/**
 * The one tall bar of the introduction: one whole, split into its parts, each with its name and share
 * inside. The part called `emphasis` has the largest figure.
 */
export function createSegmentedBar({ parts, series, title, formatValue, emphasis }) {
  const total = Object.values(parts).reduce((sum, value) => sum + value, 0);
  const bar = createElement("div", { className: "segmented" });
  const marks = [];
  for (const [key, value] of Object.entries(parts)) {
    const share = `${Math.round((100 * value) / total)}%`;
    const segment = createSegment(key, value, share, shortenName(series[key]));
    if (key === emphasis) segment.classList.add("emphasis");
    bar.append(segment);
    marks.push([segment, { title: series[key], rows: [{ series: key, value: formatValue(value), label: `${share} von allem` }] }]);
  }
  connectMarks(bar, marks);
  bar.setAttribute("aria-label", title);
  return bar;
}

/** A value axis: one line per tick, placed by `toPercent`. */
function createGridlines(ticks, toPercent, formatTick) {
  return ticks.map((tick) => {
    const line = createElement("div", { className: "gridline" }, createElement("span", { text: formatTick(tick) }));
    line.style.bottom = `${toPercent(tick)}%`;
    return line;
  });
}

/**
 * Draws parts on top of each other from the zero line, up (`sign` 1) or down (-1), into `drawing`. The lines
 * between them go into `edges`, to be drawn last. Returns the inner and outer value of each part in the last item.
 */
function drawStack({ items, keys, sign, toPoint, drawing, edges }) {
  let inner = items.map(() => 0);
  return keys.map((key, position) => {
    const outer = items.map((item, index) => inner[index] + sign * item.parts[key]);
    const points = [...outer.map(toPoint), ...inner.map(toPoint).reverse()];
    drawing.append(createSvgElement("path", { d: `M${points.join("L")}Z`, class: `area c-${key}${sign < 0 ? " below" : ""}` }));
    // A gap in the surface colour between two parts, but only where both of them exist.
    if (position) {
      const line = items.slice(1).map((item, index) => (item.parts[key] || items[index].parts[key] ? `M${toPoint(inner[index], index)}L${toPoint(inner[index + 1], index + 1)}` : ""));
      edges.push(createSvgElement("path", { d: line.join(""), class: "area-edge" }));
    }
    const ends = { key, from: inner.at(-1), to: outer.at(-1) };
    inner = outer;
    return ends;
  });
}

/**
 * Stacked areas over time: items of { label, total, parts, note }, one per year. With `split`
 * ({ above, below, labels }), the parts in `above` stack up from a zero line in that order and the
 * parts in `below` stack down from it; ticks may be negative and are labelled by their amount.
 * `labels` name the two halves in the tooltip. Parts that are thick enough in the last year have
 * their name and value at the right edge.
 */
export function createAreas({ items, series, ticks, formatValue, formatTick, labelEvery = 1, split = null }) {
  const { above, below } = split ?? { above: Object.keys(series), below: [] };
  const sumParts = (item, keys) => keys.reduce((total, key) => total + item.parts[key], 0);
  const max = Math.max(ticks.at(-1), ...items.map((item) => sumParts(item, above)));
  const min = Math.min(ticks[0], ...items.map((item) => -sumParts(item, below)));
  const toPercent = (value) => (100 * (value - min)) / (max - min);
  const toX = (index) => (100 * index) / (items.length - 1);
  const toPoint = (value, index) => `${toX(index).toFixed(3)} ${(100 - toPercent(value)).toFixed(3)}`;

  // The drawing stretches to the size of the plot; the edges keep their width (non-scaling-stroke).
  const drawing = createSvgElement("svg", { viewBox: "0 0 100 100", preserveAspectRatio: "none", class: "areas", "aria-hidden": "true" });
  const edges = [];
  const names = createElement("div", { className: "area-names", "aria-hidden": "true" });
  const ends = [
    ...drawStack({ items, keys: above, sign: 1, toPoint, drawing, edges }),
    ...drawStack({ items, keys: below, sign: -1, toPoint, drawing, edges }),
  ];
  drawing.append(...edges);
  for (const { key, ...values } of ends) {
    const [from, to] = [toPercent(values.from), toPercent(values.to)];
    if (Math.abs(to - from) <= 5) continue;
    const name = createElement("span", {}, shortenName(series[key]), " ", createElement("b", { text: formatTick(Math.round(items.at(-1).parts[key])) }));
    name.style.bottom = `${(from + to) / 2}%`;
    names.append(name);
  }

  const years = createElement("div", { className: "area-years" });
  const labels = createElement("div", { className: "area-labels", "aria-hidden": "true" });
  const marks = items.map((item, index) => {
    const year = createElement("div", { className: "area-year" });
    year.style.left = `${toX(index - 0.5)}%`;
    year.style.width = `${toX(1)}%`;
    years.append(year);
    // Counted from the newest year, so that it always has its label.
    if ((items.length - 1 - index) % labelEvery === 0) {
      const label = createElement("span", { text: item.label });
      label.style.left = `${toX(index)}%`;
      labels.append(label);
    }
    const title = `${item.label}${item.note ? ` (${item.note})` : ""}`;
    // The tooltip lists the parts from the top down, as they appear.
    const pick = (keys) => describeParts(Object.fromEntries(keys.map((key) => [key, item.parts[key]])), series, formatValue);
    const rows = [...pick(above).reverse(), ...pick(below)];
    if (!split) return [year, { title: `${title}, ${formatValue(item.total)}`, rows }];
    const [up, down] = [above, below].map((keys) => formatValue(sumParts(item, keys)));
    return [year, { title: `${title}: ${up} ${split.labels[0]}, ${down} ${split.labels[1]}`, rows }];
  });
  connectMarks(years, marks);

  const plot = createElement("div", { className: "area-plot" }, ...createGridlines(ticks, toPercent, (tick) => formatTick(Math.abs(tick))), drawing);
  if (split) {
    const zero = createElement("div", { className: "gridline zero" });
    zero.style.bottom = `${toPercent(0)}%`;
    plot.append(zero);
  }
  plot.append(names, years);
  return createElement("div", { className: "area-chart" }, plot, labels);
}

/**
 * One week hour by hour: stacked sources and a line for the demand. Items are { label, parts, demand, rows },
 * where `rows` are more lines for the tooltip; `days` are { name, date }. `max` keeps the scale the same for
 * every week. `spans` ({ start, end } in hours) are shaded over the whole height and carry `spanName`.
 */
export function createWeekAreas({ items, days, spans, spanName, series, demandName, ticks, max, formatValue, formatTick }) {
  const toPercent = (value) => (100 * value) / max;
  // Each value stands in the middle of its hour, so that a day begins at its line.
  const toX = (index) => (100 * (index + 0.5)) / items.length;
  const toPoint = (value, index) => `${toX(index).toFixed(3)} ${(100 - toPercent(value)).toFixed(3)}`;
  const drawing = createSvgElement("svg", { viewBox: "0 0 100 100", preserveAspectRatio: "none", class: "areas", "aria-hidden": "true" });
  const edges = [];
  drawStack({ items, keys: Object.keys(series), sign: 1, toPoint, drawing, edges });
  const demand = `M${items.map((item, index) => toPoint(item.demand, index)).join("L")}`;
  drawing.append(...edges, createSvgElement("path", { d: demand, class: "area-line halo" }), createSvgElement("path", { d: demand, class: "area-line" }));

  const hours = createElement("div", { className: "area-years" });
  connectMarks(
    hours,
    items.map((item, index) => {
      const hour = createElement("div", { className: "area-year" });
      hour.style.left = `${(100 * index) / items.length}%`;
      hour.style.width = `${100 / items.length}%`;
      hours.append(hour);
      const rows = [{ label: demandName, value: formatValue(item.demand), series: "consumption" }, ...describeParts(item.parts, series, formatValue).reverse(), ...item.rows];
      return [hour, { title: item.label, rows }];
    }),
  );

  const labels = createElement("div", { className: "area-labels", "aria-hidden": "true" });
  const lines = days.map(({ name, date }, index) => {
    const label = createElement("span", {}, createElement("b", { text: name }), createElement("small", { text: ` ${date}` }));
    label.style.left = `${(100 * (index + 0.5)) / days.length}%`;
    labels.append(label);
    const line = createElement("div", { className: "day-line" });
    line.style.left = `${(100 * index) / days.length}%`;
    return line;
  });
  const plot = createElement("div", { className: "area-plot" }, ...createSpans(spans, items.length, spanName), ...createGridlines(ticks, toPercent, formatTick), drawing, ...lines, hours);
  return createElement("div", { className: "area-chart week-chart" }, plot, labels);
}

/** Shaded stretches of a time axis with `length` hours. The name appears where it has room, so that it is never cut off. */
function createSpans(spans, length, name = "") {
  return spans.map(({ start, end }) => {
    const share = (end - start) / length;
    const span = createElement("div", { className: "time-span", "aria-hidden": "true" }, share > 0.3 ? createElement("span", { text: name }) : null);
    span.style.left = `${(100 * start) / length}%`;
    span.style.width = `${100 * share}%`;
    return span;
  });
}

/**
 * A small column per week, to sit above a slider: weeks of { label, parts } in percent, and `spans` in hours of
 * the year as lines below them. Decoration: the slider has the values.
 */
export function createWeekStrip({ weeks, series, max, spans, hours }) {
  const strip = createElement("div", { className: "week-strip", "aria-hidden": "true" });
  for (const { parts } of weeks) {
    const bars = Object.keys(series).map((key) => {
      const bar = createElement("i", { className: `c-${key}` });
      bar.style.height = `${(100 * parts[key]) / max}%`;
      return bar;
    });
    strip.append(createElement("span", {}, ...bars.reverse()));
  }
  strip.append(...createSpans(spans, hours));
  return strip;
}

/** The number of a milestone, the same in the chart and in the list below it. */
export function createMilestoneBadge(number) {
  return createElement("span", { className: "milestone-badge", "aria-hidden": "true", text: String(number) });
}

/**
 * Numbered badges above the columns, each with a line down to its column. Two badges need three columns between
 * them on a phone, so a closer one moves up a level.
 */
function createMilestones(milestones, items, toPercent) {
  const lastOnLevel = [];
  const badges = milestones.map(({ year }, i) => {
    const index = items.findIndex((item) => item.label === String(year));
    let level = 0;
    while (index - lastOnLevel[level] < 3) level += 1;
    lastOnLevel[level] = index;
    const milestone = createElement("div", { className: `milestone level-${level}` }, createMilestoneBadge(i + 1));
    milestone.style.left = `${(100 * (index + 0.5)) / items.length}%`;
    milestone.style.bottom = `${toPercent(items[index].value)}%`;
    return milestone;
  });
  return createElement("div", { className: "milestones", "aria-hidden": "true" }, ...badges);
}

/**
 * Columns for one series: items of { label, value, note, isPlanned, hasLabel }. The first, the last and those
 * with `hasLabel` show their value. A `value` of null keeps the place of a year without a column. `milestones`
 * are { year, title } in the order of the years; the caller lists them below the chart.
 */
export function createColumns({ items, series, ticks, formatValue, formatTick, formatLabel, labelEvery = 1, milestones = [] }) {
  const toPercent = (value) => (100 * value) / ticks.at(-1);
  const plot = createElement("div", { className: "columns-plot" }, ...createGridlines(ticks, toPercent, formatTick));
  const columns = createElement("div", { className: "columns" });
  const labels = createElement("div", { className: "column-labels", "aria-hidden": "true" });
  const marks = items.flatMap((item, index) => {
    // Counted from the newest column, so that the latest year always has its label.
    const labelled = (items.length - 1 - index) % labelEvery === 0;
    labels.append(createElement("span", { text: labelled ? item.label : "" }));
    if (item.value === null) {
      columns.append(createElement("div", { className: "column" }));
      return [];
    }
    const bar = createElement("span", { className: `column-bar c-${series}${item.isPlanned ? " planned" : ""}` });
    bar.style.height = `${toPercent(item.value)}%`;
    const hasValue = item.hasLabel || index === 0 || index === items.length - 1;
    const column = createElement("div", { className: "column" }, hasValue ? createElement("b", { text: formatLabel(item.value) }) : null, bar);
    columns.append(column);
    const note = milestones.find(({ year }) => String(year) === item.label)?.title;
    return [[column, { title: item.label, rows: [{ series, value: formatValue(item.value), label: item.note }], note }]];
  });
  if (milestones.length) plot.append(createMilestones(milestones, items, toPercent));
  plot.append(columns);
  connectMarks(columns, marks);
  return createElement("div", { className: "columns-chart" }, plot, labels);
}

/** Floating bars from low to high on one axis, whose lines run through all rows: rows of { name, range, group }. */
export function createRanges({ rows, ticks, groups, formatRange, formatTick }) {
  const max = ticks.at(-1);
  const createAxis = (className, createTick) =>
    createElement(
      "div",
      { className, "aria-hidden": "true" },
      ...ticks.map((tick) => {
        const element = createTick(tick);
        element.style.left = `${(100 * tick) / max}%`;
        return element;
      }),
    );
  const chart = createElement("div", { className: "ranges" });
  const marks = rows.map((row) => {
    const [low, high] = row.range;
    const bar = createElement("span", { className: `range c-${row.group}` });
    bar.style.left = `${(100 * low) / max}%`;
    bar.style.width = `${(100 * (high - low)) / max}%`;
    const line = createElement(
      "div",
      { className: "range-row" },
      createElement("span", { className: "bar-name", text: row.name }),
      createElement("div", { className: "range-track" }, bar),
      createElement("b", { className: "range-value", text: formatRange(row.range) }),
    );
    chart.append(line);
    return [line, { title: row.name, rows: [{ series: row.group, value: formatRange(row.range), label: groups[row.group] }] }];
  });
  connectMarks(chart, marks);
  return createElement(
    "div",
    { className: "ranges-chart" },
    createAxis("range-lines", () => createElement("i")),
    chart,
    createAxis("axis", (tick) => createElement("span", { text: formatTick(tick) })),
  );
}

/** Capacity today against later targets, on a scale of its own per row: { name, current, targets }. */
export function createTargets({ rows, formatValue }) {
  const chart = createElement("div", { className: "targets" });
  const marks = rows.map((row) => {
    const max = row.targets.at(-1)[1];
    const fill = createElement("span", { className: "target-fill" });
    fill.style.width = `${(100 * row.current) / max}%`;
    const track = createElement("div", { className: "target-track" }, fill);
    const labels = createElement("div", { className: "target-labels", "aria-hidden": "true" });
    row.targets.forEach(([year, value], index) => {
      const share = (100 * value) / max;
      const line = createElement("span", { className: "target-line" });
      line.style.left = `${share}%`;
      track.append(line);
      // Targets close to the next one (wind 2035 and 2040) would print over each other; phones show
      // the targets as a list, which has room for all.
      const next = row.targets[index + 1];
      const isClose = next && (100 * next[1]) / max - share < 12;
      const label = createElement("span", { className: isClose ? "close" : next ? "" : "last", text: `${year}: ${formatValue(value)}` });
      label.style.left = `${share}%`;
      labels.append(label);
    });
    const line = createElement(
      "div",
      { className: "target-row" },
      createElement("div", { className: "target-name" }, createElement("span", { text: row.name }), createElement("b", { text: formatValue(row.current) })),
      createElement("div", {}, track, labels),
    );
    chart.append(line);
    return [
      line,
      {
        title: row.name,
        rows: [{ value: formatValue(row.current), label: "heute" }, ...row.targets.map(([year, value]) => ({ value: formatValue(value), label: `Ziel ${year}` }))],
      },
    ];
  });
  connectMarks(chart, marks);
  return chart;
}

/** Pace against need: rows of { name, pace, needed, details }. The bar is what is built, the line what is needed. */
export function createPaceBars({ rows, formatValue, unit }) {
  const max = Math.max(...rows.flatMap((row) => [row.pace, row.needed]));
  const toWidth = (value) => `${(100 * Math.max(0, value)) / max}%`;
  const chart = createElement("div", { className: "pace-bars" });
  const marks = rows.map((row) => {
    const gap = createElement("span", { className: "pace-gap" });
    gap.style.width = toWidth(row.needed);
    const fill = createElement("span", { className: "pace-fill" });
    fill.style.width = toWidth(row.pace);
    const line = createElement("span", { className: "target-line" });
    line.style.left = toWidth(row.needed);
    const element = createElement(
      "div",
      { className: "pace-row" },
      createElement("span", { className: "pace-name", text: row.name }),
      createElement("div", { className: "pace-track" }, gap, fill, line),
      createElement("span", { className: "pace-value" }, createElement("b", { text: formatValue(row.pace) }), ` von ${formatValue(row.needed)}\u00a0${unit}`),
    );
    chart.append(element);
    return [element, { title: row.name, rows: row.details }];
  });
  connectMarks(chart, marks);
  return chart;
}

/**
 * Plain bars: rows of { label, value, hint, icon, detail, series, firstPart }. `series` gives a bar the
 * colour of its energy carrier; `firstPart` is the part of the value that is drawn darker.
 */
export function createSimpleBars({ rows, formatValue }) {
  const max = Math.max(...rows.map((row) => row.value));
  const chart = createElement("div", { className: "bars" });
  const marks = rows.map((row) => {
    const bar = createElement("div", { className: `bar single${row.series ? ` c-${row.series}` : ""}` });
    if (row.firstPart !== undefined) {
      const part = createElement("span", { className: "bar-part" });
      part.style.width = `${(100 * row.firstPart) / row.value}%`;
      bar.classList.add("parted");
      bar.append(part);
    }
    const line = createBarRow({ name: createBarName(row), value: formatValue(row.value), bar, share: row.value / max, detail: row.detail });
    chart.append(line);
    return [line, { title: row.label, rows: [{ series: row.series, value: formatValue(row.value), label: row.hint ?? "" }] }];
  });
  connectMarks(chart, marks);
  return chart;
}

/**
 * Places on a scale without values: rows of { name, icon, level, scenarios: [{ id, level }] }. Every row is
 * a track from "niedrig" to "hoch" with one letter per scenario; the letter of `selected` is filled.
 */
export function createLevelTracks({ rows, levels, selected }) {
  const chart = createElement("div", { className: "levels" });
  const createScale = () => createElement("div", { className: "level-scale", "aria-hidden": "true" }, createElement("span", { text: "niedrig" }), createElement("span", { text: "hoch" }));
  const marks = rows.map((row, index) => {
    const track = createElement("div", { className: "level-track" });
    for (const { id, level } of row.scenarios) {
      const letter = createElement("span", { className: id === selected ? "level-mark selected" : "level-mark", text: id });
      letter.style.left = `${(100 * (level - 1)) / (levels - 1)}%`;
      track.append(letter);
    }
    const element = createElement("div", { className: "level-row" }, createElement("span", { className: "bar-name" }, row.icon, row.name), track);
    // Two columns on wide screens, each with its own scale above it.
    if (index % Math.ceil(rows.length / 2) === 0) chart.append(createElement("div", { className: "level-column" }, createScale()));
    chart.lastElementChild.append(element);
    return [element, { title: row.name, rows: row.scenarios.map(({ id, level }) => ({ value: `Stufe ${level} von ${levels}`, label: `Szenario ${id}` })) }];
  });
  connectMarks(chart, marks);
  return chart;
}

/** The largest of 1, 2, 5, 10, 20, 50 … up to `value`: a round number for the size legend. */
function roundDown(value) {
  const power = 10 ** Math.floor(Math.log10(value));
  return [5, 2, 1].find((step) => step * power <= value) * power;
}

/** Circles inside each other that say which amount a bubble size stands for; `x` and `y` are the lowest point. */
function createSizeLegend({ amounts, toRadius, x, y, formatValue }) {
  const legend = createSvgElement("g", { class: "size-legend", "aria-hidden": "true" });
  for (const amount of amounts) {
    const radius = toRadius(amount);
    const top = y - 2 * radius;
    legend.append(createSvgElement("circle", { cx: x, cy: y - radius, r: radius }), createSvgElement("path", { d: `M${x} ${top}H${x + 88}` }));
    const label = createSvgElement("text", { x: x + 94, y: top });
    label.textContent = formatValue(amount);
    legend.append(label);
  }
  return legend;
}

/** States as outlines, amounts as bubbles whose area is proportional to the value. */
export function createBubbleMap({ size, shapes, points, max, series, title, formatValue }) {
  const LARGEST = 78; // radius in kilometres, the map's unit
  const top = 150; // room for the offshore bubble and the size legend north of the coast
  const svg = createSvgElement("svg", { viewBox: `-40 ${-top} ${size.width + 80} ${size.height + top + 10}`, class: `map c-${series}` });
  for (const { path } of Object.values(shapes)) svg.append(createSvgElement("path", { d: path, class: "state" }));
  const toRadius = (value) => LARGEST * Math.sqrt(value / max);
  const largest = roundDown(max);
  svg.append(createSizeLegend({ amounts: [largest, largest / 5], toRadius, x: 490, y: 0, formatValue }));
  const marks = [];
  // Large bubbles first, so that a small neighbour (Bremen, Berlin) stays on top and reachable.
  for (const point of [...points].sort((a, b) => b.value - a.value)) {
    const [cx, cy] = point.center;
    const radius = toRadius(point.value);
    const group = createSvgElement("g", { class: "bubble" });
    group.append(createSvgElement("circle", { cx, cy, r: Math.max(radius, 24), class: "hit" }));
    group.append(createSvgElement("circle", { cx, cy, r: Math.max(radius, 2), class: "dot" }));
    if (radius > 34) {
      const label = createSvgElement("text", { x: cx, y: cy, class: "bubble-label" });
      label.textContent = formatValue(point.value).replace(/\s.*$/, "");
      group.append(label);
    }
    svg.append(group);
    marks.push([group, { title: point.name, rows: [{ value: formatValue(point.value), label: point.note ?? "" }] }]);
  }
  connectMarks(svg, marks);
  svg.setAttribute("aria-label", title);
  return svg;
}

/**
 * Network layers as lines, with selectable routes and sites on top. A route is drawn from its start to
 * its end; when selected, it shows its direction of flow with an arrow (and moving dashes, unless the
 * reader asked for reduced motion). `onSelect(index)` runs when a route or site (routes first) is
 * clicked or gets the keyboard focus.
 */
export function createNetworkMap({ size, shapes, layers, routes = [], sites = [], className, title, onSelect }) {
  const svg = createSvgElement("svg", { viewBox: `-10 -10 ${size.width + 20} ${size.height + 20}`, class: `map network ${className}` });
  if (routes.some(({ hasFlow = true }) => hasFlow)) {
    const marker = createSvgElement("marker", { id: "flow-arrow", viewBox: "0 0 10 10", refX: 2, refY: 5, markerWidth: 20, markerHeight: 20, markerUnits: "userSpaceOnUse", orient: "auto" });
    marker.append(createSvgElement("path", { d: "M0 0L10 5L0 10z", class: "flow-head" }));
    const defs = createSvgElement("defs");
    defs.append(marker);
    svg.append(defs);
  }
  for (const { path } of Object.values(shapes)) svg.append(createSvgElement("path", { d: path, class: "state" }));
  for (const { key, path } of layers) svg.append(createSvgElement("path", { d: path, class: `net-line c-${key}` }));
  const marks = [];
  for (const { path, key, content, status = "planned", hasFlow = true } of routes) {
    const group = createSvgElement("g", { class: "route" });
    group.append(
      createSvgElement("path", { d: path, class: "hit-line" }),
      createSvgElement("path", { d: path, class: `net-line ${status} c-${key}` }),
    );
    if (hasFlow) group.append(createSvgElement("path", { d: path, class: "flow", "marker-end": "url(#flow-arrow)" }));
    svg.append(group);
    marks.push([group, content]);
  }
  for (const { center, content, isOpen = false } of sites) {
    const [cx, cy] = center;
    const group = createSvgElement("g", { class: isOpen ? "site open" : "site" });
    group.append(createSvgElement("circle", { cx, cy, r: 12, class: "hit" }), createSvgElement("circle", { cx, cy, r: 5, class: "site-dot" }));
    svg.append(group);
    marks.push([group, content]);
  }
  if (marks.length) connectMarks(svg, marks);
  if (onSelect) {
    marks.forEach(([element], index) => {
      const select = () => {
        if (element.classList.contains("selected")) return;
        svg.querySelector(".selected")?.classList.remove("selected");
        element.classList.add("selected");
        onSelect(index);
      };
      element.addEventListener("click", select);
      element.addEventListener("focus", select);
    });
  }
  if (!marks.length) svg.setAttribute("role", "img"); // with marks, connectMarks made it a group of them
  svg.setAttribute("aria-label", title);
  return svg;
}

/** Leaves no route or site of a network map selected. */
export function clearSelection(map) {
  map.querySelector(".selected")?.classList.remove("selected");
}
