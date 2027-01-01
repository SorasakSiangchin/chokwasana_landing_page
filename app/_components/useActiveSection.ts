"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { pickActiveSection } from "./pickActiveSection";

/**
 * Returns the id (from `ids`, in priority order) of the section currently
 * crossing the upper-middle band of the viewport, or null when none does or
 * when not on the landing page ("/").
 */
export function useActiveSection(ids: string[]): string | null {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState<string | null>(null);
  const idsKey = ids.join("|");

  useEffect(() => {
    if (!isHome) return;

    const sectionIds = idsKey.split("|");
    const intersecting = new Set<string>();

    const update = () => {
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2;
      setActive(pickActiveSection(sectionIds, intersecting, atBottom));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) intersecting.add(entry.target.id);
          else intersecting.delete(entry.target.id);
        }
        update();
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );

    for (const id of sectionIds) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    window.addEventListener("scroll", update, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [isHome, idsKey]);

  return isHome ? active : null;
}
