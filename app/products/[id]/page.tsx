import { Clock, MessageCircle, MoveLeft, Phone, Truck } from "lucide-react";
import type { Metadata } from "next";
import { getImageProps } from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/app/_components/ProductCard";
import { collectionSearch } from "@/app/lib/collection-params";
import { relatedStones } from "@/app/lib/related-stones";
// Reads non-public env vars: keep this page a Server Component.
import { contactMethods, shop } from "@/app/site-data";
import { stones } from "@/src/data/stones";
import ProductGallery from "./ProductGallery";
import ShareButton from "./ShareButton";
import VideoShortcut from "./VideoShortcut";

const RELATED_COUNT = 4;
const VIDEO_ID = "video";

export const dynamicParams = false;

export function generateStaticParams() {
  return stones.map(({ id }) => ({ id }));
}

const findStone = (id: string) => stones.find((stone) => stone.id === id);

export async function generateMetadata({
  params,
}: PageProps<"/products/[id]">): Promise<Metadata> {
  const stone = findStone((await params).id);
  if (!stone) return {};

  const title = `${stone.name} | โชควาสนา`;
  const description = `${stone.category} · ${stone.description}`;
  return {
    title,
    description,
    openGraph: { title, description, images: [stone.images[0]] },
  };
}

const ctaClassName =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong motion-reduce:transition-none";

/** LINE first, then a call. Falls back to the contact page without LINE. */
function ContactButtons({ compactCall = false }: { compactCall?: boolean }) {
  const lineUrl = contactMethods.find(({ id }) => id === "line")?.href;
  const telUrl = contactMethods.find(({ id }) => id === "phone-1")?.href;
  const primary = `${ctaClassName} flex-1 bg-ink text-white hover:bg-accent-strong`;

  return (
    <>
      {lineUrl ? (
        <a href={lineUrl} target="_blank" rel="noopener noreferrer" className={primary}>
          <MessageCircle aria-hidden="true" size={18} /> สอบถามราคาทาง LINE
        </a>
      ) : (
        <Link href="/contact" className={primary}>
          สอบถามสินค้านี้
        </Link>
      )}
      {telUrl && (
        <a
          href={telUrl}
          aria-label="โทรหาร้าน"
          className={`${ctaClassName} shrink-0 border border-line-strong bg-surface text-ink hover:bg-sand ${
            compactCall ? "w-12 px-0!" : ""
          }`}
        >
          <Phone aria-hidden="true" size={18} />
          {!compactCall && "โทรหาร้าน"}
        </a>
      )}
    </>
  );
}

export default async function ProductPage({ params }: PageProps<"/products/[id]">) {
  const stone = findStone((await params).id);
  if (!stone) notFound();

  const items = stone.images.map((src, index) => ({
    id: src,
    image: src,
    alt: `${stone.name} รูปที่ ${index + 1}`,
    title: stone.name,
    detail: stone.description,
  }));
  const related = relatedStones(stones, stone.id, RELATED_COUNT);

  return (
    <div className="mx-auto max-w-5xl px-5 pt-1 sm:px-8 md:pb-20 lg:px-10 lg:pb-28">
      <div className="mb-1 flex items-center justify-between">
        <Link
          href={`/${collectionSearch(stone.category, 1)}#collection`}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-1 text-sm font-bold text-bronze focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong"
        >
          <MoveLeft aria-hidden="true" size={16} /> กลับไปดูหิน
        </Link>
        <ShareButton title={`${stone.name} | โชควาสนา`} />
      </div>

      <div className="grid gap-5 md:grid-cols-[3fr_2fr] md:gap-10">
        <ProductGallery key={stone.id} items={items} />

        <div className="md:sticky md:top-28 md:self-start">
          <p className="text-xs font-semibold tracking-[0.12em] text-accent-text">
            {stone.category}
          </p>
          <h1 className="mt-1 font-serif text-3xl leading-snug lg:text-4xl lg:leading-snug">
            {stone.name}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <ul aria-label="การใช้งานและลักษณะ" className="contents">
              {stone.description.split(" · ").map((tag) => (
                <li key={tag} className="rounded-full bg-sand px-3 py-1.5 text-sm text-ink-muted">
                  {tag}
                </li>
              ))}
            </ul>
            {stone.video && <VideoShortcut targetId={VIDEO_ID} />}
          </div>

          <div className="mt-6 hidden flex-col gap-3 md:flex">
            <ContactButtons />
          </div>

          <ul className="mt-6 space-y-3 border-t border-line pt-5 text-sm leading-6 text-ink-muted">
            <li className="flex gap-3">
              <Truck aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-accent-strong" />
              {shop.delivery}
            </li>
            <li className="flex gap-3">
              <Clock aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-accent-strong" />
              {shop.hours}
            </li>
          </ul>
        </div>
      </div>

      {stone.video && (
        <section
          id={VIDEO_ID}
          className="mt-12 scroll-mt-24 md:grid md:grid-cols-[2fr_3fr] md:items-center md:gap-10 lg:mt-16"
        >
          <div>
            <h2 className="font-serif text-2xl leading-relaxed">วิดีโอจากร้าน</h2>
            <p className="mt-1 text-sm leading-7 text-ink-muted">{stone.name}</p>
            <div className="mt-5 hidden max-w-xs flex-col gap-3 md:flex">
              <ContactButtons />
            </div>
          </div>
          {/* Height is capped on mobile so the controls clear the contact bar. */}
          <video
            controls
            playsInline
            preload="none"
            src={stone.video}
            // The optimised cover, so the raw multi-MB photo is never fetched.
            poster={
              getImageProps({ src: stone.images[0], alt: "", width: 360, height: 640 })
                .props.src
            }
            className="mx-auto mt-4 block aspect-[9/16] h-[min(28rem,calc(100svh-18rem))] max-w-full rounded-2xl bg-ink-deep object-cover md:order-first md:mt-0 md:h-auto md:w-full md:max-w-xs"
          >
            วิดีโอนี้ไม่รองรับในเบราว์เซอร์ของคุณ
          </video>
        </section>
      )}

      <section className="mt-12 pb-10 md:pb-0 lg:mt-16">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-serif text-2xl leading-relaxed">ดูหินอื่นต่อ</h2>
          <Link
            href="/#collection"
            className="inline-flex min-h-11 shrink-0 items-center text-sm font-bold text-bronze focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong"
          >
            ดูทั้งหมด
          </Link>
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-4 md:gap-x-4">
          {related.map((other) => (
            <li key={other.id}>
              <ProductCard
                stone={other}
                compact
                sizes="(min-width: 1024px) 230px, (min-width: 768px) 25vw, 50vw"
              />
            </li>
          ))}
        </ul>
      </section>

      {/* Last child, so it sticks to the screen and stops above the footer. */}
      <div className="sticky bottom-0 z-40 -mx-5 flex gap-3 border-t border-line bg-canvas/95 px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md sm:-mx-8 sm:px-8 md:hidden">
        <ContactButtons compactCall />
      </div>
    </div>
  );
}
