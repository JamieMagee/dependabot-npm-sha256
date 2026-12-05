const assert = require("node:assert/strict");
const test = require("node:test");
const isNumber = require("is-number");

test("is-number accepts numbers and rejects non-numeric strings", () => {
  assert.equal(isNumber(42), true);
  assert.equal(isNumber("hello"), false);
});
