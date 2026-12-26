// The city search of the heat plan charts: a text field with a list of cities that shrinks while
// typing. A <datalist> would not find "Köln" for "Koln" and cannot say which city has no plan yet.
// Follows the combobox pattern of the ARIA Authoring Practices: the focus stays in the field.
import { createElement } from "./charts.js";
import { findHeatPlans, getCityNote } from "./model.js";

const STATUS_DELAY = 400; // ms, so that a screen reader does not read a count for every letter

/**
 * Connects field and list. `findCities` answers a query, `getNote` says what is special about a city.
 * Returns a function that shows the name of a city in the field.
 */
export function startCitySearch({ input, list, status, onChoose, findCities = findHeatPlans, getNote = getCityNote }) {
  let current = "";
  let active = -1;
  let timer;

  function setStatus(text, isVisible = false) {
    clearTimeout(timer);
    status.classList.toggle("visually-hidden", !isVisible);
    if (text) timer = setTimeout(() => { status.textContent = text; }, isVisible ? 0 : STATUS_DELAY);
    else status.textContent = "";
  }

  function setActive(index) {
    list.children[active]?.setAttribute("aria-selected", "false");
    active = index;
    const option = list.children[active];
    if (!option) return input.removeAttribute("aria-activedescendant");
    option.setAttribute("aria-selected", "true");
    input.setAttribute("aria-activedescendant", option.id);
    // Not scrollIntoView(): it would move the page as well.
    if (option.offsetTop < list.scrollTop) list.scrollTop = option.offsetTop;
    else if (option.offsetTop + option.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = option.offsetTop + option.offsetHeight - list.clientHeight;
  }

  function openList(query) {
    const cities = findCities(query);
    list.replaceChildren(...cities.map((city, i) => {
      const note = getNote(city);
      return createElement("li", { id: `${list.id}-option-${i}`, role: "option", "aria-selected": "false", "data-city": city.name },
        createElement("span", { text: city.name }), note ? createElement("small", { text: note }) : null);
    }));
    list.hidden = !cities.length;
    list.scrollTop = 0;
    input.setAttribute("aria-expanded", String(!list.hidden));
    active = -1;
    // The first hit is marked, so that the return key visibly takes it.
    setActive(query.trim() ? 0 : cities.findIndex((city) => city.name === current));
    if (cities.length) setStatus(cities.length === 1 ? "1 Stadt gefunden" : `${cities.length} Städte gefunden`);
    else setStatus(`Keine Stadt mit „${query.trim()}“ gefunden.`, true);
  }

  function closeList() {
    list.hidden = true;
    input.setAttribute("aria-expanded", "false");
    setActive(-1);
    setStatus("");
    input.value = current;
  }

  function chooseOption(option) {
    current = option.dataset.city;
    closeList();
    onChoose(current);
  }

  function moveActive(step) {
    if (list.hidden) return openList("");
    const count = list.children.length;
    setActive(active < 0 ? (step > 0 ? 0 : count - 1) : (active + step + count) % count);
  }

  input.addEventListener("focus", () => input.select());
  input.addEventListener("click", () => {
    if (!list.hidden || input.value !== current) return;
    input.select();
    openList("");
  });
  input.addEventListener("input", () => openList(input.value));
  input.addEventListener("blur", closeList);
  input.addEventListener("keydown", (event) => {
    if (event.isComposing) return;
    if (event.key === "ArrowDown") moveActive(1);
    else if (event.key === "ArrowUp") moveActive(-1);
    else if (event.key === "Enter" && list.children[active] && !list.hidden) chooseOption(list.children[active]);
    else if (event.key === "Escape") closeList();
    else return;
    event.preventDefault();
  });
  // A press on the list must not take the focus from the field, or the list would close before the click.
  list.addEventListener("mousedown", (event) => event.preventDefault());
  list.addEventListener("click", (event) => {
    const option = event.target.closest("[role=option]");
    if (option) chooseOption(option);
  });

  return (name) => {
    current = name;
    input.value = name;
  };
}
