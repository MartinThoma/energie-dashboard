/** Small line icons, 24 × 24, drawn with the text colour. They decorate a text label and are hidden from screen readers. */

const SVG = "http://www.w3.org/2000/svg";
const LAMP = "M9 17.5h6M10 20.5h4M12 3.5a5.5 5.5 0 0 0-3.3 9.9c.5.4.8 1 .8 1.6v.5h5V15c0-.6.3-1.2.8-1.6A5.5 5.5 0 0 0 12 3.5z";

const ICONS = {
  car: [
    ["path", { d: "M3 17v-3.5l2-5A2 2 0 0 1 6.9 7h10.2a2 2 0 0 1 1.9 1.5l2 5V17z" }],
    ["path", { d: "M5 12.5h14" }],
    ["circle", { cx: 7, cy: 17.5, r: 2 }],
    ["circle", { cx: 17, cy: 17.5, r: 2 }],
  ],
  house: [
    ["path", { d: "M3.5 11 12 4l8.5 7M6 9.5V20h12V9.5" }],
    ["path", { d: "M10 17.5c-.8-1 .8-2 0-3.5M14 17.5c-.8-1 .8-2 0-3.5" }],
  ],
  lamp: [["path", { d: LAMP }]],
  bolt: [["path", { d: "M13 3 5.5 13.5H11L10 21l7.5-10.5H12z" }]],
  fuel: [["path", { d: "M4 20V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v15M3 20h11M6.5 8h4M13 10h2a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 0 3 0V8l-3-3" }]],
  heatPump: [
    ["rect", { x: 3, y: 5, width: 18, height: 14, rx: 2 }],
    ["circle", { cx: 10, cy: 12, r: 4 }],
    ["path", { d: "M10 9.5v5M7.5 12h5M17.5 9v6" }],
  ],
  radiator: [
    ["path", { d: "M5 7a1 1 0 0 1 2 0v10a1 1 0 0 1-2 0zM9 7a1 1 0 0 1 2 0v10a1 1 0 0 1-2 0zM13 7a1 1 0 0 1 2 0v10a1 1 0 0 1-2 0zM17 7a1 1 0 0 1 2 0v10a1 1 0 0 1-2 0z" }],
    ["path", { d: "M7 9h2M11 9h2M15 9h2M7 15h2M11 15h2M15 15h2M3 20h18" }],
  ],
  flame: [["path", { d: "M12 3.5c.5 3 4.5 4.5 4.5 9.5a4.5 4.5 0 0 1-9 0c0-2.2 1.2-3.6 2.2-4.5.2 1.8 1 2.6 2 2.8-.6-2.6-.2-5.4.3-7.8z" }]],
  play: [["path", { d: "M8 5.5v13l10.5-6.5z" }]],
  pause: [["path", { d: "M8.5 5.5v13M15.5 5.5v13" }]],
  previous: [["path", { d: "m14.5 5.5-6.5 6.5 6.5 6.5" }]],
  next: [["path", { d: "m9.5 5.5 6.5 6.5-6.5 6.5" }]],
  close: [["path", { d: "m6.5 6.5 11 11m0-11-11 11" }]],
  drop: [["path", { d: "M12 3.5c2.8 4 5.5 7 5.5 10.5a5.5 5.5 0 0 1-11 0C6.5 10.5 9.2 7.5 12 3.5z" }]],
  led: [["path", { d: LAMP }], ["path", { d: "M10.5 8.5h3v3h-3z" }]],
  compactLamp: [["path", { d: "M9.5 17h5v3.5h-5zM9 15c-1.5 0-1.5-2 0-2h6c1.5 0 1.5-2 0-2H9c-1.5 0-1.5-2 0-2h6c1.5 0 1.5-2 0-2H9c-1.5 0-1.5-2 0-2h3" }]],
  halogen: [["path", { d: "M9.5 4h5v7.5a2.5 2.5 0 0 1-5 0zM10.8 14.5v5M13.2 14.5v5" }]],
  bulb: [["path", { d: LAMP }], ["path", { d: "M10 11.5l1-1.5 1 1.5 1-1.5 1 1.5" }]],
  windTurbine: [["path", { d: "M12 10v11M9.5 21h5M12 8.5V2.5M12 8.5l5.2 3M12 8.5l-5.2 3" }], ["circle", { cx: 12, cy: 8.5, r: 1.2 }]],
  molecule: [["circle", { cx: 8, cy: 12, r: 4.5 }], ["circle", { cx: 16, cy: 12, r: 4.5 }]],
  ship: [["path", { d: "M3 14h18l-2.5 5h-13zM6 14v-3.5h12V14M9 10.5V7h3v3.5M2.5 21.5c1.5-1 3-1 4.7 0s3.2 1 4.8 0 3.2-1 4.8 0 3.2 1 4.7 0" }]],
  battery: [["path", { d: "M4 8h14a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zM21.5 10.5v3M7 10.5v3M10.5 10.5v3" }]],
  factory: [["path", { d: "M3 20V10l5 3.5V10l5 3.5V10l3 2V4h3.5v16zM7 17h2M12 17h2" }]],
};

/** Create the icon `name` as an inline SVG element. */
export function createIcon(name) {
  const svg = document.createElementNS(SVG, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("class", "icon");
  svg.setAttribute("aria-hidden", "true");
  for (const [tag, attributes] of ICONS[name]) {
    const shape = document.createElementNS(SVG, tag);
    for (const [key, value] of Object.entries(attributes)) shape.setAttribute(key, value);
    svg.append(shape);
  }
  return svg;
}

/** Put the icon named in `data-icon` in front of each such element below `root`. */
export function addIcons(root = document) {
  for (const element of root.querySelectorAll("[data-icon]")) element.prepend(createIcon(element.dataset.icon));
}

export const ICON_NAMES = Object.keys(ICONS);
