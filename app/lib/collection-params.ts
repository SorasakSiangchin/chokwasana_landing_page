/** Reads the selected tab and page from the URL, ignoring anything invalid. */
export function readCollectionParams<C extends string>(
  search: { get(name: string): string | null },
  categories: readonly C[],
  items: readonly { category: C }[],
  perPage: number,
): { category: C | null; page: number } {
  const requested = search.get("category");
  const category = categories.find((name) => name === requested) ?? null;
  const count = category
    ? items.filter((item) => item.category === category).length
    : items.length;
  const pageCount = Math.max(1, Math.ceil(count / perPage));
  const page = Number(search.get("page"));

  return {
    category,
    page: Number.isInteger(page) && page > 0 ? Math.min(page, pageCount) : 1,
  };
}

/** Query string for a view; empty for the default one. */
export function collectionSearch(
  category: string | null,
  page: number,
  query = "",
): string {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (category) params.set("category", category);
  if (page > 1) params.set("page", String(page));
  const search = params.toString();
  return search ? `?${search}` : "";
}
