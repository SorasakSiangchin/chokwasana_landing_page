import assert from "node:assert/strict";
import test from "node:test";
import { pickActiveSection } from "../app/_components/pickActiveSection.ts";

const ids = ["collection", "location", "contact"];

test("returns null when nothing intersects and page is not at bottom", () => {
  assert.equal(pickActiveSection(ids, new Set(), false), null);
});

test("returns the first id (priority order) that intersects", () => {
  assert.equal(pickActiveSection(ids, new Set(["contact", "location"]), false), "location");
});

test("at page bottom the last section wins even if the band shows an earlier one", () => {
  assert.equal(pickActiveSection(ids, new Set(["location"]), true), "contact");
});

test("at page bottom with nothing intersecting the last section is active", () => {
  assert.equal(pickActiveSection(ids, new Set(), true), "contact");
});

test("empty id list yields null even at bottom", () => {
  assert.equal(pickActiveSection([], new Set(), true), null);
});
