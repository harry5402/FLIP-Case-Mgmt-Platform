// "# of Defendants" on the litigation docket (stubbed database, no real data).
const test = require("node:test");
const assert = require("node:assert/strict");
const { parseDefendantCount, saveDefendantCount } = require("../lib/defendant-count");

test("leaving the count out of a save changes nothing", () => {
  assert.deepEqual(parseDefendantCount(undefined), { change: false });
});

test("a typed number is accepted, including 0", () => {
  assert.deepEqual(parseDefendantCount(1), { change: true, count: 1 });
  assert.deepEqual(parseDefendantCount("13"), { change: true, count: 13 });
  assert.deepEqual(parseDefendantCount(0), { change: true, count: 0 });
});

test("a cleared box goes back to the automatic count", () => {
  assert.deepEqual(parseDefendantCount(null), { change: true, count: null });
  assert.deepEqual(parseDefendantCount(""), { change: true, count: null });
});

test("anything that is not a whole number of 0 or more is refused", () => {
  for (const bad of [-1, 1.5, "abc", " x", 1e12, true, [], {}, NaN]) {
    assert.ok(parseDefendantCount(bad).error, `expected ${String(bad)} to be refused`);
  }
});

test("saving only touches the stored count for that case, never defendants", async () => {
  const calls = [];
  const query = async (text, params) => calls.push({ text, params });
  await saveDefendantCount(query, "case-1", 1);
  await saveDefendantCount(query, "case-1", null);
  assert.equal(calls.length, 2);
  assert.match(calls[0].text, /INSERT INTO litigation_case_state/);
  assert.deepEqual(calls[0].params, ["case-1", 1]);
  assert.match(calls[1].text, /docket_defendant_count = NULL WHERE case_id = \$1/);
  assert.deepEqual(calls[1].params, ["case-1"]);
  for (const call of calls) assert.doesNotMatch(call.text, /DELETE|(INTO|UPDATE|FROM) defendants/i);
});
