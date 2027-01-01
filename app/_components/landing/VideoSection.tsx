"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { resolveVideoSource } from "@/app/lib/video-source";
import { videoGalleryItems } from "./video-gallery-data";
import VideoLightbox, { type PlayableVideo } from "./VideoLightbox";

const videos: PlayableVideo[] = videoGalleryItems.flatMap((item) => {
  const source = resolveVideoSource(item.url);
  return source ? [{ ...item, source }] : [];
});

export default function VideoSection() {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);

  if (videos.length === 0) return null;

  // Three or more videos get a large first card, like the works section.
  const hasFeature = videos.length >= 3;

  function closePreview() {
    setPreviewIndex(null);
    requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  }

  return (
    <section
      id="videos"
      className="scroll-mt-24 border-y border-line bg-section"
    >
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div data-reveal="" className="mb-7 sm:mb-9">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-text">
            โชควาสนา
          </p>
          <h2 className="mt-3 text-balance font-serif text-4xl tracking-tighter text-ink sm:text-5xl">
            วิดีโอจากโชควาสนา
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-6 text-ink-muted">
            วิดีโอแนะนำร้าน ไอเดียจัดสวน และเรื่องราวเกี่ยวกับหินธรรมชาติ
          </p>
        </div>

        <ul
          className={`grid gap-x-2.5 gap-y-5 sm:gap-x-4 ${
            hasFeature
              ? "grid-cols-2 lg:grid-cols-3"
              : videos.length === 2
                ? "grid-cols-1 lg:grid-cols-2"
                : "mx-auto max-w-3xl grid-cols-1"
          }`}
        >
          {videos.map((video, index) => {
            const isFeatured = hasFeature && index === 0;
            const isLarge = isFeatured || !hasFeature;
            // A lone card on the last row of the two-column grid fills the row.
            const fillsRow =
              hasFeature &&
              index > 0 &&
              index === videos.length - 1 &&
              index % 2 === 1;

            return (
              <li
                key={video.id}
                data-reveal=""
                className={
                  isFeatured
                    ? "col-span-2 lg:row-span-2"
                    : fillsRow
                      ? "col-span-2 lg:col-span-1"
                      : ""
                }
              >
                <button
                  type="button"
                  onClick={(event) => {
                    triggerRef.current = event.currentTarget;
                    setPreviewIndex(index);
                  }}
                  aria-haspopup="dialog"
                  aria-label={`เปิดวิดีโอ: ${video.title}`}
                  className={`group flex w-full flex-col rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-strong sm:rounded-[22px] ${
                    isFeatured ? "lg:h-full" : ""
                  }`}
                >
                  <span
                    className={`relative block aspect-video w-full overflow-hidden rounded-2xl bg-placeholder sm:rounded-[22px] ${
                      isFeatured ? "lg:aspect-auto lg:flex-1" : ""
                    }`}
                  >
                    <Image
                      src={video.thumbnail}
                      alt=""
                      fill
                      sizes={
                        isFeatured
                          ? "(min-width: 1280px) 790px, (min-width: 1024px) 66vw, 100vw"
                          : isLarge || fillsRow
                            ? "(min-width: 1024px) 720px, 100vw"
                            : "(min-width: 1280px) 390px, (min-width: 1024px) 33vw, 50vw"
                      }
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
                    />
                    <span className="absolute inset-0 bg-ink-deep/20" />
                    <span
                      className={`absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-surface/90 text-ink shadow-sm transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none ${
                        isLarge ? "size-14 sm:size-16" : "size-11"
                      }`}
                    >
                      <Play
                        aria-hidden="true"
                        fill="currentColor"
                        size={isLarge ? 22 : 16}
                        className="ml-0.5"
                      />
                    </span>
                  </span>
                  <span
                    className={`mt-2 block font-serif leading-snug text-ink ${
                      isLarge ? "text-lg sm:text-xl" : "text-sm sm:text-lg"
                    }`}
                  >
                    {video.title}
                  </span>
                  {isLarge && (
                    <span className="mt-1 block text-xs leading-5 text-ink-muted sm:text-sm">
                      {video.detail}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {previewIndex !== null && (
        <VideoLightbox
          items={videos}
          initialIndex={previewIndex}
          onClose={closePreview}
        />
      )}
    </section>
  );
}
