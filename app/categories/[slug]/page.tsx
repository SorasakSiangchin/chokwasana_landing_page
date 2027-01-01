import { MoveLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactButtons from "@/app/_components/ContactButtons";
import JsonLd from "@/app/_components/JsonLd";
import ProductCard from "@/app/_components/ProductCard";
import { breadcrumbJsonLd, sharedOpenGraph, siteName, siteUrl } from "@/app/lib/seo";
import { categoryPages, stoneCategories, stones } from "@/src/data/stones";

export const dynamicParams = false;

export function generateStaticParams() {
  return stoneCategories.map((category) => ({ slug: categoryPages[category].slug }));
}

const findCategory = (slug: string) =>
  stoneCategories.find((category) => categoryPages[category].slug === slug);

export async function generateMetadata({
  params,
}: PageProps<"/categories/[slug]">): Promise<Metadata> {
  const category = findCategory((await params).slug);
  if (!category) return {};

  const { slug, heading, description } = categoryPages[category];
  const url = `/categories/${slug}`;
  return {
    title: heading,
    description,
    alternates: { canonical: url },
    openGraph: { ...sharedOpenGraph, url, title: `${heading} | ${siteName}`, description },
  };
}

export default async function CategoryPage({ params }: PageProps<"/categories/[slug]">) {
  const category = findCategory((await params).slug);
  if (!category) notFound();

  const { slug, heading, intro, uses } = categoryPages[category];
  const products = stones.filter((stone) => stone.category === category);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-16 pt-1 sm:px-8 lg:px-10">
      <JsonLd
        data={breadcrumbJsonLd(siteUrl, [
          { name: "หน้าแรก", path: "/" },
          { name: category, path: `/categories/${slug}` },
        ])}
      />
      <Link
        href="/#collection"
        className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-1 text-sm font-bold text-bronze focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong"
      >
        <MoveLeft aria-hidden="true" size={16} /> ดูหินทั้งหมด
      </Link>

      <p className="mt-4 text-xs font-semibold tracking-[0.12em] text-accent-text">{category}</p>
      <h1 className="mt-1 text-balance font-serif text-3xl leading-snug sm:text-4xl sm:leading-snug">
        {heading}
      </h1>
      <p className="mt-3 max-w-xl text-sm leading-7 text-ink-muted">{intro}</p>
      <ul aria-label="การใช้งาน" className="mt-3 flex flex-wrap gap-2">
        {uses.map((use) => (
          <li key={use} className="rounded-full bg-sand px-3 py-1.5 text-sm text-ink-muted">
            {use}
          </li>
        ))}
      </ul>

      <h2 className="sr-only">รายการ{category}</h2>
      <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-3 lg:gap-x-8">
        {products.map((stone) => (
          <li key={stone.id}>
            <ProductCard
              stone={stone}
              compact
              sizes="(min-width: 1280px) 390px, (min-width: 1024px) 33vw, 50vw"
            />
          </li>
        ))}
      </ul>

      <div className="mt-10 flex max-w-md flex-col gap-3 sm:flex-row">
        <ContactButtons />
      </div>
    </div>
  );
}
