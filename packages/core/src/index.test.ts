import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { scoreToSignal } from "./index.js";

describe("scoreToSignal", () => {
  it("maps null to unknown", () => {
    assert.equal(scoreToSignal(null), "unknown");
  });

  it("maps high scores to good", () => {
    assert.equal(scoreToSignal(0.85), "good");
  });

  it("maps low scores to critical", () => {
    assert.equal(scoreToSignal(0.2), "critical");
  });
});
