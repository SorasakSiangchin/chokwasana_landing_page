/**
 * Stones to suggest on a product page: same category first, then others. Both
 * groups start after the current stone and wrap around, so pages vary.
 */
export function relatedStones<T extends { id: string; category: string }>(
  stones: readonly T[],
  id: string,
  limit: number,
): T[] {
  const index = stones.findIndex((stone) => stone.id === id);
  if (index < 0) return [];

  const { category } = stones[index];
  const others = [...stones.slice(index + 1), ...stones.slice(0, index)];
  return [
    ...others.filter((stone) => stone.category === category),
    ...others.filter((stone) => stone.category !== category),
  ].slice(0, limit);
}
