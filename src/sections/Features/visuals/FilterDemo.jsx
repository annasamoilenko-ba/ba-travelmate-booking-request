import { useId, useMemo, useState } from 'react'
import { formatMoney } from '../../../lib/format'
import styles from './Visuals.module.css'

const PREDICATES = {
  score: (h) => (h.reviewScore ?? 0) >= 8,
  cancel: (h) => h.freeCancellation,
  wifi: (h) => h.amenities.includes('wifi'),
  parking: (h) => h.amenities.includes('parking'),
  breakfast: (h) => h.amenities.includes('breakfast'),
}

/**
 * Working mini version of the BRD filters (FR-G-003.1 … 003.6) over the example hotels.
 * @param {{
 *   hotels: import('../../../data/types').Hotel[],
 *   price: { min: number, max: number, from: number, to: number },
 *   toggles: { id: string, label: string, on: boolean }[],
 * }} props
 */
export default function FilterDemo({ hotels, price, toggles }) {
  const id = useId()
  const [range, setRange] = useState({ from: price.from, to: price.to })
  const [active, setActive] = useState(() => new Set(toggles.filter((t) => t.on).map((t) => t.id)))

  const matching = useMemo(
    () =>
      hotels.filter(
        (h) =>
          h.available &&
          h.nightly >= range.from &&
          h.nightly <= range.to &&
          [...active].every((key) => PREDICATES[key](h)),
      ).length,
    [hotels, range, active],
  )

  const toggle = (key) =>
    setActive((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })

  const pct = (v) => ((v - price.min) / (price.max - price.min)) * 100

  return (
    <div className={styles.filters}>
      <div className={styles.range}>
        <div className={styles.rangeHead}>
          <span>Price per night</span>
          <b>
            {formatMoney(range.from)} – {formatMoney(range.to)}
          </b>
        </div>
        <div className={styles.slider} style={{ '--from': `${pct(range.from)}%`, '--to': `${pct(range.to)}%` }}>
          <input
            type="range"
            aria-label="Minimum price per night"
            min={price.min}
            max={price.max}
            step={5}
            value={range.from}
            onChange={(e) => setRange((r) => ({ ...r, from: Math.min(Number(e.target.value), r.to - 5) }))}
          />
          <input
            type="range"
            aria-label="Maximum price per night"
            min={price.min}
            max={price.max}
            step={5}
            value={range.to}
            onChange={(e) => setRange((r) => ({ ...r, to: Math.max(Number(e.target.value), r.from + 5) }))}
          />
        </div>
      </div>

      <ul className={styles.toggles}>
        {toggles.map((t) => (
          <li key={t.id}>
            <label htmlFor={`${id}-${t.id}`}>{t.label}</label>
            <input
              id={`${id}-${t.id}`}
              type="checkbox"
              role="switch"
              checked={active.has(t.id)}
              onChange={() => toggle(t.id)}
            />
          </li>
        ))}
      </ul>

      <p className={styles.footer} role="status">
        <span className="note">Example hotels</span>
        <b className={styles.count}>
          {matching} of {hotels.length} match
        </b>
      </p>
    </div>
  )
}
