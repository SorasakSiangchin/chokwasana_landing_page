"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  clampPan,
  clampZoom,
  containSize,
  resolveSwipe,
  shouldDismiss,
  zoomAt,
  type Point,
} from "@/app/lib/photo-gesture";

const DOUBLE_TAP_ZOOM = 2.5;
const DRAG_THRESHOLD = 8;
const SNAP = "transform 300ms cubic-bezier(0.22, 1, 0.36, 1)";
const ORIGIN: Point = { x: 0, y: 0 };

type Mode = "idle" | "pending" | "swipe" | "dismiss" | "pan" | "pinch" | "ignore";

type Options = {
  index: number;
  count: number;
  /** Natural width / height of a slide, once its image has loaded. */
  getAspect: (index: number) => number | undefined;
  onNavigate: (direction: -1 | 1) => void;
  onDismiss: () => void;
};

/**
 * Swipe, swipe-down, pinch, double-tap and drag for the lightbox.
 * Transforms are written straight to the DOM so dragging never re-renders.
 */
export default function usePhotoGestures({
  index,
  count,
  getAspect,
  onNavigate,
  onDismiss,
}: Options) {
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomIndex, setZoomIndex] = useState(index);
  if (zoomIndex !== index) {
    setZoomIndex(index);
    setIsZoomed(false);
  }

  const view = useRef({ zoom: 1, pan: ORIGIN });
  const pointers = useRef(new Map<number, Point>());
  const gesture = useRef({
    mode: "idle" as Mode,
    start: ORIGIN,
    startPan: ORIGIN,
    startZoom: 1,
    startDistance: 1,
    offset: ORIGIN,
    last: ORIGIN,
    lastTime: 0,
    velocity: ORIGIN,
  });
  const stageSize = useRef("");
  const lastTap = useRef<{ time: number; point: Point } | null>(null);
  const hasPositioned = useRef(false);

  const paint = useCallback(
    (animate: boolean, offset: Point = ORIGIN) => {
      const track = trackRef.current;
      if (!track) return;
      const transition = animate ? SNAP : "none";

      track.style.transition = transition;
      track.style.transform = `translate3d(calc(${-index * 100}% + ${offset.x}px), ${offset.y}px, 0)`;

      track.querySelectorAll<HTMLElement>("[data-slide]").forEach((slide) => {
        const isCurrent = Number(slide.dataset.slide) === index;
        const { zoom, pan } = view.current;
        slide.style.transition = transition;
        slide.style.transform = isCurrent
          ? `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`
          : "";
      });

      const backdrop = backdropRef.current;
      if (backdrop) {
        backdrop.style.transition = animate ? "opacity 300ms ease-out" : "none";
        backdrop.style.opacity = String(1 - Math.min(offset.y / 400, 0.7));
      }
    },
    [index],
  );

  /** Stage size, image aspect and a helper to make client points centre-relative. */
  const measure = useCallback(() => {
    const rect = stageRef.current!.getBoundingClientRect();
    const stage = { width: rect.width, height: rect.height };
    return {
      stage,
      aspect: getAspect(index) ?? stage.width / stage.height,
      fromCentre: ({ x, y }: Point) => ({
        x: x - rect.left - rect.width / 2,
        y: y - rect.top - rect.height / 2,
      }),
    };
  }, [getAspect, index]);

  const setView = useCallback(
    (zoom: number, pan: Point) => {
      const { stage, aspect } = measure();
      view.current = { zoom, pan: clampPan(pan, zoom, stage, aspect) };
    },
    [measure],
  );

  /** Zooms around a centre-relative point; used by taps, wheel and keys. */
  const zoomTo = useCallback(
    (target: number, point: Point = ORIGIN, animate = true) => {
      const zoom = clampZoom(target);
      const { zoom: from, pan } = view.current;
      setView(zoom, zoomAt(point, pan, from, zoom));
      paint(animate);
      setIsZoomed(zoom > 1);
    },
    [paint, setView],
  );

  // A new slide always starts unzoomed. The first position is not animated.
  useLayoutEffect(() => {
    view.current = { zoom: 1, pan: ORIGIN };
    pointers.current.clear();
    gesture.current.mode = "idle";
    paint(hasPositioned.current);
    hasPositioned.current = true;
  }, [paint]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    function handleWheel(event: WheelEvent) {
      if (!event.ctrlKey) return;
      event.preventDefault();
      const delta = Math.max(-25, Math.min(25, event.deltaY));
      const point = measure().fromCentre({ x: event.clientX, y: event.clientY });
      zoomTo(view.current.zoom * Math.exp(-delta * 0.01), point, false);
    }

    // Rotating the device changes how far the image can be panned.
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      // observe() reports once on every subscribe; repainting then would cut the
      // slide animation short, so only react to a real size change.
      const size = `${width}x${height}`;
      if (height === 0 || size === stageSize.current) return;
      stageSize.current = size;
      setView(view.current.zoom, view.current.pan);
      paint(false);
    });

    stage.addEventListener("wheel", handleWheel, { passive: false });
    observer.observe(stage);
    return () => {
      stage.removeEventListener("wheel", handleWheel);
      observer.disconnect();
    };
  }, [measure, paint, setView, zoomTo]);

  function startPinch() {
    const [a, b] = [...pointers.current.values()];
    const current = gesture.current;
    current.mode = "pinch";
    current.startDistance = Math.hypot(a.x - b.x, a.y - b.y) || 1;
    current.start = measure().fromCentre({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
    current.startPan = view.current.pan;
    current.startZoom = view.current.zoom;
    paint(false);
  }

  function handleTap(event: React.PointerEvent, point: Point) {
    const { zoom, pan } = view.current;

    if (event.pointerType === "mouse") {
      const { stage, aspect, fromCentre } = measure();
      const image = containSize(stage, aspect);
      const centred = fromCentre(point);
      const onImage =
        Math.abs(centred.x - pan.x) <= (image.width * zoom) / 2 &&
        Math.abs(centred.y - pan.y) <= (image.height * zoom) / 2;

      if (onImage) zoomTo(zoom > 1 ? 1 : DOUBLE_TAP_ZOOM, centred);
      else if (zoom === 1) onDismiss();
      return;
    }

    const previous = lastTap.current;
    const isDoubleTap =
      previous !== null &&
      event.timeStamp - previous.time < 300 &&
      Math.hypot(point.x - previous.point.x, point.y - previous.point.y) < 40;

    if (isDoubleTap) {
      lastTap.current = null;
      zoomTo(zoom > 1 ? 1 : DOUBLE_TAP_ZOOM, measure().fromCentre(point));
    } else {
      lastTap.current = { time: event.timeStamp, point };
    }
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (pointers.current.size >= 2) return;

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const point = { x: event.clientX, y: event.clientY };
    pointers.current.set(event.pointerId, point);

    if (pointers.current.size === 2) {
      lastTap.current = null;
      startPinch();
      return;
    }

    Object.assign(gesture.current, {
      mode: "pending",
      start: point,
      startPan: view.current.pan,
      offset: ORIGIN,
      last: point,
      lastTime: event.timeStamp,
      velocity: ORIGIN,
    });
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!pointers.current.has(event.pointerId)) return;
    const point = { x: event.clientX, y: event.clientY };
    pointers.current.set(event.pointerId, point);
    const current = gesture.current;

    if (current.mode === "pinch") {
      const [a, b] = [...pointers.current.values()];
      if (!a || !b) return;
      const zoom = clampZoom(
        current.startZoom * (Math.hypot(a.x - b.x, a.y - b.y) / current.startDistance),
      );
      const middle = measure().fromCentre({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
      const zoomed = zoomAt(current.start, current.startPan, current.startZoom, zoom);
      setView(zoom, {
        x: zoomed.x + middle.x - current.start.x,
        y: zoomed.y + middle.y - current.start.y,
      });
      paint(false);
      return;
    }

    const elapsed = event.timeStamp - current.lastTime;
    if (elapsed > 0) {
      current.velocity = {
        x: (point.x - current.last.x) / elapsed,
        y: (point.y - current.last.y) / elapsed,
      };
      current.last = point;
      current.lastTime = event.timeStamp;
    }

    const dx = point.x - current.start.x;
    const dy = point.y - current.start.y;

    if (current.mode === "pending") {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
      lastTap.current = null;
      if (view.current.zoom > 1) current.mode = "pan";
      else if (Math.abs(dx) > Math.abs(dy)) current.mode = "swipe";
      else current.mode = dy > 0 ? "dismiss" : "ignore";
    }

    if (current.mode === "pan") {
      setView(view.current.zoom, { x: current.startPan.x + dx, y: current.startPan.y + dy });
      paint(false);
    } else if (current.mode === "swipe") {
      const pastEnd = (index === 0 && dx > 0) || (index === count - 1 && dx < 0);
      current.offset = { x: pastEnd ? dx / 3 : dx, y: 0 };
      paint(false, current.offset);
    } else if (current.mode === "dismiss") {
      current.offset = { x: 0, y: Math.max(0, dy) };
      paint(false, current.offset);
    }
  }

  function endPointer(event: React.PointerEvent<HTMLDivElement>, cancelled: boolean) {
    if (!pointers.current.delete(event.pointerId)) return;
    const current = gesture.current;

    if (current.mode === "pinch") {
      if (view.current.zoom < 1.05) {
        view.current = { zoom: 1, pan: ORIGIN };
        paint(true);
      }
      setIsZoomed(view.current.zoom > 1);

      // One finger is still down: restart from where it is so the image does not jump.
      const [remaining] = pointers.current.values();
      if (remaining) {
        Object.assign(current, {
          mode: view.current.zoom > 1 ? "pan" : "ignore",
          start: remaining,
          startPan: view.current.pan,
          last: remaining,
          lastTime: event.timeStamp,
        });
      }
      return;
    }

    const { mode, offset } = current;
    current.mode = "idle";
    // A finger that rested before lifting is not a flick.
    const rested = event.timeStamp - current.lastTime > 80;
    const velocity = rested ? ORIGIN : current.velocity;

    if (!cancelled && mode === "pending") {
      handleTap(event, { x: event.clientX, y: event.clientY });
      return;
    }

    if (!cancelled && mode === "swipe") {
      const direction = resolveSwipe({
        dx: offset.x,
        velocity: velocity.x,
        width: measure().stage.width,
        index,
        count,
      });
      if (direction !== 0) {
        onNavigate(direction);
        return;
      }
    }

    if (!cancelled && mode === "dismiss" && shouldDismiss(offset.y, velocity.y)) {
      onDismiss();
      return;
    }

    paint(true);
  }

  return {
    stageRef,
    trackRef,
    backdropRef,
    isZoomed,
    zoomBy: (factor: number) => zoomTo(view.current.zoom * factor),
    resetZoom: () => zoomTo(1),
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: (event: React.PointerEvent<HTMLDivElement>) => endPointer(event, false),
      onPointerCancel: (event: React.PointerEvent<HTMLDivElement>) => endPointer(event, true),
    },
  };
}
