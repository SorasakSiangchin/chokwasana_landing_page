"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";

/**
 * Smooth-scrolls to a section of the current landing page. The query string
 * holds the product view (search term, category, page) and is kept unless a
 * new one is given. False when the section is missing.
 */
export function goToSection(sectionId: string, search = window.location.search) {
  const section = document.getElementById(sectionId);
  if (!section) return false;

  window.history.pushState(null, "", `/${search}#${sectionId}`);
  section.scrollIntoView({ behavior: "smooth", block: "start" });
  return true;
}

/** Link click handler: smooth-scrolls to a section when already on "/". */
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

  if (goToSection(sectionId)) event.preventDefault();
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
