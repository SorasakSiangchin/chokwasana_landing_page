"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import ProjectLightbox from "@/app/_components/landing/ProjectLightbox";
import type { GalleryItem } from "@/app/_components/landing/project-gallery-data";

const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";

const arrowClassName =
  "absolute top-1/2 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-surface/90 text-ink shadow-sm transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong disabled:opacity-0 motion-reduce:transition-none md:flex";

export default function ProductGallery({ items }: { items: GalleryItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const hasMany = items.length > 1;

  // Keep the active thumbnail in view; move the strip only, not the page.
  useEffect(() => {
    const strip = thumbsRef.current;
    const thumb = strip?.children[index] as HTMLElement | undefined;
    if (!strip || !thumb) return;
    strip.scrollTo({
      left: thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2,
      behavior: scrollBehavior(),
    });
  }, [index]);

  function show(target: number) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: target * track.clientWidth, behavior: scrollBehavior() });
  }

  return (
    <div className="min-w-0">
      <div className="relative -mx-5 sm:mx-0">
        <div
          ref={trackRef}
          onScroll={(event) => {
            const track = event.currentTarget;
            setIndex(Math.round(track.scrollLeft / track.clientWidth));
          }}
          className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] sm:rounded-2xl [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, slide) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setOpenIndex(slide)}
              aria-haspopup="dialog"
              aria-label={`ขยาย${item.alt}`}
              className="relative aspect-[4/5] w-full shrink-0 snap-center bg-placeholder focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white md:aspect-square"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 560px, (min-width: 768px) 58vw, 100vw"
                loading={slide === 0 ? "eager" : "lazy"}
                fetchPriority={slide === 0 ? "high" : "auto"}
                draggable={false}
                className="object-cover"
              />
            </button>
          ))}
        </div>

        {hasMany && (
          <>
            <p
              data-counter=""
              className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-ink-deep/55 px-3 py-1 text-xs tabular-nums text-white backdrop-blur-sm"
            >
              <span className="sr-only">รูปที่ </span>
              {index + 1} / {items.length}
            </p>
            <button
              type="button"
              onClick={() => show(index - 1)}
              disabled={index === 0}
              aria-label="รูปก่อนหน้า"
              className={`${arrowClassName} left-3`}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => show(index + 1)}
              disabled={index === items.length - 1}
              aria-label="รูปถัดไป"
              className={`${arrowClassName} right-3`}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {hasMany && (
        <div
          ref={thumbsRef}
          role="group"
          aria-label="เลือกรูป"
          className="relative mt-2 flex gap-2 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, slide) => (
            <button
              key={item.id}
              type="button"
              onClick={() => show(slide)}
              aria-label={`ดูรูปที่ ${slide + 1}`}
              aria-current={slide === index}
              className={`relative size-16 shrink-0 overflow-hidden rounded-lg border-2 bg-placeholder transition focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white motion-reduce:transition-none ${
                slide === index ? "border-ink" : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <Image src={item.image} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {openIndex !== null && (
        <ProjectLightbox
          items={items}
          initialIndex={openIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </div>
  );
}
