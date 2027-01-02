"use client";

import dynamic from "next/dynamic";

/** The flat "404", shown while loading and wherever the 3D scene cannot run. */
function Flat404() {
  // Horizontal positions match where the 3D digits land, so the swap does not jump.
  const digit =
    "absolute top-1/2 -translate-x-1/2 -translate-y-1/2 text-[35cqw] font-extralight leading-none text-accent-soft";
  return (
    <div className="relative size-full">
      <span className={`${digit} left-[19.1%]`}>4</span>
      <span className={`${digit} left-1/2`}>0</span>
      <span className={`${digit} left-[80.9%]`}>4</span>
    </div>
  );
}

// Next ships the root not-found client components with every page, so three.js
// stays behind this import and is only requested when the 404 actually renders.
const PebbleScene = dynamic(
  async () => {
    if (!document.createElement("canvas").getContext("webgl2")) return Flat404;
    return import("./PebbleScene").then((m) => m.default).catch(() => Flat404);
  },
  { ssr: false, loading: Flat404 },
);

export default function FourOhFour() {
  // A fixed aspect ratio keeps the 3D layout identical on every screen width.
  return (
    <div className="@container aspect-[20/9] w-full max-w-80 sm:max-w-[31rem]">
      <PebbleScene />
    </div>
  );
}
