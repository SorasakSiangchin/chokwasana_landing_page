// NFKC makes both ways of typing sara am compare equal.
function normalize(text: string): string {
  return text.normalize("NFKC").toLowerCase().trim();
}

// Thai has no spaces between words, so splitting on them is only a fallback.
// Segment before normalize(): NFKC decomposes sara am and confuses the segmenter.
function splitWords(query: string): string[] {
  const text = query.normalize("NFC");
  if (!Intl.Segmenter) return text.split(/\s+/).map(normalize).filter(Boolean);

  const segmenter = new Intl.Segmenter("th", { granularity: "word" });
  return Array.from(segmenter.segment(text))
    .filter((part) => part.isWordLike)
    .map((part) => normalize(part.segment));
}

/**
 * Items whose text has every word of the query, those containing the whole
 * phrase first. A blank query returns everything.
 */
export function searchStones<T>(
  items: readonly T[],
  query: string,
  textOf: (item: T) => string,
): T[] {
  const phrase = normalize(query);
  if (!phrase) return [...items];

  const words = splitWords(query);
  const whole: T[] = [];
  const scattered: T[] = [];
  for (const item of items) {
    const text = normalize(textOf(item));
    if (text.includes(phrase)) whole.push(item);
    // Punctuation has no words, and [].every() would match every item.
    else if (words.length && words.every((word) => text.includes(word))) {
      scattered.push(item);
    }
  }
  return [...whole, ...scattered];
}
