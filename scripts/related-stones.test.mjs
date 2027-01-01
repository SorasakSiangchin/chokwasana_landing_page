import assert from "node:assert/strict";
import test from "node:test";
import { relatedStones } from "../app/lib/related-stones.ts";

const list = [
  { id: "a1", category: "a" },
  { id: "a2", category: "a" },
  { id: "b1", category: "b" },
  { id: "c1", category: "c" },
  { id: "c2", category: "c" },
  { id: "c3", category: "c" },
];
const ids = (id, limit = 4) => relatedStones(list, id, limit).map((stone) => stone.id);

test("same category comes first, then the following stones, wrapping around", () => {
  assert.deepEqual(ids("c2"), ["c3", "c1", "a1", "a2"]);
});

test("a category with one stone still fills every slot", () => {
  assert.deepEqual(ids("b1"), ["c1", "c2", "c3", "a1"]);
});

test("never includes the current stone or repeats one", () => {
  for (const stone of list) {
    const related = ids(stone.id, 10);
    assert.equal(related.length, list.length - 1);
    assert.equal(new Set(related).size, related.length);
    assert.ok(!related.includes(stone.id));
  }
});

test("an unknown id yields nothing", () => {
  assert.deepEqual(ids("nope"), []);
});
