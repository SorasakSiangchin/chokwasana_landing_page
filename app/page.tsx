import type { Metadata } from "next";
import JsonLd from "./_components/JsonLd";
import { gardenStoreJsonLd, siteUrl } from "./lib/seo";
import { contact, contactMethods, shop } from "./site-data";
import MinimalLanding from "./minimal-landing";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const href = (id: string) => contactMethods.find((method) => method.id === id)?.href ?? "";

  return (
    <>
      <JsonLd
        data={gardenStoreJsonLd(siteUrl, {
          name: shop.name,
          address: shop.address,
          telephones: [contact.phone_1_tel, contact.phone_2_tel],
          opens: shop.opens,
          closes: shop.closes,
          image: "/og-image.jpg",
          sameAs: [href("facebook")],
        })}
      />
      <MinimalLanding />
    </>
  );
}
