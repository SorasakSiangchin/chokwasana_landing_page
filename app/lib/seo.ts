// Pure helpers without path aliases, so `node --test` can import them.

/** A public http(s) origin, or undefined so no localhost URL is ever published. */
export function parseSiteUrl(value: string | undefined): string | undefined {
  try {
    const url = new URL((value ?? "").trim());
    if (!/^https?:$/.test(url.protocol)) return undefined;
    if (url.hostname === "localhost" || url.hostname === "127.0.0.1") return undefined;
    return url.origin;
  } catch {
    return undefined;
  }
}

/** Read at build time: rebuild after changing NEXT_PUBLIC_SITE_URL. */
export const siteUrl = parseSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const siteName = "โชควาสนา";

/** Next.js replaces `openGraph` as a whole, so every page spreads this. */
export const sharedOpenGraph = {
  type: "website" as const,
  siteName,
  locale: "th_TH",
  images: siteUrl
    ? [{ url: "/og-logo.jpg", width: 1200, height: 1200, alt: "ป้ายหินร้านโชควาสนา" }]
    : undefined,
};

export function productTitle(stone: {
  name: string;
  category: string;
  description: string;
}): string {
  const tone = stone.description.split(" · ")[1];
  return stone.name === stone.category && tone ? `${stone.name} ${tone}` : stone.name;
}

export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function breadcrumbJsonLd(
  base: string | undefined,
  items: readonly { name: string; path: string }[],
) {
  if (!base) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: new URL(path, base).href,
    })),
  };
}

export type ShopAddress = {
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
};

/** Google requires an address, so there is no data until the shop supplies one. */
export function gardenStoreJsonLd(
  base: string | undefined,
  shop: {
    name: string;
    address?: ShopAddress;
    telephones: string[];
    opens: string;
    closes: string;
    image: string;
    sameAs: string[];
  },
) {
  if (!base || !shop.address) return null;
  return {
    "@context": "https://schema.org",
    "@type": "GardenStore",
    name: shop.name,
    url: new URL("/", base).href,
    image: new URL(shop.image, base).href,
    telephone: shop.telephones.filter(Boolean),
    sameAs: shop.sameAs.filter(Boolean),
    address: { "@type": "PostalAddress", ...shop.address, addressCountry: "TH" },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: shop.opens,
      closes: shop.closes,
    },
  };
}

export function sitemapEntries(
  base: string | undefined,
  stones: readonly { id: string; category: string; images: string[] }[],
  categoryPages: Record<string, { slug: string }>,
) {
  if (!base) return [];
  const absolute = (path: string) => new URL(path, base).href;

  return [
    { url: absolute("/") },
    { url: absolute("/contact") },
    ...Object.entries(categoryPages).map(([category, { slug }]) => ({
      url: absolute(`/categories/${slug}`),
      images: stones
        .filter((stone) => stone.category === category)
        .map((stone) => absolute(stone.images[0])),
    })),
    ...stones.map((stone) => ({
      url: absolute(`/products/${stone.id}`),
      images: stone.images.map(absolute),
    })),
  ];
}
