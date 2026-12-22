import { useEffect, useId, useRef, useState } from 'react'
import Icon from '../../../components/ui/Icon'
import { formatGuests } from '../../../lib/format'
import { CHILD_AGE } from '../../../lib/validation'
import styles from './SearchForm.module.css'

const AGES = Array.from({ length: CHILD_AGE.max - CHILD_AGE.min + 1 }, (_, i) => CHILD_AGE.min + i)
const LIMITS = { adults: { min: 1, max: 10 }, children: { min: 0, max: 6 } }

function Stepper({ label, value, min, max, onChange }) {
  const labelId = useId()
  return (
    <div className={styles.stepper}>
      <span id={labelId}>{label}</span>
      <div role="group" aria-labelledby={labelId}>
        <button
          type="button"
          onClick={() => onChange(value - 1)}
          disabled={value <= min}
          aria-label={`Fewer ${label.toLowerCase()}`}
        >
          <Icon name="minus" size={16} />
        </button>
        <output aria-live="polite">{value}</output>
        <button
          type="button"
          onClick={() => onChange(value + 1)}
          disabled={value >= max}
          aria-label={`More ${label.toLowerCase()}`}
        >
          <Icon name="plus" size={16} />
        </button>
      </div>
    </div>
  )
}

/**
 * Adults, children and each child's age (BRD FR-G-001.3) in a disclosure panel.
 * @param {{ adults: number, childAges: (number|null)[], onChange: (v: { adults: number, childAges: (number|null)[] }) => void, error?: string }} props
 */
export default function GuestsField({ adults, childAges, onChange, error }) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const rootRef = useRef(/** @type {HTMLDivElement | null} */ (null))

  // close on outside click / Esc
  useEffect(() => {
    if (!open) return
    const onDown = (e) => !rootRef.current?.contains(e.target) && setOpen(false)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const setChildren = (n) => onChange({ adults, childAges: Array.from({ length: n }, (_, i) => childAges[i] ?? null) })
  const setAge = (index, age) => onChange({ adults, childAges: childAges.map((a, i) => (i === index ? age : a)) })

  return (
    <div className={`${styles.field} ${styles.guests}`} ref={rootRef} data-invalid={Boolean(error)}>
      <span className={styles.label} id={`${id}-label`}>
        Guests
      </span>
      <button
        type="button"
        className={styles.guestsButton}
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-describedby={error ? `${id}-error` : undefined}
        onClick={() => setOpen((o) => !o)}
      >
        <span id={`${id}-value`}>{formatGuests(adults, childAges.length)}</span>
      </button>
      {error && (
        <span id={`${id}-error`} className={styles.error}>
          {error}
        </span>
      )}

      <div id={`${id}-panel`} className={styles.panel} hidden={!open}>
        <Stepper
          label="Adults"
          value={adults}
          {...LIMITS.adults}
          onChange={(n) => onChange({ adults: n, childAges })}
        />
        <Stepper label="Children" value={childAges.length} {...LIMITS.children} onChange={setChildren} />

        {childAges.map((age, i) => (
          <label key={i} className={styles.age}>
            Age of child {i + 1}
            <select
              value={age ?? ''}
              onChange={(e) => setAge(i, e.target.value === '' ? null : Number(e.target.value))}
              required
            >
              <option value="" disabled>
                Select age
              </option>
              {AGES.map((a) => (
                <option key={a} value={a}>
                  {a === 0 ? 'Under 1' : `${a} years`}
                </option>
              ))}
            </select>
          </label>
        ))}
        {childAges.length > 0 && <p className={styles.panelNote}>Children’s ages affect the price.</p>}

        <button type="button" className={`btn btn--light ${styles.done}`} onClick={() => setOpen(false)}>
          Done
        </button>
      </div>
    </div>
  )
}
