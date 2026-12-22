// Locale-aware formatting. Every number, price and date on the page goes through here,
// so switching language or currency (BRD FR-G-008/009) is a data change, not a code change.
import { parseISODate } from './dates'

export const LOCALE = 'en-US'

// ICU versions differ in which space they emit (U+2009 thin, U+202F narrow no-break, U+00A0).
// Node (pre-render) and the browser must produce identical text, or hydration fails.
const SPECIAL_SPACES = /[\u2009\u202f\u00a0]/g
const clean = (s) => s.replace(SPECIAL_SPACES, ' ')

/** Demo conversion rates from the base currency (USD). Real rates come from the pricing API. */
export const CURRENCIES = [
  { code: 'USD', rate: 1 },
  { code: 'EUR', rate: 0.92 },
  { code: 'UAH', rate: 41.5 },
]

const cache = new Map()
const nf = (key, opts) => {
  if (!cache.has(key)) cache.set(key, new Intl.NumberFormat(LOCALE, opts))
  return cache.get(key)
}

/** @param {number} amountUSD @param {string} [currency] */
export function formatMoney(amountUSD, currency = 'USD') {
  const { rate } = CURRENCIES.find((c) => c.code === currency) ?? CURRENCIES[0]
  return clean(
    nf(`money-${currency}`, { style: 'currency', currency, maximumFractionDigits: 0 }).format(amountUSD * rate),
  )
}

/** @param {number} n */
export const formatNumber = (n) => nf('number', {}).format(n)

/** @param {number} n */
export const formatCompact = (n) => nf('compact', { notation: 'compact', maximumFractionDigits: 1 }).format(n)

/** @param {number} km */
export const formatDistance = (km) => `${nf('km', { maximumFractionDigits: 1 }).format(km)} km`

/** Review score on the existing 10-point scale (BRD FR-G-002.4). @param {number|null} score */
export const formatScore = (score) =>
  score == null ? 'No reviews yet' : nf('score', { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(score)

/** "12–16 May" @param {string} from @param {string} to */
export function formatDateRange(from, to) {
  const dtf = new Intl.DateTimeFormat(LOCALE, { day: 'numeric', month: 'short' })
  return clean(dtf.formatRange(parseISODate(from), parseISODate(to)))
}

/** "2 adults · 1 child" @param {number} adults @param {number} children */
export function formatGuests(adults, children) {
  const pr = new Intl.PluralRules(LOCALE)
  const a = `${adults} ${pr.select(adults) === 'one' ? 'adult' : 'adults'}`
  if (!children) return a
  return `${a} · ${children} ${pr.select(children) === 'one' ? 'child' : 'children'}`
}

/** Score label used by the existing review system. @param {number} score */
export const scoreLabel = (score) =>
  score >= 9 ? 'Superb' : score >= 8 ? 'Very good' : score >= 7 ? 'Good' : 'Review score'
