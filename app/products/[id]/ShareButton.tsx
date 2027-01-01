"use client";

import { Check, Share2 } from "lucide-react";
import { useEffect, useState } from "react";

const MESSAGE_MS = 2500;

/** Shares the page link, so a customer can paste it into the shop's chat. */
export default function ShareButton({ title }: { title: string }) {
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), MESSAGE_MS);
    return () => clearTimeout(timer);
  }, [message]);

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setMessage("คัดลอกลิงก์แล้ว");
    } catch (error) {
      // Closing the share sheet is not a failure.
      if (error instanceof DOMException && error.name === "AbortError") return;
      setMessage("แชร์ไม่สำเร็จ");
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      className="inline-flex min-h-11 items-center rounded-lg px-1 text-bronze focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong"
    >
      {/* Text classes sit on the span: globals.css resets the font on buttons. */}
      <span className="inline-flex items-center gap-1.5 text-sm font-bold">
        {message ? (
          <Check aria-hidden="true" size={16} />
        ) : (
          <Share2 aria-hidden="true" size={16} />
        )}
        <span aria-live="polite">{message || "แชร์"}</span>
      </span>
    </button>
  );
}
