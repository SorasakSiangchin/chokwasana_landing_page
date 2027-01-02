"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";
import {
  collectionSearch,
  readCollectionParams,
} from "@/app/lib/collection-params";
import { searchStones } from "@/app/lib/search-stones";
import {
  categoryPages,
  stoneCategories,
  stones,
  type Stone,
  type StoneCategory,
} from "@/src/data/stones";
import ProductCard from "../ProductCard";

const PRODUCTS_PER_PAGE = 6;
const CATEGORY_OPTIONS: (StoneCategory | null)[] = [null, ...stoneCategories];

// The view lives in the URL, so Back from a product page returns to it.
function showInUrl(
  category: StoneCategory | null,
  page: number,
  query = "",
) {
  const { pathname, hash } = window.location;
  window.history.replaceState(
    null,
    "",
    `${pathname}${collectionSearch(category, page, query)}${hash}`,
  );
}

// categoryPages.description is left out: it names the other stones in the
// category, so almost everything there would match.
const searchText = (stone: Stone) =>
  [
    stone.name,
    stone.category,
    stone.description,
    categoryPages[stone.category].heading,
  ].join(" ");

// With a hash such as #collection, Back would jump to that anchor instead of
// restoring the scroll position, so drop it before leaving the page.
function dropHash() {
  const { pathname, search, hash } = window.location;
  if (hash) window.history.replaceState(null, "", `${pathname}${search}`);
}

export default function CollectionSection() {
  // The fallback is the default view, so the static HTML already has products.
  return (
    <Suspense fallback={<CollectionView search={new URLSearchParams()} />}>
      <CollectionFromUrl />
    </Suspense>
  );
}

function CollectionFromUrl() {
  return <CollectionView search={useSearchParams()} />;
}

