"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FacebookIcon, LineIcon } from "./BrandIcons";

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
          <LineIcon className="size-7 sm:size-8" />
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
          <FacebookIcon className="size-7 sm:size-8" />
        </a>
      )}
    </nav>
  );
}
