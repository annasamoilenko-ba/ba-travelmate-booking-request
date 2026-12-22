// Calendar-date helpers. All values are ISO `YYYY-MM-DD` strings in the user's LOCAL time zone —
// `toISOString()` is UTC and shifts the date by a day around midnight in UTC+ zones.

const pad = (n) => String(n).padStart(2, '0')

/** @param {Date} d */
export const toISODate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

/** @param {string} iso */
export const parseISODate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const today = () => toISODate(new Date())

/** @param {string} iso @param {number} days */
export const addDays = (iso, days) => {
  const d = parseISODate(iso)
  d.setDate(d.getDate() + days)
  return toISODate(d)
}

/** Whole nights between two ISO dates. @param {string} from @param {string} to */
export const nightsBetween = (from, to) =>
  Math.round((parseISODate(to).getTime() - parseISODate(from).getTime()) / 86_400_000)

/** True when `iso` is a real calendar date (rejects 2001-02-29). @param {string} iso */
export const isValidCalendarDate = (iso) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d
}
