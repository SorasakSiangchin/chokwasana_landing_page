"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import useBodyScrollLock from "../useBodyScrollLock";
import type { GalleryItem } from "./project-gallery-data";
import usePhotoGestures from "./usePhotoGestures";

const CLOSE_DURATION_MS = 250;
const MAX_DOTS = 8;

const buttonClassName =
  "flex size-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/20 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none";

// Arrows stay in the accessibility tree on touch screens, where swiping replaces them.
const arrowClassName = `${buttonClassName} pointer-events-none absolute top-1/2 -translate-y-1/2 opacity-0 focus-visible:opacity-100 pointer-fine:pointer-events-auto pointer-fine:opacity-100 pointer-fine:aria-disabled:opacity-0`;

type ProjectLightboxProps = {
  items: GalleryItem[];
  initialIndex: number;
  onClose: () => void;
};

export default function ProjectLightbox({
  items,
  initialIndex,
  onClose,
}: ProjectLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const aspectsRef = useRef(new Map<string, number>());
  const [index, setIndex] = useState(initialIndex);
  const [isVisible, setIsVisible] = useState(false);
  const item = items[index];
  useBodyScrollLock(true);

  const getAspect = useCallback(
    (slide: number) => aspectsRef.current.get(items[slide].id),
    [items],
  );

  function navigate(direction: -1 | 1) {
    setIndex((current) =>
      Math.min(items.length - 1, Math.max(0, current + direction)),
    );
  }

  function requestClose() {
    if (closeTimerRef.current !== null) return;
    setIsVisible(false);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    closeTimerRef.current = setTimeout(
      () => dialogRef.current?.close(),
      prefersReducedMotion ? 0 : CLOSE_DURATION_MS,
    );
  }

  const { stageRef, trackRef, backdropRef, isZoomed, zoomBy, resetZoom, handlers } =
    usePhotoGestures({
      index,
      count: items.length,
      getAspect,
      onNavigate: navigate,
      onDismiss: requestClose,
    });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    const frame = requestAnimationFrame(() => setIsVisible(true));

    return () => {
      cancelAnimationFrame(frame);
      if (closeTimerRef.current !== null) clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    };
  }, []);

  function handleKeyDown(event: React.KeyboardEvent) {
    const actions: Record<string, () => void> = {
      ArrowLeft: () => navigate(-1),
      ArrowRight: () => navigate(1),
      "+": () => zoomBy(1.4),
      "=": () => zoomBy(1.4),
      "-": () => zoomBy(1 / 1.4),
      "0": resetZoom,
    };
    const action = actions[event.key];
    if (!action || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    action();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={`ภาพขยาย: ${item.title}`}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-transparent p-0 text-white backdrop:bg-transparent"
    >
      <div
        className={`fixed inset-0 transition-opacity duration-250 ease-out motion-reduce:transition-none ${
          isVisible ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div
          ref={backdropRef}
          aria-hidden="true"
          className="absolute inset-0 bg-ink-deep motion-reduce:transition-none!"
        />
        <div
          className={`relative flex h-full select-none flex-col pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)] transition-transform duration-250 ease-out motion-reduce:transition-none ${
            isVisible ? "scale-100" : "scale-[0.97]"
          }`}
        >
          <div className="flex shrink-0 items-center justify-between px-3 py-2 sm:px-5 sm:py-3">
            <p aria-live="polite" className="order-first px-2 text-sm tabular-nums text-white/70">
              <span className="sr-only">รูปที่ </span>
              {index + 1} / {items.length}
              <span className="sr-only"> {item.title}</span>
            </p>
            <button
              type="button"
              onClick={requestClose}
              aria-label="ปิดภาพตัวอย่าง"
              className={buttonClassName}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="relative min-h-0 flex-1">
            <div
              ref={stageRef}
              {...handlers}
              className={`absolute inset-0 touch-none overflow-hidden ${
                isZoomed ? "cursor-grab active:cursor-grabbing" : ""
              }`}
            >
              <div ref={trackRef} className="absolute inset-0 motion-reduce:transition-none!">
                {items.map((slide, slideIndex) =>
                  Math.abs(slideIndex - index) > 1 ? null : (
                    <div
                      key={slide.id}
                      className="absolute inset-y-0 w-full"
                      style={{ left: `${slideIndex * 100}%` }}
                      aria-hidden={slideIndex !== index}
                    >
                      <div
                        data-slide={slideIndex}
                        className={`absolute inset-0 motion-reduce:transition-none! ${
                          isZoomed ? "" : "pointer-fine:cursor-zoom-in"
                        }`}
                      >
                        <Image
                          src={slide.image}
                          alt={slide.alt}
                          fill
                          // Ask for a sharper file only while zoomed in.
                          sizes={isZoomed && slideIndex === index ? "300vw" : "100vw"}
                          loading="eager"
                          draggable={false}
                          onLoad={(event) => {
                            const image = event.currentTarget;
                            aspectsRef.current.set(
                              slide.id,
                              image.naturalWidth / image.naturalHeight,
                            );
                          }}
                          className="object-contain"
                        />
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  aria-disabled={index === 0}
                  aria-label="ดูภาพก่อนหน้า"
                  className={`${arrowClassName} left-3 sm:left-5`}
                >
                  <ChevronLeft size={22} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate(1)}
                  aria-disabled={index === items.length - 1}
                  aria-label="ดูภาพถัดไป"
                  className={`${arrowClassName} right-3 sm:right-5`}
                >
                  <ChevronRight size={22} aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          <div className="mx-auto w-full max-w-xl shrink-0 px-5 pb-5 pt-4 text-center [@media(max-height:500px)]:pb-2 [@media(max-height:500px)]:pt-2">
            <h3 className="font-serif text-lg leading-snug sm:text-xl">{item.title}</h3>
            <p className="mt-1 text-sm leading-6 text-white/70 [@media(max-height:500px)]:hidden">
              {item.detail}
            </p>
            {items.length > 1 && items.length <= MAX_DOTS && (
              <div
                aria-hidden="true"
                className="mt-4 flex justify-center gap-1.5 [@media(max-height:500px)]:mt-2"
              >
                {items.map((slide, slideIndex) => (
                  <span
                    key={slide.id}
                    className={`h-1.5 rounded-full bg-white transition-all duration-300 motion-reduce:transition-none ${
                      slideIndex === index ? "w-5" : "w-1.5 opacity-40"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
