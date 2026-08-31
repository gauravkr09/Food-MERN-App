const test = require("node:test");
const assert = require("node:assert/strict");
const {
  getMissingAddressFields,
  isValidEmail,
  normalizeAddress,
} = require("../utils/orderHelpers");

test("normalizes delivery address values", () => {
  const address = normalizeAddress({ firstName: "  Gaurav  ", zipcode: 411001 });
  assert.equal(address.firstName, "Gaurav");
  assert.equal(address.zipcode, "411001");
});

test("reports missing delivery fields", () => {
  const missing = getMissingAddressFields({ firstName: "Gaurav" });
  assert.equal(missing.includes("firstName"), false);
  assert.equal(missing.includes("street"), true);
});

test("validates normal email addresses", () => {
  assert.equal(isValidEmail("gaurav@example.com"), true);
  assert.equal(isValidEmail("not-an-email"), false);
});
