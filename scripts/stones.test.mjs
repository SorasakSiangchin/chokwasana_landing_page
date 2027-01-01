import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { categoryPages, stoneCategories, stones } from "../src/data/stones.ts";

const publicDir = fileURLToPath(new URL("../public", import.meta.url));

const mediaOnDisk = readdirSync(join(publicDir, "products"), {
  recursive: true,
  withFileTypes: true,
})
  .filter((entry) => entry.isFile() && /\.(jpe?g|png|webp|avif|mp4)$/i.test(entry.name))
  .map((entry) => {
    const path = relative(publicDir, join(entry.parentPath, entry.name));
    return `/${path.split(sep).join("/")}`;
  });

const mediaOf = (stone) => [...stone.images, ...(stone.video ? [stone.video] : [])];
const coversOnDisk = mediaOnDisk.filter((path) => path.split("/").length === 4 && !path.endsWith(".mp4"));

test("every referenced file exists under public/", () => {
  const missing = stones.flatMap(mediaOf).filter((path) => !existsSync(join(publicDir, path)));
  assert.deepEqual(missing, []);
});

test("every file in public/products is used exactly once", () => {
  assert.deepEqual(stones.flatMap(mediaOf).sort(), [...mediaOnDisk].sort());
});

test("each cover file in a category folder is one product", () => {
  assert.deepEqual(stones.map((stone) => stone.images[0]).sort(), [...coversOnDisk].sort());
});

test("files sit in the folder of their stone's category", () => {
  const wrong = stones.flatMap((stone) =>
    mediaOf(stone).filter((path) => path.split("/")[2] !== stone.category),
  );
  assert.deepEqual(wrong, []);
});

test("videos are never listed as images", () => {
  assert.deepEqual(
    stones.flatMap((stone) => stone.images).filter((path) => path.endsWith(".mp4")),
    [],
  );
});

test("ids are unique and URL safe", () => {
  const ids = stones.map((stone) => stone.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(ids.filter((id) => !/^[a-z0-9-]+$/.test(id)), []);
});

test("every category has one page with a unique URL safe slug", () => {
  assert.deepEqual(Object.keys(categoryPages).sort(), [...stoneCategories].sort());
  const slugs = Object.values(categoryPages).map((page) => page.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  assert.deepEqual(slugs.filter((slug) => !/^[a-z0-9-]+$/.test(slug)), []);
});
