import assert from "node:assert/strict";
import test from "node:test";
import {
  clampPan,
  clampZoom,
  containSize,
  resolveSwipe,
  shouldDismiss,
  zoomAt,
} from "../app/lib/photo-gesture.ts";

const stage = { width: 400, height: 800 };
const wide = 2; // 400x200 inside the stage

test("containSize letterboxes a wide image", () => {
  assert.deepEqual(containSize(stage, 2), { width: 400, height: 200 });
});

test("containSize pillarboxes a tall image", () => {
  assert.deepEqual(containSize(stage, 0.25), { width: 200, height: 800 });
});

test("clampZoom keeps scale between 1 and 3", () => {
  assert.equal(clampZoom(0.4), 1);
  assert.equal(clampZoom(2), 2);
  assert.equal(clampZoom(9), 3);
});

test("clampPan allows no pan at scale 1", () => {
  assert.deepEqual(clampPan({ x: 50, y: 50 }, 1, stage, wide), { x: 0, y: 0 });
});

test("clampPan limits pan to the image edge", () => {
  assert.deepEqual(clampPan({ x: 999, y: 0 }, 2, stage, wide), { x: 200, y: 0 });
  assert.deepEqual(clampPan({ x: -999, y: 0 }, 2, stage, wide), { x: -200, y: 0 });
});

test("clampPan keeps a zoomed image centred on an axis it does not fill", () => {
  // 200px * 2 = 400px tall, still shorter than the 800px stage.
  assert.deepEqual(clampPan({ x: 0, y: 300 }, 2, stage, wide), { x: 0, y: 0 });
});

test("zoomAt keeps the focal point in place", () => {
  assert.deepEqual(zoomAt({ x: 100, y: 50 }, { x: 0, y: 0 }, 1, 2), { x: -100, y: -50 });
  assert.deepEqual(zoomAt({ x: 100, y: 50 }, { x: -100, y: -50 }, 2, 1), { x: 0, y: 0 });
});

const swipe = { width: 400, index: 1, count: 3 };

test("resolveSwipe ignores a short slow drag", () => {
  assert.equal(resolveSwipe({ ...swipe, dx: -40, velocity: -0.1 }), 0);
});

test("resolveSwipe follows a long drag", () => {
  assert.equal(resolveSwipe({ ...swipe, dx: -120, velocity: 0 }), 1);
  assert.equal(resolveSwipe({ ...swipe, dx: 120, velocity: 0 }), -1);
});

test("resolveSwipe follows a quick flick", () => {
  assert.equal(resolveSwipe({ ...swipe, dx: -40, velocity: -0.8 }), 1);
});

test("resolveSwipe cancels when flicked back", () => {
  assert.equal(resolveSwipe({ ...swipe, dx: -200, velocity: 0.8 }), 0);
});

test("resolveSwipe does not wrap at either end", () => {
  assert.equal(resolveSwipe({ ...swipe, index: 0, dx: 200, velocity: 1 }), 0);
  assert.equal(resolveSwipe({ ...swipe, index: 2, dx: -200, velocity: -1 }), 0);
});

test("shouldDismiss needs a long or quick downward drag", () => {
  assert.equal(shouldDismiss(60, 0.1), false);
  assert.equal(shouldDismiss(140, 0), true);
  assert.equal(shouldDismiss(50, 0.8), true);
  assert.equal(shouldDismiss(-200, -1), false);
  assert.equal(shouldDismiss(200, -0.8), false);
});
