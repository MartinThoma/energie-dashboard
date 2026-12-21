// The chart kit: stacked bars, columns, ranges, targets and a bubble map, built from HTML elements
// (SVG only for the map) so that text never scales with the drawing and lines wrap on phones.
// Sizes and positions are set through element.style, because the Content-Security-Policy forbids
// style attributes in markup. Colours come from classes "c-<series>" in styles.css.
//
// Each chart is one tab stop: the arrow keys move between its marks, and focus shows the same
// tooltip as the pointer. The tooltip only repeats what the table under each figure also has.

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

function hideTooltip() {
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

/** `rows` are { value, label, series }; the value leads, the name follows. */
function showTooltip(mark, { title, rows }) {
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
    element.setAttribute("aria-label", `${content.title}: ${content.rows.map((row) => `${row.label} ${row.value}`).join(", ")}`);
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

/** Puts a value inside a segment, and hides it again wherever the segment is too narrow for it. */
const fitObserver =
  typeof ResizeObserver === "undefined"
    ? null
    : new ResizeObserver((entries) => {
        for (const { target } of entries) {
          const label = target.firstElementChild;
          label.classList.toggle("hidden", label.scrollWidth + 10 > target.clientWidth);
        }
      });

function createSegment(key, share, text) {
  const segment = createElement("span", { className: `segment c-${key}` }, createElement("span", { className: "segment-label", text }));
  segment.style.flexGrow = String(share);
  fitObserver?.observe(segment);
  return segment;
}

const describeParts = (parts, series, formatValue) =>
  Object.entries(parts)
    .filter(([, value]) => value > 0)
    .map(([key, value]) => ({ series: key, label: series[key], value: formatValue(value) }));

// ---------- Charts ----------

/** Horizontal stacked bars: rows of { label, total, parts, note }. All rows share one scale. */
export function createStackedBars({ rows, series, formatValue, formatTotal = formatValue, max = Math.max(...rows.map((row) => row.total)) }) {
  const chart = createElement("div", { className: "bars" });
  const marks = [];
  for (const row of rows) {
    const bar = createElement("div", { className: "bar" });
    bar.style.width = `${(100 * row.total) / max}%`;
    for (const [key, value] of Object.entries(row.parts)) {
      if (value > 0) bar.append(createSegment(key, value, formatValue(value).replace(/\s.*$/, "")));
    }
    const line = createElement(
      "div",
      { className: "bar-row" },
      createElement("div", { className: "bar-head" }, createElement("span", { text: row.label }), createElement("b", { text: formatTotal(row.total, row) })),
      createElement("div", { className: "bar-track" }, bar),
    );
    chart.append(line);
    marks.push([line, { title: `${row.label}, ${formatTotal(row.total, row)}`, rows: describeParts(row.parts, series, formatValue) }]);
  }
  connectMarks(chart, marks);
  return chart;
}

/** The one tall bar of the introduction: one whole, split into its parts with their share inside. */
export function createSegmentedBar({ parts, series, title, formatValue }) {
  const total = Object.values(parts).reduce((sum, value) => sum + value, 0);
  const bar = createElement("div", { className: "segmented" });
  const marks = [];
  for (const [key, value] of Object.entries(parts)) {
    const share = `${Math.round((100 * value) / total)}%`;
    const segment = createSegment(key, value, share);
    bar.append(segment);
    marks.push([segment, { title: series[key], rows: [{ series: key, value: formatValue(value), label: `${share} von allem` }] }]);
  }
  connectMarks(bar, marks);
  bar.setAttribute("aria-label", title);
  return bar;
}

/** Stacked columns over time: items of { label, total, parts }, with a value axis on the left. */
/**
 * Stacked columns, one per item. With `split` ({ above, below, labels }), the parts in `above` stack up
 * from a zero line in that order and the parts in `below` stack down from it; ticks may be negative
 * and are labelled by their amount. `labels` name the two halves in the tooltip.
 */
export function createColumns({ items, series, ticks, formatValue, formatTick, labelEvery = 1, split = null }) {
  const sumParts = (item, keys) => keys.reduce((total, key) => total + (item.parts[key] ?? 0), 0);
  const max = Math.max(ticks.at(-1), ...items.map((item) => (split ? sumParts(item, split.above) : item.total)));
  const min = split ? Math.min(ticks[0], ...items.map((item) => -sumParts(item, split.below))) : 0;
  const toPercent = (value) => (100 * (value - min)) / (max - min);
  const plot = createElement("div", { className: `columns-plot${split ? " split" : ""}` });
  for (const tick of ticks) {
    const line = createElement("div", { className: `gridline${split && tick === 0 ? " zero" : ""}` }, createElement("span", { text: formatTick(Math.abs(tick)) }));
    line.style.bottom = `${toPercent(tick)}%`;
    plot.append(line);
  }
  const createStack = (parts, className) => {
    const stack = createElement("span", { className });
    for (const [key, value] of parts) {
      if (value <= 0) continue;
      const part = createElement("span", { className: `segment c-${key}` });
      part.style.flexGrow = String(value);
      stack.append(part);
    }
    return stack;
  };
  const columns = createElement("div", { className: "columns" });
  const labels = createElement("div", { className: "column-labels", "aria-hidden": "true" });
  const marks = [];
  items.forEach((item, index) => {
    const column = createElement("div", { className: "column" });
    const note = item.note ? ` (${item.note})` : "";
    let content;
    if (split) {
      const [up, down] = [split.above, split.below].map((keys) => sumParts(item, keys));
      const above = createStack(split.above.map((key) => [key, item.parts[key]]), "stack above");
      above.style.bottom = `${toPercent(0)}%`;
      above.style.height = `${toPercent(up) - toPercent(0)}%`;
      const below = createStack(split.below.map((key) => [key, item.parts[key]]), "stack below");
      below.style.top = `${100 - toPercent(0)}%`;
      below.style.height = `${toPercent(0) - toPercent(-down)}%`;
      column.append(above, below);
      // The tooltip lists the parts from the top down, as they appear.
      const pick = (keys) => Object.fromEntries(keys.map((key) => [key, item.parts[key]]));
      const rows = [...describeParts(pick(split.above), series, formatValue).reverse(), ...describeParts(pick(split.below), series, formatValue)];
      content = { title: `${item.label}${note}: ${formatValue(up)} ${split.labels[0]}, ${formatValue(down)} ${split.labels[1]}`, rows };
    } else {
      const stack = createStack(Object.entries(item.parts), "stack");
      stack.style.height = `${(100 * item.total) / max}%`;
      column.append(stack);
      // The last part is drawn on top, so the tooltip lists the parts in the order they appear.
      content = { title: `${item.label}${note}, ${formatValue(item.total)}`, rows: describeParts(item.parts, series, formatValue).reverse() };
    }
    columns.append(column);
    // Counted from the newest column, so that the latest year always has its label.
    const labelled = (items.length - 1 - index) % labelEvery === 0;
    labels.append(createElement("span", { text: labelled ? item.label : "" }));
    marks.push([column, content]);
  });
  plot.append(columns);
  connectMarks(columns, marks);
  return createElement("div", { className: "columns-chart" }, plot, labels);
}

/** Floating bars from low to high on one axis: rows of { name, range, group }. */
export function createRanges({ rows, ticks, groups, formatRange, formatTick }) {
  const max = ticks.at(-1);
  const chart = createElement("div", { className: "ranges" });
  const marks = rows.map((row) => {
    const [low, high] = row.range;
    const bar = createElement("span", { className: `range c-${row.group}` });
    bar.style.left = `${(100 * low) / max}%`;
    bar.style.width = `${(100 * (high - low)) / max}%`;
    const line = createElement(
      "div",
      { className: "bar-row" },
      createElement("div", { className: "bar-head" }, createElement("span", { text: row.name }), createElement("b", { text: formatRange(row.range) })),
      createElement("div", { className: "bar-track range-track" }, bar),
    );
    chart.append(line);
    return [line, { title: row.name, rows: [{ series: row.group, value: formatRange(row.range), label: groups[row.group] }] }];
  });
  connectMarks(chart, marks);
  const axis = createElement("div", { className: "axis", "aria-hidden": "true" });
  for (const tick of ticks) {
    const label = createElement("span", { text: formatTick(tick) });
    label.style.left = `${(100 * tick) / max}%`;
    axis.append(label);
  }
  return createElement("div", {}, chart, axis);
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
      { className: "bar-row" },
      createElement("div", { className: "bar-head" }, createElement("span", { text: row.name }), createElement("b", { text: formatValue(row.current) })),
      track,
      labels,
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

/** Plain bars for one series: rows of { label, value, detail }. */
export function createSimpleBars({ rows, formatValue, className = "" }) {
  const max = Math.max(...rows.map((row) => row.value));
  const chart = createElement("div", { className: `bars ${className}` });
  const marks = rows.map((row) => {
    const bar = createElement("div", { className: "bar single" });
    bar.style.width = `${(100 * row.value) / max}%`;
    const line = createElement(
      "div",
      { className: "bar-row" },
      createElement("div", { className: "bar-head" }, createElement("span", {}, row.icon ?? null, createElement("strong", { text: row.label }), row.hint ? ` ${row.hint.replaceAll(" ", "\u00a0")}` : ""), createElement("b", { text: formatValue(row.value) })),
      createElement("div", { className: "bar-track" }, bar),
      row.detail ? createElement("p", { className: "bar-detail", text: row.detail }) : null,
    );
    chart.append(line);
    return [line, { title: row.label, rows: [{ value: formatValue(row.value), label: row.hint ?? "" }] }];
  });
  connectMarks(chart, marks);
  return chart;
}

/** States as outlines, amounts as bubbles whose area is proportional to the value. */
export function createBubbleMap({ size, shapes, points, max, className, title, formatValue }) {
  const LARGEST = 78; // radius in kilometres, the map's unit
  const top = 130; // room for the offshore bubble north of the coast
  const svg = createSvgElement("svg", { viewBox: `-40 ${-top} ${size.width + 80} ${size.height + top + 10}`, class: `map ${className}` });
  for (const { path } of Object.values(shapes)) svg.append(createSvgElement("path", { d: path, class: "state" }));
  const marks = [];
  // Large bubbles first, so that a small neighbour (Bremen, Berlin) stays on top and reachable.
  for (const point of [...points].sort((a, b) => b.value - a.value)) {
    const [cx, cy] = point.center;
    const radius = LARGEST * Math.sqrt(point.value / max);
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
 * Lines on the map of the states: `layers` are { key, path } drawn as they are; `routes` are
 * { path, content } and `sites` are { center, content }, both reachable with the keyboard.
 */
/**
 * Network layers as lines, with selectable routes and sites on top. A route is drawn from its start to
 * its end; when selected, it shows its direction of flow with an arrow (and moving dashes, unless the
 * reader asked for reduced motion). `onSelect(index)` runs when a route or site (routes first) is
 * clicked or gets the keyboard focus.
 */
export function createNetworkMap({ size, shapes, layers, routes = [], sites = [], className, title, onSelect }) {
  const svg = createSvgElement("svg", { viewBox: `-10 -10 ${size.width + 20} ${size.height + 20}`, class: `map network ${className}` });
  if (routes.length) {
    const marker = createSvgElement("marker", { id: "flow-arrow", viewBox: "0 0 10 10", refX: 2, refY: 5, markerWidth: 20, markerHeight: 20, markerUnits: "userSpaceOnUse", orient: "auto" });
    marker.append(createSvgElement("path", { d: "M0 0L10 5L0 10z", class: "flow-head" }));
    const defs = createSvgElement("defs");
    defs.append(marker);
    svg.append(defs);
  }
  for (const { path } of Object.values(shapes)) svg.append(createSvgElement("path", { d: path, class: "state" }));
  for (const { key, path } of layers) svg.append(createSvgElement("path", { d: path, class: `net-line c-${key}` }));
  const marks = [];
  for (const { path, key, content } of routes) {
    const group = createSvgElement("g", { class: "route" });
    group.append(
      createSvgElement("path", { d: path, class: "hit-line" }),
      createSvgElement("path", { d: path, class: `net-line planned c-${key}` }),
      createSvgElement("path", { d: path, class: "flow", "marker-end": "url(#flow-arrow)" }),
    );
    svg.append(group);
    marks.push([group, content]);
  }
  for (const { center, content } of sites) {
    const [cx, cy] = center;
    const group = createSvgElement("g", { class: "site" });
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
