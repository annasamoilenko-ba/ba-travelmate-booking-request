import { describe, expect, it } from 'vitest'
import { addDays, isValidCalendarDate, nightsBetween, toISODate } from './dates'
import { formatDateRange, formatMoney, formatScore } from './format'
import { stayTotal } from './pricing'
import { createSpring } from './spring'
import { ageOn, validateDateOfBirth, validateSearch } from './validation'

describe('dates', () => {
  it('formats in local time, not UTC', () => {
    // 00:30 local on 1 Jan — toISOString() would give 31 Dec in UTC+ zones
    expect(toISODate(new Date(2027, 0, 1, 0, 30))).toBe('2027-01-01')
  })
  it('adds days and counts nights', () => {
    expect(addDays('2027-02-27', 2)).toBe('2027-03-01')
    expect(nightsBetween('2027-05-12', '2027-05-16')).toBe(4)
  })
  it('rejects impossible calendar dates', () => {
    expect(isValidCalendarDate('2001-02-29')).toBe(false)
    expect(isValidCalendarDate('2000-02-29')).toBe(true)
  })
})

describe('pricing & format', () => {
  const hotel = { nightly: 112, taxesPerNight: 4 }
  it('total includes taxes for every night', () => expect(stayTotal(hotel, 4)).toBe(464))
  it('formats money in the chosen currency', () => {
    expect(formatMoney(464)).toBe('$464')
    expect(formatMoney(100, 'EUR')).toBe('€92')
  })
  it('emits only plain spaces — Node and browser ICU differ on thin/narrow spaces (hydration)', () => {
    expect(formatDateRange('2027-05-12', '2027-05-16')).not.toMatch(/[\u2009\u202f\u00a0]/)
    expect(formatMoney(4150, 'UAH')).not.toMatch(/[\u2009\u202f\u00a0]/)
  })
  it('shows "No reviews yet" when there is no score', () => {
    expect(formatScore(null)).toBe('No reviews yet')
    expect(formatScore(9)).toBe('9.0')
  })
})

describe('spring', () => {
  it('converges to the target and comes to rest', () => {
    const s = createSpring({ stiffness: 60, damping: 10 })
    for (let i = 0; i < 600; i++) s.step(1, 1 / 60)
    expect(s.value).toBeCloseTo(1, 3)
    expect(s.isAtRest(1)).toBe(true)
  })
  it('overshoots (under-damped) on the way', () => {
    const s = createSpring({ stiffness: 60, damping: 10 })
    let max = 0
    for (let i = 0; i < 120; i++) max = Math.max(max, s.step(1, 1 / 60))
    expect(max).toBeGreaterThan(1)
  })
})

describe('search validation (BRD FR-G-001)', () => {
  const base = { destinationId: 'lisbon', checkIn: '2027-05-12', checkOut: '2027-05-16', adults: 2, childAges: [] }
  const TODAY = '2027-01-10'

  it('accepts a valid query', () => expect(validateSearch(base, TODAY)).toEqual({}))
  it('requires a destination picked from suggestions', () =>
    expect(validateSearch({ ...base, destinationId: null }, TODAY).destination).toMatch(/suggestions/))
  it('rejects check-in in the past', () =>
    expect(validateSearch({ ...base, checkIn: '2027-01-09' }, TODAY).checkIn).toMatch(/past/))
  it('requires check-out after check-in', () =>
    expect(validateSearch({ ...base, checkOut: '2027-05-01' }, TODAY).checkOut).toMatch(/after check-in/))
  it('limits a stay to 31 nights', () => {
    expect(validateSearch({ ...base, checkOut: addDays(base.checkIn, 31) }, TODAY)).toEqual({})
    expect(validateSearch({ ...base, checkOut: addDays(base.checkIn, 32) }, TODAY).checkOut).toMatch(/31 nights/)
  })
  it("requires every child's age (0–17)", () =>
    expect(validateSearch({ ...base, childAges: [6, null] }, TODAY).guests).toMatch(/age/))
})

describe('date of birth (documentation/date-of-birth-requirements.md)', () => {
  const ON = '2026-12-15'
  const cases = [
    [undefined, 'VALIDATION_ERROR', 'Date of birth is required'],
    ['  ', 'VALIDATION_ERROR', 'Date of birth is required'],
    [true, 'VALIDATION_ERROR', 'Date of birth must be a string'],
    ['21/08/1995', 'VALIDATION_ERROR', 'Date of birth must be in YYYY-MM-DD format'],
    ['2001-02-29', 'VALIDATION_ERROR', 'Date of birth must be a valid calendar date'],
    ['2027-01-01', 'VALIDATION_ERROR', 'Date of birth cannot be in the future'],
    ['1095-08-21', 'VALIDATION_ERROR', 'Date of birth must be a realistic date'],
    ['2010-01-01', 'USER_UNDERAGE', 'You must be at least 18 years old to register'],
  ]
  it.each(cases)('%s → %s', (value, code, message) => {
    expect(validateDateOfBirth(value, ON)).toEqual({ code, message })
  })
  it('accepts an adult', () => expect(validateDateOfBirth('1995-08-21', ON)).toBeNull())
  it('can register on the 18th birthday', () => expect(validateDateOfBirth('2008-12-15', ON)).toBeNull())
  it('29 Feb birthday turns 18 on 1 March in a non-leap year', () => {
    expect(ageOn('2008-02-29', '2026-02-28')).toBe(17)
    expect(ageOn('2008-02-29', '2026-03-01')).toBe(18)
  })
})
