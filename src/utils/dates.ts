const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** Parses "YYYY-MM" or "YYYY-MM-DD" as a local date (not UTC). */
export function parseLocal(iso: string): Date {
  const [y, m = 1, d = 1] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

/** "2025-07" → "Jul 2025" */
export function formatMonth(iso: string): string {
  const d = parseLocal(iso)
  return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`
}

export function plural(n: number, word: string): string {
  return `${n} ${word}${n === 1 ? '' : 's'}`
}

/** Whole months from start to now, shown as "1 year 5 months". */
export function durationSince(startIso: string, now = new Date()): string {
  const start = parseLocal(startIso)
  const months = Math.max(
    1,
    (now.getFullYear() - start.getFullYear()) * 12 + now.getMonth() - start.getMonth(),
  )
  const years = Math.floor(months / 12)
  const rest = months % 12
  return [years ? plural(years, 'year') : '', rest ? plural(rest, 'month') : ''].filter(Boolean).join(' ')
}
