"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { VideoSource } from "@/app/lib/video-source";
import useBodyScrollLock from "../useBodyScrollLock";
import type { VideoItem } from "./video-gallery-data";

const CLOSE_DURATION_MS = 250;

export type PlayableVideo = VideoItem & { source: VideoSource };

const buttonClassName =
  "flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/20 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white aria-disabled:opacity-30 motion-reduce:transition-none";

type VideoLightboxProps = {
  items: PlayableVideo[];
  initialIndex: number;
  onClose: () => void;
};

export default function VideoLightbox({
  items,
  initialIndex,
  onClose,
}: VideoLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [index, setIndex] = useState(initialIndex);
  const [isVisible, setIsVisible] = useState(false);
  const item = items[index];
  const hasMany = items.length > 1;
  useBodyScrollLock(true);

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

  return (
    <dialog
      ref={dialogRef}
      aria-label={`วิดีโอ: ${item.title}`}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onKeyDown={(event) => {
        // Arrow keys seek inside the native player.
        if (event.target instanceof HTMLVideoElement) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        navigate(event.key === "ArrowLeft" ? -1 : 1);
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-transparent p-0 text-white backdrop:bg-transparent"
    >
      <div
        className={`fixed inset-0 bg-ink-deep transition-opacity duration-250 ease-out motion-reduce:transition-none ${
          isVisible ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div
          className={`flex h-full flex-col pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)] transition-transform duration-250 ease-out motion-reduce:transition-none ${
            isVisible ? "scale-100" : "scale-[0.97]"
          }`}
        >
          <div className="flex shrink-0 items-center justify-between px-3 py-2 sm:px-5 sm:py-3">
            <p aria-live="polite" className="order-first px-2 text-sm tabular-nums text-white/70">
              <span className="sr-only">วิดีโอที่ </span>
              {index + 1} / {items.length}
              <span className="sr-only"> {item.title}</span>
            </p>
            <button
              type="button"
              onClick={requestClose}
              aria-label="ปิดวิดีโอ"
              className={buttonClassName}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          {/* The frame is the largest 16:9 box that fits, in either orientation. */}
          <div className="min-h-0 flex-1 sm:px-5">
            <div
              onClick={(event) => {
                if (event.target === event.currentTarget) requestClose();
              }}
              className="flex h-full items-center justify-center [container-type:size]"
            >
              <div className="relative aspect-video w-[min(100cqw,calc(100cqh*16/9))] max-w-6xl overflow-hidden bg-black sm:rounded-2xl">
                <Image
                  src={item.thumbnail}
                  alt=""
                  fill
                  sizes="(min-width: 1152px) 1152px, 100vw"
                  className="object-cover opacity-40"
                />
                {/* Only the current player is mounted, so switching stops the sound. */}
                {item.source.kind === "embed" ? (
                  <iframe
                    key={item.id}
                    src={item.source.src}
                    title={item.title}
                    className="absolute inset-0 size-full border-0"
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : (
                  <video
                    key={item.id}
                    src={item.source.src}
                    poster={item.thumbnail}
                    className="absolute inset-0 size-full object-contain"
                    controls
                    autoPlay
                    playsInline
                  >
                    วิดีโอนี้ไม่รองรับในเบราว์เซอร์ของคุณ
                  </video>
                )}
              </div>
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-3xl shrink-0 items-center gap-3 px-3 pb-5 pt-4 text-center [@media(max-height:500px)]:pb-2 [@media(max-height:500px)]:pt-2">
            {hasMany && (
              <button
                type="button"
                onClick={() => navigate(-1)}
                aria-disabled={index === 0}
                aria-label="ดูวิดีโอก่อนหน้า"
                className={buttonClassName}
              >
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
            )}
            <div className="min-w-0 flex-1">
              <h3 className="font-serif text-lg leading-snug sm:text-xl">{item.title}</h3>
              <p className="mt-1 text-sm leading-6 text-white/70 [@media(max-height:500px)]:hidden">
                {item.detail}
              </p>
            </div>
            {hasMany && (
              <button
                type="button"
                onClick={() => navigate(1)}
                aria-disabled={index === items.length - 1}
                aria-label="ดูวิดีโอถัดไป"
                className={buttonClassName}
              >
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
