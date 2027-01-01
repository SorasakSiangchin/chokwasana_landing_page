import assert from "node:assert/strict";
import test from "node:test";
import {
  breadcrumbJsonLd,
  gardenStoreJsonLd,
  parseSiteUrl,
  productTitle,
  serializeJsonLd,
  sitemapEntries,
} from "../app/lib/seo.ts";
import { categoryPages, stones } from "../src/data/stones.ts";

const shop = {
  name: "โชควาสนา",
  telephones: ["0800000000", ""],
  opens: "08:30",
  closes: "17:30",
  image: "/og-image.jpg",
  sameAs: ["https://www.facebook.com/example", ""],
};

test("the site URL is only accepted when it is a public http(s) address", () => {
  assert.equal(parseSiteUrl("https://example.com/"), "https://example.com");
  assert.equal(parseSiteUrl(" https://www.example.co.th "), "https://www.example.co.th");
  for (const value of [undefined, "", "example.com", "ftp://example.com", "http://localhost:3000", "http://127.0.0.1"]) {
    assert.equal(parseSiteUrl(value), undefined, String(value));
  }
});

test("JSON-LD cannot close its own script tag", () => {
  const out = serializeJsonLd({ name: "</script><script>alert(1)</script>" });
  assert.ok(!out.includes("<"));
  assert.equal(JSON.parse(out).name, "</script><script>alert(1)</script>");
});

test("the sitemap lists home, contact, every category and every stone", () => {
  const entries = sitemapEntries("https://example.com", stones, categoryPages);
  const urls = entries.map((entry) => entry.url);

  assert.equal(urls.length, 2 + Object.keys(categoryPages).length + stones.length);
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(urls.includes("https://example.com/"));
  assert.ok(urls.includes("https://example.com/contact"));
  assert.ok(urls.includes(`https://example.com/products/${stones[0].id}`));
  assert.ok(entries.every((entry) => !("lastModified" in entry)));
});

test("sitemap image URLs are percent encoded", () => {
  const images = sitemapEntries("https://example.com", stones, categoryPages).flatMap(
    (entry) => entry.images ?? [],
  );
  assert.ok(images.length > 0);
  assert.ok(images.every((url) => /^https:\/\/example\.com\/[!-~]+$/.test(url)));
});

test("there is no sitemap without a site URL", () => {
  assert.deepEqual(sitemapEntries(undefined, stones, categoryPages), []);
});

test("the shop is not described to Google without a full address", () => {
  assert.equal(gardenStoreJsonLd("https://example.com", shop), null);
});

test("with an address, the shop data drops empty values", () => {
  const address = {
    streetAddress: "1 หมู่ 1",
    addressLocality: "เมืองกาญจนบุรี",
    addressRegion: "กาญจนบุรี",
    postalCode: "71000",
  };
  const data = gardenStoreJsonLd("https://example.com", { ...shop, address });

  assert.equal(data["@type"], "GardenStore");
  assert.equal(data.url, "https://example.com/");
  assert.equal(data.image, "https://example.com/og-image.jpg");
  assert.deepEqual(data.telephone, ["0800000000"]);
  assert.deepEqual(data.sameAs, ["https://www.facebook.com/example"]);
  assert.equal(data.address.addressCountry, "TH");
  assert.equal(data.openingHoursSpecification.dayOfWeek.length, 7);
  assert.ok(!("geo" in data));
});

test("breadcrumbs use absolute URLs, and are skipped without a site URL", () => {
  const items = [
    { name: "หน้าแรก", path: "/" },
    { name: "หินกาบ", path: "/categories/hin-kab" },
  ];
  const data = breadcrumbJsonLd("https://example.com", items);

  assert.deepEqual(
    data.itemListElement.map(({ position, item }) => [position, item]),
    [
      [1, "https://example.com/"],
      [2, "https://example.com/categories/hin-kab"],
    ],
  );
  assert.equal(breadcrumbJsonLd(undefined, items), null);
});

test("a stone named like its category gets its tone in the page title", () => {
  const description = "โรยสวน โรยทางเดิน · น้ำตาลคละสี";
  assert.equal(
    productTitle({ name: "หินกรวด", category: "หินกรวด", description }),
    "หินกรวด น้ำตาลคละสี",
  );
  assert.equal(
    productTitle({ name: "หินกาบดำ", category: "หินกาบ", description }),
    "หินกาบดำ",
  );
});