// ScrollReveal may mutate [data-reveal] before this Suspense boundary hydrates,
// hence suppressHydrationWarning on those elements.
function CollectionView({
  search,
}: {
  search: { get(name: string): string | null };
}) {
  const query = search.get("q")?.trim() ?? "";
  const matches = searchStones(stones, query, searchText);
  const { category: selectedCategory, page: currentPage } = readCollectionParams(
    search,
    stoneCategories,
    matches,
    PRODUCTS_PER_PAGE,
  );
  const tabsRef = useRef<HTMLDivElement>(null);

  // A restored tab may be off screen; move the strip only, not the page.
  useEffect(() => {
    const strip = tabsRef.current;
    const tab = strip?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (strip && tab) {
      strip.scrollLeft = tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2;
    }
  }, [selectedCategory]);

  const activeProducts = selectedCategory
    ? matches.filter((stone) => stone.category === selectedCategory)
    : matches;
  const pageCount = Math.ceil(activeProducts.length / PRODUCTS_PER_PAGE);
  const pageStart = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const visibleProducts = activeProducts.slice(
    pageStart,
    pageStart + PRODUCTS_PER_PAGE,
  );
  const visiblePageNumbers = Array.from(
    { length: pageCount },
    (_, index) => index + 1,
  ).filter((page) => Math.abs(page - currentPage) <= 1);

  function selectCategory(
    category: StoneCategory | null,
    button: HTMLButtonElement,
  ) {
    button.scrollIntoView({ inline: "center", block: "nearest" });
    showInUrl(selectedCategory === category ? null : category, 1);
  }

  function clearSearch() {
    showInUrl(null, 1);
    // The button that was pressed goes away, so keep focus in the section.
    tabsRef.current?.querySelector("button")?.focus({ preventScroll: true });
  }

  return (
    <section id="collection" className="scroll-mt-24 bg-linear-to-b from-champagne from-60% to-canvas">
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-12 text-ink sm:px-8 sm:pt-16 lg:px-10 lg:pb-28 lg:pt-20">
        <div
          data-reveal=""
          suppressHydrationWarning
          className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
        >
          <h2 className="font-serif text-[2.75rem] leading-[1.3] sm:text-6xl sm:leading-[1.3] lg:text-7xl lg:leading-[1.3]">
            <span className="block font-light">เลือกหิน</span>
            <span className="block text-bronze">ให้เข้ากับพื้นที่</span>
          </h2>
          <p className="max-w-xs text-sm leading-7 text-ink-soft sm:pb-3">
            ดูเนื้อสัมผัส สี และขนาดที่เหมาะกับงานของคุณ
          </p>
        </div>
        {/* #region ประเภทของหิน */}
        <div
          ref={tabsRef}
          data-reveal=""
          suppressHydrationWarning
          className="relative -mx-5 mt-8 flex gap-6 overflow-x-auto border-b border-bronze/20 pl-5 pr-12 [mask-image:linear-gradient(to_right,#000_calc(100%-3rem),transparent)] [scrollbar-width:none] motion-safe:scroll-smooth sm:mx-0 sm:mt-12 sm:flex-wrap sm:gap-x-8 sm:overflow-visible sm:px-0 sm:[mask-image:none] [&::-webkit-scrollbar]:hidden"
          role="group"
          aria-label="เลือกหมวดหมู่สินค้า"
        >
          {CATEGORY_OPTIONS.map((category) => (
            <button
              key={category ?? "all"}
              type="button"
              aria-pressed={selectedCategory === category}
              onClick={(event) =>
                selectCategory(category, event.currentTarget)
              }
              className={`min-h-11 shrink-0 whitespace-nowrap border-b px-1 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-bronze motion-reduce:transition-none ${
                selectedCategory === category
                  ? "border-bronze font-semibold text-ink"
                  : "border-transparent text-ink-soft hover:text-ink"
              }`}
            >
              {category ?? "ทั้งหมด"}
            </button>
          ))}
        </div>
        {/* #endregion */}

        {query && activeProducts.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4">
            <p role="status" className="min-w-0 text-sm leading-7 [overflow-wrap:anywhere]">
              ผลการค้นหา “{query}” {activeProducts.length} รายการ
            </p>
            <button
              type="button"
              onClick={clearSearch}
              className="min-h-11 shrink-0 text-sm font-semibold text-bronze underline underline-offset-4 hover:text-ink focus-visible:outline-2 focus-visible:outline-bronze"
            >
              ล้างการค้นหา
            </button>
          </div>
        )}

        {activeProducts.length === 0 && (
          <div
            data-reveal=""
            suppressHydrationWarning
            className="flex flex-col items-center px-4 pt-16 text-center sm:pt-24"
            role="status"
          >
            <span aria-hidden="true" className="h-px w-16 bg-bronze/70" />
            <p className="mt-8 max-w-full font-serif text-2xl leading-relaxed [overflow-wrap:anywhere] sm:text-3xl">
              {query
                ? `ไม่พบสินค้าที่ตรงกับ “${query}”`
                : selectedCategory
                  ? "ยังไม่มีสินค้าในหมวดหมู่นี้"
                  : "ยังไม่มีสินค้าให้แสดง"}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-7 text-ink-soft">
              {query
                ? "ลองใช้คำสั้นลง หรือสอบถามร้านโดยตรง"
                : "สอบถามรายการหินที่มีตอนนี้ได้จากร้านโดยตรง"}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {query && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="min-h-12 rounded-full border border-bronze/30 px-8 text-sm font-semibold text-ink transition-colors hover:border-bronze focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
                >
                  ดูสินค้าทั้งหมด
                </button>
              )}
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-8 text-sm font-semibold text-white transition-colors hover:bg-accent-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
              >
                สอบถามสินค้า
              </Link>
            </div>
          </div>
        )}

        {activeProducts.length > 0 && (
          <>
            <div className="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14">
              {visibleProducts.map((product) => (
                <article key={product.id} data-reveal="" suppressHydrationWarning>
                  <ProductCard
                    stone={product}
                    sizes="(min-width: 1280px) 390px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    onClick={dropHash}
                  />
                </article>
              ))}
            </div>
            {pageCount > 1 && (
              <nav
                data-reveal=""
                suppressHydrationWarning
                className="mt-14 flex items-center justify-center gap-2"
                aria-label="แบ่งหน้าสินค้า"
              >
                <button
                  type="button"
                  onClick={() => showInUrl(selectedCategory, currentPage - 1, query)}
                  disabled={currentPage === 1}
                  aria-label="หน้าก่อนหน้า"
                  className="flex size-11 items-center justify-center rounded-full border border-bronze/30 text-ink transition hover:border-bronze disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                >
                  <ChevronLeft size={17} aria-hidden="true" />
                </button>
                {visiblePageNumbers.map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => showInUrl(selectedCategory, page, query)}
                    aria-current={currentPage === page ? "page" : undefined}
                    aria-label={`หน้าที่ ${page}`}
                    className={`h-11 min-w-11 rounded-full border px-3 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze ${
                      currentPage === page
                        ? "border-ink bg-ink text-white"
                        : "border-bronze/30 text-ink hover:border-bronze"
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <span className="px-1 text-sm text-ink-soft" aria-hidden="true">
                  / {pageCount}
                </span>
                <button
                  type="button"
                  onClick={() => showInUrl(selectedCategory, currentPage + 1, query)}
                  disabled={currentPage === pageCount}
                  aria-label="หน้าถัดไป"
                  className="flex size-11 items-center justify-center rounded-full border border-bronze/30 text-ink transition hover:border-bronze disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                >
                  <ChevronRight size={17} aria-hidden="true" />
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </section>
  );
}
