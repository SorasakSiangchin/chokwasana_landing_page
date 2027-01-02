import type { ShopAddress } from "./lib/seo";

export type Category = "garden" | "pebbles" | "paving" | "feature";

export const contact = {
  lineUrl: process.env.LINE_OA_URL ?? "",
  facebookUrl: process.env.FACEBOOK_PAGE_URL ?? "",
  tiktokUrl: process.env.CONTACT_TIKTOK_URL ?? "",
  phone_1: `(คุณเจียว) ${process.env.CONTACT_01 ?? ""}`,
  phone_1_tel: (process.env.CONTACT_01 ?? "").replace(/[^\d+]/g, ""),
  phone_2: `(คุณอร) ${process.env.CONTACT_02 ?? ""}`,
  phone_2_tel: (process.env.CONTACT_02 ?? "").replace(/[^\d+]/g, ""),
};

/** Name of the shop's pin on Google Maps, also used as the search for directions. */
const mapsName = "โชควาสนา หินจัดสวน กาญจนบุรี";

const opens = "08:30";
const closes = "17:30";

export const shop = {
  name: "โชควาสนา",
  /** Copy exactly from Google Business Profile; enables the shop structured data. */
  address: undefined as ShopAddress | undefined,
  opens,
  closes,
  mapsName,
  hours: `เปิดทุกวัน ${opens}–${closes} น.`,
  delivery: "จัดส่งทั่วประเทศ สอบถามค่าส่งก่อนสั่ง",
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsName)}`,
};

export type ContactMethod = {
  id: string;
  label: string;
  detail: string;
  href: string;
  icon: "phone" | "line" | "facebook" | "tiktok" | "email";
  external: boolean;
  value?: string;
  /** Who answers a phone number. */
  person?: string;
};

function isConfigured(value: string) {
  return value.length > 0 && !value.includes("YOUR_");
}

export const contactMethods: ContactMethod[] = [
  ...(contact.phone_1_tel
    ? [
        {
          id: "phone-1",
          label: "โทรศัพท์",
          detail: "คุณเจียว · เปิดทุกวัน 08:30–17:30 น.",
          href: `tel:${contact.phone_1_tel}`,
          icon: "phone" as const,
          external: false,
          value: contact.phone_1.replace(/^\(คุณเจียว\)\s*/, ""),
          person: "คุณเจียว",
        },
      ]
    : []),
  ...(contact.phone_2_tel
    ? [
        {
          id: "phone-2",
          label: "โทรศัพท์",
          detail: "คุณอร · เปิดทุกวัน 08:30–17:30 น.",
          href: `tel:${contact.phone_2_tel}`,
          icon: "phone" as const,
          external: false,
          value: contact.phone_2.replace(/^\(คุณอร\)\s*/, ""),
          person: "คุณอร",
        },
      ]
    : []),
  ...(isConfigured(contact.lineUrl)
    ? [
        {
          id: "line",
          label: "LINE",
          detail: "แชตเพื่อขอคำแนะนำ",
          href: contact.lineUrl,
          icon: "line" as const,
          external: true,
        },
      ]
    : []),
  ...(isConfigured(contact.facebookUrl)
    ? [
        {
          id: "facebook",
          label: "Facebook",
          detail: "ติดตามข่าวสารและผลงานของเรา",
          href: contact.facebookUrl,
          icon: "facebook" as const,
          external: true,
        },
      ]
    : []),
  // ...(isConfigured(contact.tiktokUrl)
  //   ? [
  //       {
  //         id: "tiktok",
  //         label: "TikTok",
  //         detail: "รับชมวิดีโอจากร้านโชควาสนา",
  //         href: contact.tiktokUrl,
  //         icon: "tiktok" as const,
  //         external: true,
  //       },
  //     ]
  //   : []),
];

export type Product = { name: string; detail: string; price: string; image: string; position: string };
export const products: Record<Category, Product[]> = {
  garden: [],
  pebbles: [],
  paving: [],
  feature: [],
};
