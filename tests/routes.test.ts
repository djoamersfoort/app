import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { decodeParam, encodeParam, numberParam, param } from "../src/routes";

describe("route parameter helpers", () => {
  it("round-trips JSON route parameters", () => {
    const value = { id: 42, title: "Summer camp" };

    assert.deepEqual(decodeParam(encodeParam(value)), value);
  });

  it("uses the first value when a route parameter is an array", () => {
    assert.deepEqual(decodeParam([encodeParam({ id: 7 }), "ignored"]), {
      id: 7,
    });
    assert.equal(param(["first", "second"]), "first");
  });

  it("returns null for missing or malformed JSON parameters", () => {
    assert.equal(decodeParam(undefined), null);
    assert.equal(decodeParam(""), null);
    assert.equal(decodeParam("{broken"), null);
  });

  it("returns an empty string for a missing string parameter", () => {
    assert.equal(param(undefined), "");
  });

  it("parses integer parameters and uses the fallback for invalid values", () => {
    assert.equal(numberParam("42"), 42);
    assert.equal(numberParam(["7", "8"]), 7);
    assert.equal(numberParam("invalid", 3), 3);
    assert.equal(numberParam(undefined), 0);
  });
});
