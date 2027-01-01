"use client";

import { useEffect } from "react";

const STAGGER_MS = 80;
const MAX_DELAY_MS = 400;

/**
 * Reveals `[data-reveal]` elements as they scroll into view. Only elements
 * still below the fold get hidden, so visible content never blinks and the
 * page stays complete without JavaScript. Styles live in globals.css.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    ).filter(
      (element) => element.getBoundingClientRect().top >= window.innerHeight,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, order) => {
            const element = entry.target as HTMLElement;
            element.style.animationDelay = `${Math.min(order * STAGGER_MS, MAX_DELAY_MS)}ms`;
            element.dataset.reveal = "shown";
            observer.unobserve(element);
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    for (const element of targets) {
      element.dataset.reveal = "hidden";
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of targets) {
        if (element.dataset.reveal === "hidden") element.dataset.reveal = "";
      }
    };
  }, []);

  return null;
}
