"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const bubbleClassName =
  "group flex size-12 items-center justify-center rounded-full border border-white/80 shadow-lg transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:shadow-xl active:translate-y-0 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-text motion-reduce:transition-none sm:size-14";

type SocialContactBubblesProps = {
  lineUrl?: string;
  facebookUrl?: string;
};

export default function SocialContactBubbles({
  lineUrl,
  facebookUrl,
}: SocialContactBubblesProps) {
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  // Product pages have their own contact bar at the bottom on mobile.
  const hasContactBar = usePathname().startsWith("/products/");

  useEffect(() => {
    if (!lineUrl && !facebookUrl) return;

    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsFooterVisible(entry.isIntersecting);
    });

    observer.observe(footer);

    return () => observer.disconnect();
  }, [facebookUrl, lineUrl]);

  if (!lineUrl && !facebookUrl) return null;

  return (
    <nav
      aria-label="ช่องทางติดต่อบนโซเชียลมีเดีย"
      aria-hidden={isFooterVisible}
      inert={isFooterVisible}
      className={`fixed bottom-5 right-5 z-50 flex flex-col gap-3 transition-all duration-300 ease-out sm:bottom-7 sm:right-7 motion-reduce:transition-none ${
        isFooterVisible
          ? "invisible translate-y-2 opacity-0"
          : "visible translate-y-0 opacity-100"
      } ${hasContactBar ? "max-md:hidden" : ""}`}
    >
      {lineUrl && (
        <a
          href={lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="ติดต่อผ่าน LINE"
          className={`${bubbleClassName} bg-brand-line text-white hover:bg-brand-line-hover`}
        >
          <svg aria-hidden="true" viewBox="0 0 40 40" className="size-7 sm:size-8">
            <path
              fill="currentColor"
              d="M20 5C11.7 5 5 10.5 5 17.3c0 3.8 2.1 7.2 5.5 9.4l-1.1 5.1c-.1.5.4.9.9.6l5.7-3.1c1.3.3 2.6.5 4 .5 8.3 0 15-5.5 15-12.3S28.3 5 20 5Z"
            />
            <text
              x="20"
              y="20"
              className="fill-brand-line"
              fontFamily="Arial, sans-serif"
              fontSize="7"
              fontWeight="700"
              textAnchor="middle"
            >
              LINE
            </text>
          </svg>
        </a>
      )}

      {facebookUrl && (
        <a
          href={facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="ไปที่ Facebook แฟนเพจ"
          className={`${bubbleClassName} bg-brand-facebook text-white hover:bg-brand-facebook-hover`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-7 sm:size-8"
          >
            <path d="M13.4 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.5 1.6-1.5h1.7V3.2c-.3 0-1.3-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.3H7.2v3.2H10V21h3.4Z" />
          </svg>
        </a>
      )}
    </nav>
  );
}
