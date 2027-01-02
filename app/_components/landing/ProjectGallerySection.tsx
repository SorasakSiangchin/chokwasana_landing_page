"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  featuredGalleryCount,
  featuredGalleryPhotos,
  orderedGalleryItems,
} from "./project-gallery-data";
import styles from "./ProjectGallerySection.module.css";
import ProjectLightbox from "./ProjectLightbox";

// Matches Tailwind's `lg`: a swipe track below it, a single stage above.
const DESKTOP = "(min-width: 1024px)";
const WIPE_QUERY = `${DESKTOP} and (prefers-reduced-motion: no-preference)`;
const WIPE_TIMING = { duration: 900, easing: "cubic-bezier(0.76, 0, 0.24, 1)" };
// Widest the stage gets: 36.8rem.
const STAGE_MAX_PX = 589;

const restItems = orderedGalleryItems.slice(featuredGalleryCount);

function subscribeDesktop(onChange: () => void) {
  const query = window.matchMedia(DESKTOP);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export default function ProjectGallerySection() {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLSpanElement>(null);
  const frameRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const wipeRef = useRef<1 | -1 | 0>(0);
  const activeRef = useRef(0);

  // Photos in stacking order; the last one is on top and is the current one.
  const [stack, setStack] = useState([0]);
  const active = stack[stack.length - 1];
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP).matches,
    () => false,
  );
  const isHeld =
    isHovered || isFocused || !isInView || previewIndex !== null;

  function select(next: number, direction: 1 | -1 = next > active ? 1 : -1) {
    if (next === active) return;
    wipeRef.current = direction;
    setStack((current) => [...current.filter((i) => i !== next), next]);
  }

  useLayoutEffect(() => {
    activeRef.current = active;
    const direction = wipeRef.current;
    wipeRef.current = 0;
    const frame = frameRefs.current[active];
    if (!direction || !frame || !window.matchMedia(WIPE_QUERY).matches) return;

    // Forward wipes up from the bottom, backward wipes down from the top.
    const from = direction > 0 ? "inset(100% 0 0 0)" : "inset(0 0 100% 0)";
    frame.animate([{ clipPath: from }, { clipPath: "inset(0)" }], WIPE_TIMING);
    frame.firstElementChild?.animate(
      [{ transform: "scale(1.12)" }, { transform: "scale(1)" }],
      WIPE_TIMING,
    );
  }, [active]);

  // Back on the swipe track (rotation, resize): keep showing the same photo.
  useEffect(() => {
    const track = trackRef.current;
    if (isDesktop || !track) return;
    const slides = track.children as HTMLCollectionOf<HTMLElement>;
    track.scrollTo({
      left: slides[activeRef.current].offsetLeft - slides[0].offsetLeft,
      behavior: "instant",
    });
  }, [isDesktop]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.5 },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  function syncWithScroll() {
    const track = trackRef.current;
    if (!track || window.matchMedia(DESKTOP).matches) return;
    const slides = track.children as HTMLCollectionOf<HTMLElement>;
    const step = slides[1].offsetLeft - slides[0].offsetLeft;
    // The last photo cannot reach the start edge, so detect the end of travel.
    const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
    select(
      atEnd
        ? featuredGalleryCount - 1
        : Math.round(track.scrollLeft / step),
    );
  }

  // Pausing on hover and keyboard focus, shared by the name list and the stage.
  const holdHandlers = {
    onPointerEnter: (event: React.PointerEvent) => {
      if (event.pointerType === "mouse") setIsHovered(true);
    },
    onPointerLeave: () => setIsHovered(false),
    onFocus: (event: React.FocusEvent) => {
      if (event.target.matches(":focus-visible")) setIsFocused(true);
    },
    onBlur: (event: React.FocusEvent) => {
      if (!event.currentTarget.contains(event.relatedTarget)) {
        setIsFocused(false);
      }
    },
  };

  function moveBadge(event: React.PointerEvent<HTMLElement>) {
    const badge = badgeRef.current;
    if (!badge || event.pointerType !== "mouse") return;
    const isOverPhoto = (event.target as Element).closest("button") !== null;
    const box = badge.parentElement!.getBoundingClientRect();
    badge.style.translate = `${event.clientX - box.left}px ${event.clientY - box.top}px`;
    badge.dataset.on = String(isOverPhoto);
  }

  function openPreview(trigger: HTMLButtonElement, index: number) {
    triggerRef.current = trigger;
    setPreviewIndex(index);
  }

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
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-14">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:grid-rows-[auto_1fr_auto] lg:gap-x-12 xl:gap-x-24">
          <div data-reveal="" className="mb-7 sm:mb-9">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-text">
              โชควาสนา
            </p>
            <h2 className="mt-3 text-balance font-serif text-4xl tracking-tighter text-ink sm:text-5xl">
              ผลงานและแรงบันดาลใจ
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-ink-muted">
              ไอเดียและตัวอย่างการจัดสวนด้วยหินหลากหลายสไตล์
            </p>
          </div>

          <ol className="hidden self-center lg:col-start-1 lg:block" {...holdHandlers}>
            {featuredGalleryPhotos.map(({ item }, index) => {
              const isActive = index === active;

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-current={isActive ? "true" : undefined}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") select(index);
                    }}
                    onClick={() => {
                      select(index);
                      setIsPlaying(false);
                    }}
                    className={`group relative flex min-h-14 w-full cursor-pointer items-center py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-accent-strong motion-reduce:transition-none ${
                      isActive ? "text-ink" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    <span
                      className={`flex items-baseline gap-4 transition-transform duration-300 ease-out motion-reduce:transform-none motion-reduce:transition-none ${
                        isActive ? "translate-x-2" : "group-hover:translate-x-2"
                      }`}
                    >
                      <span className="text-xs tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-serif text-xl leading-snug xl:text-2xl">
                        {item.title}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-px bg-line"
                    />
                    {isActive && (
                      <span
                        aria-hidden="true"
                        onAnimationEnd={() =>
                          select((index + 1) % featuredGalleryCount, 1)
                        }
                        style={{ animationPlayState: isHeld ? "paused" : "running" }}
                        className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-ink ${
                          isPlaying ? styles.progress : ""
                        }`}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>

          <div
            ref={stageRef}
            data-reveal=""
            className="lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:w-[min(clamp(24rem,62.4svh,36.8rem),52vw)]"
            {...holdHandlers}
          >
            <div className="relative">
              <ul
                ref={trackRef}
                onScroll={syncWithScroll}
                onPointerMove={moveBadge}
                onPointerLeave={() => {
                  if (badgeRef.current) badgeRef.current.dataset.on = "false";
                }}
                className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
              >
                {featuredGalleryPhotos.map(({ item, zoom, frame }, index) => {
                  const isActive = index === active;
                  const depth = stack.indexOf(index);

                  return (
                    <li
                      key={item.id}
                      inert={isDesktop && !isActive}
                      // Stacking only applies on the desktop grid.
                      style={{ zIndex: depth + 1 }}
                      className={`w-[84vw] shrink-0 snap-start sm:w-[56vw] lg:w-auto lg:[grid-area:1/1] ${styles.slide}`}
                    >
                      <figure>
                        <button
                          ref={(node) => {
                            frameRefs.current[index] = node;
                          }}
                          type="button"
                          onClick={(event) => {
                            // Focus returns here later; autoplay must not
                            // turn this slide inert underneath it.
                            setIsPlaying(false);
                            openPreview(event.currentTarget, index);
                          }}
                          aria-haspopup="dialog"
                          aria-label={`ดูภาพขยาย: ${item.title}`}
                          className="relative isolate block aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-lg bg-placeholder focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
                        >
                          <span className={`absolute inset-0 block ${styles.drift}`}>
                            <span className="absolute block" style={frame}>
                              <Image
                                src={item.image}
                                alt={item.alt}
                                fill
                                sizes={`(min-width: 1024px) ${Math.round(STAGE_MAX_PX * zoom)}px, (min-width: 640px) ${Math.round(56 * zoom)}vw, ${Math.round(84 * zoom)}vw`}
                                className="object-cover contrast-[1.04] saturate-[.88]"
                              />
                            </span>
                          </span>
                        </button>
                        <figcaption
                          className={`pt-3 ${isActive ? "" : "lg:invisible"}`}
                        >
                          <span className="block font-serif text-xl leading-snug text-ink lg:hidden">
                            {item.title}
                          </span>
                          <span className="mt-1 block text-sm leading-6 text-ink-muted lg:mt-0">
                            {item.detail}
                          </span>
                        </figcaption>
                      </figure>
                    </li>
                  );
                })}
              </ul>
              <span
                ref={badgeRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 z-20 -ml-10 -mt-10 hidden size-20 items-center justify-center rounded-full bg-white/90 text-sm font-semibold text-ink opacity-0 shadow-lg transition-[opacity,translate] duration-200 ease-out data-[on=true]:opacity-100 lg:flex motion-reduce:hidden!"
              >
                ดูภาพ
              </span>
            </div>

            <div className="mt-4 flex items-center gap-4 lg:hidden">
              <p className="text-xs tabular-nums text-ink-muted">
                {active + 1} / {featuredGalleryCount}
              </p>
              <div aria-hidden="true" className="h-px flex-1 bg-line">
                <div
                  className="h-px origin-left bg-ink transition-transform duration-300 motion-reduce:transition-none"
                  style={{
                    transform: `scaleX(${(active + 1) / featuredGalleryCount})`,
                  }}
                />
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3 lg:col-start-1 lg:justify-start lg:pb-9">
            <button
              type="button"
              onClick={() => setIsPlaying((current) => !current)}
              aria-label={
                isPlaying ? "หยุดเล่นภาพอัตโนมัติ" : "เล่นภาพอัตโนมัติ"
              }
              className="hidden size-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-strong lg:flex motion-reduce:hidden!"
            >
              {isPlaying ? (
                <Pause size={16} aria-hidden="true" />
              ) : (
                <Play size={16} aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              aria-expanded={isExpanded}
              aria-controls="project-gallery-rest"
              onClick={() => setIsExpanded((current) => !current)}
              className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full border border-ink px-8 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-strong motion-reduce:transition-none"
            >
              {isExpanded
                ? "ย่อภาพ"
                : `ดูภาพทั้งหมด ${orderedGalleryItems.length} ภาพ`}
            </button>
          </div>
        </div>

        <div id="project-gallery-rest">
          {isExpanded && (
            <ul className="mt-8 grid grid-cols-3 gap-1.5 sm:gap-2.5 lg:grid-cols-6">
              {restItems.map((item, index) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={(event) =>
                      openPreview(
                        event.currentTarget,
                        featuredGalleryCount + index,
                      )
                    }
                    aria-haspopup="dialog"
                    aria-label={`ดูภาพขยาย: ${item.title}`}
                    className="group relative isolate block aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-md bg-placeholder focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong"
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1280px) 200px, (min-width: 1024px) 17vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none"
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {previewIndex !== null && (
        <ProjectLightbox
          items={orderedGalleryItems}
          initialIndex={previewIndex}
          onClose={closePreview}
        />
      )}
    </section>
  );
}
