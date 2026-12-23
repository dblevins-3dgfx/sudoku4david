import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { formatBuildVersion, formatVersion, shortSha } from "./version";

describe("App version formatting", () => {
  it("prefixes a plain version with v and leaves an existing v alone", () => {
    assert.equal(formatVersion("0.1.1"), "v0.1.1");
    assert.equal(formatVersion(" 1.2.3 "), "v1.2.3");
    assert.equal(formatVersion("v0.1.1"), "v0.1.1");
    assert.equal(formatVersion(""), "");
    assert.equal(formatVersion("   "), "");
  });

  it("shortens a hex commit hash to seven lowercase characters and ignores junk", () => {
    assert.equal(shortSha("d1e53589abcdef0123456789abcdef0123456789"), "d1e5358");
    assert.equal(shortSha("D1E5358"), "d1e5358");
    assert.equal(shortSha("  a1b2c3d  "), "a1b2c3d");
    assert.equal(shortSha("abc"), "");
    assert.equal(shortSha("not-a-sha"), "");
    assert.equal(shortSha(undefined), "");
  });

  it("joins version and short commit hash cleanly when either or both are present", () => {
    assert.equal(formatBuildVersion("0.1.1", "d1e53589abcdef"), "v0.1.1 (d1e5358)");
    assert.equal(formatBuildVersion("0.1.1", ""), "v0.1.1");
    assert.equal(formatBuildVersion("0.1.1"), "v0.1.1");
    assert.equal(formatBuildVersion("", "d1e53589abcdef"), "(d1e5358)");
    assert.equal(formatBuildVersion("", ""), "");
  });
});
