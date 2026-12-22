import { useId, useImperativeHandle, useRef, useState } from 'react'
import Icon from '../../../components/ui/Icon'
import { addDays } from '../../../lib/dates'
import { formatDateRange, formatGuests } from '../../../lib/format'
import { MAX_NIGHTS, validateSearch } from '../../../lib/validation'
import { useToday } from '../../../hooks/useToday'
import DestinationField from './DestinationField'
import GuestsField from './GuestsField'
import styles from './SearchForm.module.css'

/** @typedef {import('./searchQuery').SearchQuery} SearchQuery */

/**
 * Hotel search form (BRD FR-G-001). Client-side only: it validates the query and shows a summary —
 * the landing page has no search backend, and says so instead of pretending.
 * Controlled: values survive submit and can be set from outside (e.g. a destination card).
 * Exposes `focusDestination()` / `focusDates()` through a React 19 ref prop.
 *
 * @param {{
 *   query: SearchQuery,
 *   onQueryChange: (q: SearchQuery) => void,
 *   ref?: import('react').Ref<{ focusDestination: () => void, focusDates: () => void }>,
 * }} props
 */
export default function SearchForm({ query, onQueryChange, ref }) {
  const id = useId()
  const today = useToday()
  const [errors, setErrors] = useState(/** @type {Record<string, string>} */ ({}))
  const [result, setResult] = useState('')
  const destinationRef = useRef(/** @type {HTMLInputElement | null} */ (null))
  const checkInRef = useRef(/** @type {HTMLInputElement | null} */ (null))

  useImperativeHandle(ref, () => ({
    focusDestination: () => destinationRef.current?.focus(),
    focusDates: () => checkInRef.current?.focus(),
  }))

  // Sensible defaults appear only once we know the visitor's real "today" (after hydration).
  const checkIn = query.checkIn || (today ? addDays(today, 14) : '')
  const checkOut = query.checkOut || (checkIn ? addDays(checkIn, 4) : '')

  const update = (patch) => {
    onQueryChange({ ...query, checkIn, checkOut, ...patch })
    setResult('')
    if (Object.keys(errors).length) setErrors({})
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validateSearch(
      { destinationId: query.destination.id, checkIn, checkOut, adults: query.adults, childAges: query.childAges },
      today ?? undefined,
    )
    setErrors(found)
    if (Object.keys(found).length) {
      setResult('')
      if (found.destination) destinationRef.current?.focus()
      else if (found.checkIn || found.checkOut) checkInRef.current?.focus()
      return
    }

    setResult(
      `${query.destination.label} · ${formatDateRange(checkIn, checkOut)} · ${formatGuests(query.adults, query.childAges.length)} — ` +
        'search results are not connected in this preview.',
    )
  }

  return (
    <form className={styles.search} onSubmit={submit} role="search" aria-label="Hotel search" noValidate>
      <DestinationField
        inputRef={destinationRef}
        value={query.destination}
        error={errors.destination}
        onChange={(destination) => update({ destination })}
      />

      <div className={styles.field} data-invalid={Boolean(errors.checkIn)}>
        <label htmlFor={`${id}-in`}>Check-in</label>
        <input
          ref={checkInRef}
          id={`${id}-in`}
          name="checkIn"
          type="date"
          min={today ?? undefined}
          value={checkIn}
          aria-invalid={Boolean(errors.checkIn) || undefined}
          aria-describedby={errors.checkIn ? `${id}-in-error` : undefined}
          onChange={(e) => {
            const next = e.target.value
            // keep the stay length valid when check-in moves past check-out
            update({ checkIn: next, checkOut: next && checkOut <= next ? addDays(next, 1) : checkOut })
          }}
        />
        {errors.checkIn && (
          <span id={`${id}-in-error`} className={styles.error}>
            {errors.checkIn}
          </span>
        )}
      </div>

      <div className={styles.field} data-invalid={Boolean(errors.checkOut)}>
        <label htmlFor={`${id}-out`}>Check-out</label>
        <input
          id={`${id}-out`}
          name="checkOut"
          type="date"
          min={checkIn ? addDays(checkIn, 1) : undefined}
          max={checkIn ? addDays(checkIn, MAX_NIGHTS) : undefined}
          value={checkOut}
          aria-invalid={Boolean(errors.checkOut) || undefined}
          aria-describedby={errors.checkOut ? `${id}-out-error` : undefined}
          onChange={(e) => update({ checkOut: e.target.value })}
        />
        {errors.checkOut && (
          <span id={`${id}-out-error`} className={styles.error}>
            {errors.checkOut}
          </span>
        )}
      </div>

      <GuestsField
        adults={query.adults}
        childAges={query.childAges}
        error={errors.guests}
        onChange={({ adults, childAges }) => update({ adults, childAges })}
      />

      <button className={`btn btn--primary ${styles.submit}`} type="submit">
        Search <Icon name="arrow" strokeWidth={2.4} />
      </button>

      <p className={styles.result} role="status">
        {result}
      </p>
    </form>
  )
}
