import assert from "node:assert/strict";
import test from "node:test";
import { resolveVideoSource } from "../app/lib/video-source.ts";

const youtube = {
  kind: "embed",
  src: "https://www.youtube-nocookie.com/embed/abc123?autoplay=1&rel=0&playsinline=1",
};

test("YouTube watch, short, shorts and embed links become an inline embed", () => {
  for (const url of [
    "https://www.youtube.com/watch?v=abc123",
    "https://youtu.be/abc123",
    "https://youtube.com/shorts/abc123",
    "https://www.youtube-nocookie.com/embed/abc123",
  ]) {
    assert.deepEqual(resolveVideoSource(url), youtube, url);
  }
});

test("Vimeo page and player links become an embed", () => {
  const expected = { kind: "embed", src: "https://player.vimeo.com/video/76979871?autoplay=1" };
  assert.deepEqual(resolveVideoSource("https://vimeo.com/76979871"), expected);
  assert.deepEqual(resolveVideoSource("https://player.vimeo.com/video/76979871"), expected);
});

test("video files are played directly, including site-relative paths", () => {
  for (const url of ["https://example.com/a.mp4", "/videos/shop.webm", "/videos/a.MOV"]) {
    assert.deepEqual(resolveVideoSource(url), { kind: "file", src: url }, url);
  }
});

test("empty, insecure and unknown links are not playable", () => {
  for (const url of ["", "   ", "http://youtu.be/abc123", "https://example.com/page", "https://vimeo.com/about", "http://[bad"]) {
    assert.equal(resolveVideoSource(url), null, url);
  }
});
