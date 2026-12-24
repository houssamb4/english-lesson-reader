export function shuffle<T>(items: readonly T[]): T[] {
  const next = [...items]
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    const current = next[i]
    const other = next[j]
    if (current !== undefined && other !== undefined) {
      next[i] = other
      next[j] = current
    }
  }
  return next
}

export function shuffleAwayFromOrder<T>(items: readonly T[], isSameOrder: (candidate: T[]) => boolean): T[] {
  if (items.length < 2) return [...items]
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const candidate = shuffle(items)
    if (!isSameOrder(candidate)) return candidate
  }
  const [first, ...rest] = items
  return first === undefined ? [...items] : [...rest, first]
}
