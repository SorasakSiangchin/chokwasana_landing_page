"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";

/**
 * Smooth-scrolls to a landing section when already on "/". Keeps the query
 * string, which holds the selected product category.
 */
export function scrollToSection(
  event: MouseEvent<HTMLAnchorElement>,
  sectionId: string,
) {
  if (
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    window.location.pathname !== "/"
  ) {
    return;
  }

  const section = document.getElementById(sectionId);
  if (!section) return;

  event.preventDefault();
  window.history.pushState(null, "", `/${window.location.search}#${sectionId}`);
  section.scrollIntoView({ behavior: "smooth", block: "start" });
}

type SectionLinkProps = Omit<ComponentProps<typeof Link>, "href" | "onClick"> & {
  sectionId: string;
};

export default function SectionLink({ sectionId, ...props }: SectionLinkProps) {
  return (
    <Link
      {...props}
      href={`/#${sectionId}`}
      onClick={(event) => scrollToSection(event, sectionId)}
    />
  );
}
