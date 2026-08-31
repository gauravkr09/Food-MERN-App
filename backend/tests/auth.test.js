const test = require("node:test");
const assert = require("node:assert/strict");
const jwt = require("jsonwebtoken");
const authMiddleware = require("../middleware/auth");
const adminMiddleware = require("../middleware/admin");

process.env.JWT_SECRET = "rasoii-test-secret-at-least-sixteen-characters";

const createResponse = () => {
  return {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
};

test("authentication rejects requests without a token", () => {
  const request = { headers: {} };
  const response = createResponse();
  authMiddleware(request, response, () => assert.fail("next should not be called"));
  assert.equal(response.statusCode, 401);
  assert.equal(response.body.success, false);
});

test("authentication accepts a Bearer token and exposes the user", () => {
  const token = jwt.sign({ id: "user-123", role: "admin" }, process.env.JWT_SECRET);
  const request = { headers: { authorization: "Bearer " + token } };
  const response = createResponse();
  let nextCalled = false;
  authMiddleware(request, response, () => {
    nextCalled = true;
  });
  assert.equal(nextCalled, true);
  assert.deepEqual(request.user, { id: "user-123", role: "admin" });
});

test("admin authorization blocks ordinary users", () => {
  const request = { user: { id: "user-123", role: "user" } };
  const response = createResponse();
  adminMiddleware(request, response, () => assert.fail("next should not be called"));
  assert.equal(response.statusCode, 403);
});
