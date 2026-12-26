// The structure of index.html that tests of the data do not see.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((match) => match[1]);

test("ids on the page are unique, so that every link has one target", () => {
  assert.deepEqual(ids.filter((id, index) => ids.indexOf(id) !== index), []);
});

const pickers = [...main.matchAll(/<fieldset class="picker" id="([^"]+)">(.*?)<\/fieldset>/gs)];
for (const [, id, inner] of pickers) {
  test(`every view of a picker has a link of its own: ${id}`, () => {
    const inputs = inner.match(/<input [^>]+>/g);
    const views = inputs.map((input) => input.match(/ data-view="([^"]+)"/)?.[1]);
    assert.ok(inputs.length > 1);
    assert.deepEqual(views.filter((view) => !ids.includes(view)), [], "a view has no link or its link no target");
    assert.equal(new Set(views).size, views.length, "two views share a link");
  });
}

// h2 and h3; the h4 of the numbered steps and open questions are part of their section.
const headings = [...main.matchAll(/<(h[23])[^>]*>(.*?)<\/\1>/g)];
for (const [heading, , inner] of headings) {
  const text = inner.replace(/<[^>]+>/g, "");
  test(`a heading links to itself or its section: ${text.slice(0, 50)}`, () => {
    const target = inner.match(/^<a class="anchor" href="#([^"]+)">[^<]+<\/a>$/)?.[1];
    assert.ok(target, `${heading} has no link of its own`);
    assert.ok(ids.includes(target), `#${target} does not exist`);
    const own = heading.match(/ id="([^"]+)"/)?.[1];
    assert.ok(own === target || own === `${target}-title`, `${heading} links elsewhere`);
  });
}

test("percentages are written as 65%, so that a line never breaks between number and sign", () => {
  const text = main.replace(/<[^>]+>/g, "");
  assert.deepEqual(text.match(/\d\s+(%|Prozent\b(?!-))/g) ?? [], []);
});

test("a paragraph sign stays on one line with its number", () => {
  const files = ["index.html", "src/data.js", "src/main.js"].map((name) => readFileSync(new URL(`../${name}`, import.meta.url), "utf8"));
  assert.deepEqual(files.join("\n").match(/§\s+\d+/g) ?? [], []);
});
