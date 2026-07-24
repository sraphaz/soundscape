import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { app } from "./index.js";

describe("API", () => {
  it("GET /v1/health", async () => {
    const res = await app.request("/v1/health");
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, "ok");
  });

  it("GET /v1/points returns seed data", async () => {
    const res = await app.request("/v1/points");
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.ok(body.count >= 1);
  });

  it("GET /v1/health-map returns cells", async () => {
    const res = await app.request("/v1/health-map");
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.ok(Array.isArray(body.cells));
  });
});
