// Per-defendant "Plaintiff Profit per Unit" (no database).
const test = require("node:test");
const assert = require("node:assert/strict");
const { parseProfitPerUnit } = require("../lib/defendant-profit");

test("leaving the figure out of a save changes nothing", () => {
  assert.deepEqual(parseProfitPerUnit(undefined), { change: false, amount: null });
});

test("a typed figure is accepted, including cents and 0", () => {
  assert.deepEqual(parseProfitPerUnit(12.5), { change: true, amount: 12.5 });
  assert.deepEqual(parseProfitPerUnit("19.99"), { change: true, amount: 19.99 });
  assert.deepEqual(parseProfitPerUnit(0), { change: true, amount: 0 });
});

test("a cleared box goes back to the case figure", () => {
  for (const empty of [null, "", "  "]) {
    assert.deepEqual(parseProfitPerUnit(empty), { change: true, amount: null });
  }
});

test("anything that is not an amount of 0 or more is refused", () => {
  for (const bad of [-1, "abc", "1,000", "$5", 1e12, NaN, Infinity, true, [], {}]) {
    assert.ok(parseProfitPerUnit(bad).error, `expected ${String(bad)} to be refused`);
  }
});
