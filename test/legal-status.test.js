// The Legal Status dropdown is written out on both the defendant and group pages; they must match,
// or a status saved on one page would show (and could be re-saved) as "Active" on the other.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const readStatuses = (file) => {
  const source = fs.readFileSync(path.join(__dirname, "..", "public", file), "utf8");
  const match = source.match(/<select name="legalStatus">\s*\$\{(\[[^\]]*\])\.map/);
  assert.ok(match, `Legal Status list not found in ${file}`);
  return JSON.parse(match[1]);
};

test("defendant and group pages offer the same legal statuses", () => {
  const statuses = readStatuses("defendant.js");
  assert.deepEqual(readStatuses("group.js"), statuses);
  assert.equal(new Set(statuses).size, statuses.length);
  assert.ok(statuses.includes("Negotiating Licensing Agreement"));
});
