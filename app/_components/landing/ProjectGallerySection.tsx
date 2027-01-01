"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { projectGalleryItems } from "./project-gallery-data";
import ProjectLightbox from "./ProjectLightbox";

export default function ProjectGallerySection() {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);

  function closePreview() {
    setPreviewIndex(null);
    // Safari does not focus buttons on click, so restore focus explicitly.
    requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  }

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-t border-line bg-canvas"
    >
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div data-reveal="" className="mb-7 sm:mb-9">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-text">
            โชควาสนา
          </p>
          <h2 className="mt-3 text-balance font-serif text-4xl tracking-tighter text-ink sm:text-5xl">
            ผลงานและแรงบันดาลใจ
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-6 text-ink-muted">
            ภาพตัวอย่างสินค้าและพื้นที่จัดแสดง
            ระหว่างเตรียมภาพผลงานจริงจากลูกค้า
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3">
          {projectGalleryItems.map((item, index) => {
            const isFeatured = index === 0;
            // A lone card on the last row of the two-column grid fills the row.
            const fillsRow =
              index > 0 &&
              index === projectGalleryItems.length - 1 &&
              index % 2 === 1;

            return (
              <li
                key={item.id}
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
                  aria-label={`ดูภาพขยาย: ${item.title}`}
                  className={`group relative isolate block w-full overflow-hidden rounded-2xl bg-placeholder text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong sm:rounded-[22px] ${
                    isFeatured
                      ? "aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:h-full"
                      : fillsRow
                        ? "aspect-[2/1] lg:aspect-[4/3]"
                        : "aspect-square lg:aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes={
                      isFeatured
                        ? "(min-width: 1280px) 790px, (min-width: 1024px) 66vw, 100vw"
                        : fillsRow
                          ? "(min-width: 1280px) 390px, (min-width: 1024px) 33vw, 100vw"
                          : "(min-width: 1280px) 390px, (min-width: 1024px) 33vw, 50vw"
                    }
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink-deep/75 via-ink-deep/5 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 p-3 text-white sm:p-5">
                    <span
                      className={`block font-serif leading-snug ${
                        isFeatured ? "text-lg sm:text-2xl" : "text-sm sm:text-lg"
                      }`}
                    >
                      {item.title}
                    </span>
                    {isFeatured && (
                      <span className="mt-1 block text-xs leading-5 text-white/80 sm:text-sm">
                        {item.detail}
                      </span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {previewIndex !== null && (
        <ProjectLightbox
          items={projectGalleryItems}
          initialIndex={previewIndex}
          onClose={closePreview}
        />
      )}
    </section>
  );
}
