// Run from JavaFX-Offline-Builder/part1-prep/: node tests/run_part1_tests.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { buildHtml, distFile } from "../build.mjs";

const html = buildHtml();
let failed = 0;
const test = (name, fn) => {
  try { fn(); console.log("ok   " + name); } catch (e) { failed++; console.log("FAIL " + name + "\n     " + e.message); }
};

function loadTheory() {
  const source = html.slice(html.indexOf("<script>") + 8, html.indexOf(";(function ()"));
  const context = vm.createContext({});
  vm.runInContext(source + "\n;globalThis.T = Theory;", context);
  return context.T;
}

test("question bank covers every category", () => {
  const T = loadTheory();
  assert.ok(T.list.length >= 110, "bank has " + T.list.length);
  for (const [cat] of T.categories) assert.ok(T.list.some(q => q.cat === cat), "no questions in " + cat);
  const categories = new Set(T.categories.map(([id]) => id));
  assert.equal(categories.size, T.categories.length);
  assert.equal(new Set(T.list.map(item => item.id)).size, T.list.length);
  for (const item of T.list) {
    assert.ok(categories.has(item.cat), "unknown category for question " + item.id);
    assert.ok(item.q.trim() && item.a.trim(), "incomplete question " + item.id);
  }
});

test("the print sheet has ten distinct sections with usable lines", () => {
  const sections = loadTheory().cheatSheet;
  assert.equal(sections.length, 10);
  assert.equal(new Set(sections.map(s => s.title.trim())).size, sections.length);
  for (const { title, lines } of sections) {
    assert.ok(title.trim() && lines.length, "empty section " + title);
    assert.ok(lines.every(line => line.trim()), "blank line in " + title);
  }
});

test("search matches words across the prompt and answer regardless of case or order", () => {
  const T = loadTheory();
  const result = T.search("  CONSUME\tclosing  ");
  assert.ok(result.some(item => item.q.includes("closing") && item.a.includes("consume")));
  assert.deepEqual(result, T.search("closing consume"));
  assert.equal(T.search("consume nonexistentword").length, 0);
});

test("clearing a search preserves the category until the filter is reset", () => {
  const T = loadTheory();
  for (const [cat] of T.categories) {
    const expected = T.list.filter(item => item.cat === cat);
    assert.deepEqual(T.search("  ", cat), expected);
  }
  assert.ok(T.search("consume", "L8").length);
  assert.equal(T.search("consume", "L7").length, 0);
  assert.deepEqual(T.search(""), T.list);
});

test("page script parses and the page is self-contained", () => {
  const script = html.slice(html.indexOf("<script>") + 8, html.lastIndexOf("</script>"));
  new vm.Script(script);
  assert.doesNotMatch(html, /<script\s+src|<link\s|https?:\/\//i);
  assert.doesNotMatch(script, /\binnerHTML\b|\beval\(|new Function\(/);
});

test("dist is up to date", () => {
  assert.ok(fs.existsSync(distFile), "run node build.mjs");
  assert.equal(fs.readFileSync(distFile, "utf8").replace(/\r\n/g, "\n"), html, "run node build.mjs");
});

console.log(failed ? failed + " failure(s)" : "all passed");
process.exit(failed ? 1 : 0);
