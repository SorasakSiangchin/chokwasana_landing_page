// Pure geometry for the photo lightbox. Points are measured from the stage centre.

export type Point = { x: number; y: number };
export type Size = { width: number; height: number };

export const MAX_ZOOM = 3;

/** Rendered size of an image with `object-fit: contain`. */
export function containSize(stage: Size, aspect: number): Size {
  return stage.width / stage.height > aspect
    ? { width: stage.height * aspect, height: stage.height }
    : { width: stage.width, height: stage.width / aspect };
}

export function clampZoom(scale: number): number {
  return Math.min(MAX_ZOOM, Math.max(1, scale));
}

export function clampPan(pan: Point, scale: number, stage: Size, aspect: number): Point {
  const image = containSize(stage, aspect);
  const clampAxis = (value: number, imageSize: number, stageSize: number) => {
    const limit = Math.max(0, (imageSize * scale - stageSize) / 2);
    return Math.min(limit, Math.max(-limit, value)) || 0; // avoid -0
  };

  return {
    x: clampAxis(pan.x, image.width, stage.width),
    y: clampAxis(pan.y, image.height, stage.height),
  };
}

/** New pan that keeps `point` over the same part of the image after zooming. */
export function zoomAt(point: Point, pan: Point, from: number, to: number): Point {
  const ratio = to / from;
  return {
    x: point.x - (point.x - pan.x) * ratio,
    y: point.y - (point.y - pan.y) * ratio,
  };
}

const FLICK_VELOCITY = 0.4; // px per ms

/** 1 = next, -1 = previous, 0 = snap back. */
export function resolveSwipe({
  dx,
  velocity,
  width,
  index,
  count,
}: {
  dx: number;
  velocity: number;
  width: number;
  index: number;
  count: number;
}): -1 | 0 | 1 {
  const flicked = Math.abs(velocity) > FLICK_VELOCITY;
  if (flicked && Math.sign(velocity) !== Math.sign(dx)) return 0;
  if (!flicked && Math.abs(dx) < width * 0.2) return 0;

  const direction = dx < 0 ? 1 : -1;
  const next = index + direction;
  return next >= 0 && next < count ? direction : 0;
}

export function shouldDismiss(dy: number, velocity: number): boolean {
  if (dy <= 0 || velocity < -FLICK_VELOCITY) return false;
  return dy > 120 || velocity > FLICK_VELOCITY;
}
