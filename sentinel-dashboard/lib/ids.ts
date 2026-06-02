export function newId(prefix?: string) {
  // In modern browsers (and Node 19+), this is stable + collision-resistant.
  const uuid = globalThis.crypto?.randomUUID?.();
  if (uuid) return prefix ? `${prefix}_${uuid}` : uuid;

  // Fallback: extremely low collision probability for client-only usage.
  const rand = Math.random().toString(16).slice(2);
  const time = Date.now().toString(16);
  const fallback = `${time}-${rand}-${rand}`;
  return prefix ? `${prefix}_${fallback}` : fallback;
}

export function ensureUniqueIds<T extends { id?: string }>(
  items: T[],
  makeId: () => string
): Array<T & { id: string }> {
  const seen = new Set<string>();
  return items.map((item) => {
    const current = typeof item.id === "string" ? item.id : "";
    if (current && !seen.has(current)) {
      seen.add(current);
      return item as T & { id: string };
    }

    let next = makeId();
    while (seen.has(next)) next = makeId();
    seen.add(next);
    return { ...item, id: next } as T & { id: string };
  });
}

