import { isValidCalendarDate, nightsBetween, today as todayISO } from './dates'

// ---------------------------------------------------------------------------
// Search form — BRD v0.2, FR-G-001.1 … FR-G-001.3
// ---------------------------------------------------------------------------
export const MAX_NIGHTS = 31
export const CHILD_AGE = { min: 0, max: 17 }

/**
 * @param {{ destinationId?: string|null, checkIn: string, checkOut: string, adults: number, childAges: (number|null)[] }} q
 * @param {string} [today]
 * @returns {Record<string, string>} field → message; empty when valid
 */
export function validateSearch(q, today = todayISO()) {
  const errors = {}
  if (!q.destinationId) errors.destination = 'Choose a destination from the suggestions'

  if (!q.checkIn) errors.checkIn = 'Choose a check-in date'
  else if (q.checkIn < today) errors.checkIn = 'Check-in cannot be in the past'

  if (!q.checkOut) errors.checkOut = 'Choose a check-out date'
  else if (q.checkIn && q.checkOut <= q.checkIn) errors.checkOut = 'Check-out must be after check-in'
  else if (q.checkIn && nightsBetween(q.checkIn, q.checkOut) > MAX_NIGHTS)
    errors.checkOut = `A stay can be up to ${MAX_NIGHTS} nights`

  if (q.adults < 1) errors.guests = 'At least one adult is required'
  else if (q.childAges.some((a) => a === null || a < CHILD_AGE.min || a > CHILD_AGE.max))
    errors.guests = "Select each child's age"

  return errors
}

// ---------------------------------------------------------------------------
// Registration date of birth — documentation/date-of-birth-requirements.md
// Checks run in the documented order; the first failure wins.
// Client-side mirror only: the server (UTC date) stays the source of truth.
// ---------------------------------------------------------------------------
export const MIN_AGE = 18
export const MAX_AGE = 120

/** Full years on `onDate`; a 29 Feb birthday turns a year older on 1 Mar in non-leap years. */
export function ageOn(dobISO, onDateISO) {
  const [by, bm, bd] = dobISO.split('-').map(Number)
  const [y, m, d] = onDateISO.split('-').map(Number)
  let age = y - by
  if (m < bm || (m === bm && d < bd)) age -= 1
  return age
}

/**
 * @param {unknown} value
 * @param {string} [onDate] registration date, ISO
 * @returns {{ code: 'VALIDATION_ERROR' | 'USER_UNDERAGE', message: string } | null}
 */
export function validateDateOfBirth(value, onDate = todayISO()) {
  /** @param {string} message @param {'VALIDATION_ERROR' | 'USER_UNDERAGE'} [code] */
  const fail = (message, code = 'VALIDATION_ERROR') => ({ code, message })

  if (value === undefined || value === null || (typeof value === 'string' && value.trim() === ''))
    return fail('Date of birth is required')
  if (typeof value !== 'string') return fail('Date of birth must be a string')
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return fail('Date of birth must be in YYYY-MM-DD format')
  if (!isValidCalendarDate(value)) return fail('Date of birth must be a valid calendar date')
  if (value > onDate) return fail('Date of birth cannot be in the future')
  if (ageOn(value, onDate) > MAX_AGE) return fail('Date of birth must be a realistic date')
  if (ageOn(value, onDate) < MIN_AGE) return fail('You must be at least 18 years old to register', 'USER_UNDERAGE')
  return null
}
