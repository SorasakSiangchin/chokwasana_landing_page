"use client";

import { Play } from "lucide-react";

/** Scrolls to the video without adding a hash, so Back still leaves the page. */
export default function VideoShortcut({ targetId }: { targetId: string }) {
  return (
    <button
      type="button"
      onClick={() => document.getElementById(targetId)?.scrollIntoView({ block: "start" })}
      className="inline-flex min-h-11 items-center rounded-full border border-line-strong bg-surface px-4 text-ink transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong motion-reduce:transition-none"
    >
      {/* Text classes sit on the span: globals.css resets the font on buttons. */}
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
        <Play aria-hidden="true" size={14} /> ดูวิดีโอ
      </span>
    </button>
  );
}
