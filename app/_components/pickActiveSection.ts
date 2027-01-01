/**
 * Pure scroll-spy decision: `ids` are in priority order, `intersecting` is the
 * set of section ids currently crossing the observer band. At the very bottom
 * of the page the last section wins, because a short final section can never
 * reach the band.
 */
export function pickActiveSection(
  ids: readonly string[],
  intersecting: ReadonlySet<string>,
  atBottom: boolean,
): string | null {
  if (ids.length === 0) return null;
  if (atBottom) return ids[ids.length - 1];
  return ids.find((id) => intersecting.has(id)) ?? null;
}
