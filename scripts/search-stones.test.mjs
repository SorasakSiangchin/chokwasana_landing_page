import assert from "node:assert/strict";
import test from "node:test";
import { searchStones } from "../app/lib/search-stones.ts";

const items = [
  { id: "kab-dam", text: "หินกาบดำ หินกาบ ปูทางเดิน กรุผนัง · แผ่นสีเทาดำ" },
  { id: "show-dam", text: "หินโชว์ (สีดำ) หินโชว์ ตั้งโชว์ในสวน · สีดำลายขาว" },
  { id: "kon-khao", text: "หินก้อนธรรมชาติ (สีขาว) หินอื่นๆ ตกแต่งสวน · สีขาว" },
  { id: "granite-klom", text: "หินแกรนิต (กลม) หินแกรนิต จัดสวน ตั้งโชว์ · ก้อนมนสีน้ำตาลเทา" },
  { id: "nam-tok", text: "หินน้ำตก หินน้ำตก จัดน้ำตก ตกแต่งสวน · Garden Waterfall" },
];
const search = (query) => searchStones(items, query, (item) => item.text).map(({ id }) => id);

test("finds an item when the typed words are not contiguous in its text", () => {
  assert.deepEqual(search("หินกาบสีดำ"), ["kab-dam"]);
  assert.deepEqual(search("แกรนิตกลม"), ["granite-klom"]);
});

test("every word has to match", () => {
  assert.deepEqual(search("แกรนิตสีขาว"), []);
});

test("items containing the whole phrase come first", () => {
  assert.deepEqual(search("สีขาว"), ["kon-khao", "show-dam"]);
});

test("ignores case and surrounding spaces", () => {
  assert.deepEqual(search("  WATERFALL "), ["nam-tok"]);
});

test("matches either form of sara am", () => {
  assert.deepEqual(search("น\u0e49\u0e4d\u0e32ตก"), ["nam-tok"]);
  assert.deepEqual(search("น\u0e49\u0e33ตก"), ["nam-tok"]);
});

test("punctuation alone does not match everything", () => {
  assert.deepEqual(search("???"), []);
});

test("a blank query returns every item", () => {
  assert.equal(search("   ").length, items.length);
});

test("an unrelated word returns nothing", () => {
  assert.deepEqual(search("กระเบื้อง"), []);
});

test("splits on spaces when Intl.Segmenter is missing", (context) => {
  const { Segmenter } = Intl;
  context.after(() => {
    Intl.Segmenter = Segmenter;
  });
  Intl.Segmenter = undefined;
  assert.deepEqual(search("กาบ ดำ"), ["kab-dam"]);
});
