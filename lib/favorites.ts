export const FAVORITES_STORAGE_KEY = "aurelia_favorites";

export function readFavoriteIds(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((x) => Number(x))
      .filter((n) => Number.isFinite(n));
  } catch {
    return [];
  }
}

export function writeFavoriteIds(ids: number[]) {
  localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids));
}

/** @returns true if now favorited */
export function toggleFavoriteId(id: number): boolean {
  const cur = readFavoriteIds();
  const has = cur.includes(id);
  const next = has ? cur.filter((x) => x !== id) : [...cur, id];
  writeFavoriteIds(next);
  return !has;
}

export function isFavoriteId(id: number): boolean {
  return readFavoriteIds().includes(id);
}
