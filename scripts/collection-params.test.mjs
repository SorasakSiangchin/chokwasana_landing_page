import assert from "node:assert/strict";
import test from "node:test";
import { collectionSearch, readCollectionParams } from "../app/lib/collection-params.ts";

const categories = ["หินกาบ", "หินฟองน้ำ หรือหินมอส"];
const items = [
  ...Array.from({ length: 8 }, () => ({ category: "หินกาบ" })),
  { category: "หินฟองน้ำ หรือหินมอส" },
];
const read = (query) => readCollectionParams(new URLSearchParams(query), categories, items, 6);

test("no params means all categories, first page", () => {
  assert.deepEqual(read(""), { category: null, page: 1 });
});

test("category and page are read from the URL", () => {
  assert.deepEqual(read("category=หินกาบ&page=2"), { category: "หินกาบ", page: 2 });
});

test("an unknown category falls back to all", () => {
  assert.deepEqual(read("category=xyz"), { category: null, page: 1 });
});

test("a bad or out of range page is kept inside the results", () => {
  for (const page of ["abc", "0", "-3", "1.5"]) {
    assert.equal(read(`page=${page}`).page, 1, page);
  }
  assert.equal(read("page=99").page, 2);
  assert.equal(read("category=หินฟองน้ำ หรือหินมอส&page=2").page, 1);
});

test("the query string round-trips and stays empty for the default view", () => {
  assert.equal(collectionSearch(null, 1), "");
  const query = collectionSearch("หินฟองน้ำ หรือหินมอส", 1);
  assert.deepEqual(read(query), { category: "หินฟองน้ำ หรือหินมอส", page: 1 });
  assert.deepEqual(read(collectionSearch("หินกาบ", 2)), { category: "หินกาบ", page: 2 });
});

test("a search term is kept in the query string next to the page", () => {
  const params = new URLSearchParams(collectionSearch(null, 2, "สีดำ & ขาว"));
  assert.equal(params.get("q"), "สีดำ & ขาว");
  assert.equal(params.get("page"), "2");
  assert.equal(params.get("category"), null);
  assert.equal(collectionSearch(null, 1, ""), "");
});
