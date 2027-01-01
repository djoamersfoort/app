import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { availabilityLabel } from "../src/components/register/slot-status";

describe("registration slot availability label", () => {
  it("shows closed instead of full when a closed slot has no places left", () => {
    assert.equal(
      availabilityLabel({ closed: true, available: 0, taken: 12 }),
      "Gesloten",
    );
  });

  it("shows full for an open slot with no places left", () => {
    assert.equal(
      availabilityLabel({ closed: false, available: 0, taken: 12 }),
      "Vol",
    );
  });

  it("shows the number of free places for an open slot", () => {
    assert.equal(
      availabilityLabel({ closed: false, available: 3, taken: 5 }),
      "3/8 vrij",
    );
  });
});
