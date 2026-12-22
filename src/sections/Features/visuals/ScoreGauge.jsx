import { formatNumber, formatScore, scoreLabel } from '../../../lib/format'
import styles from './Visuals.module.css'

/**
 * Existing review score on a 10-point scale (BRD FR-G-002.4) — and how a hotel
 * without reviews is shown. No aggregation, no new review system (BRD out of scope).
 *
 * @param {{ hotel: import('../../../data/types').Hotel, unrated: import('../../../data/types').Hotel, scale: { min: number, label: string }[] }} props
 */
export default function ScoreGauge({ hotel, unrated, scale }) {
  const score = hotel.reviewScore ?? 0
  return (
    <div className={styles.rating}>
      <div className={styles.gauge}>
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle className={styles.track} cx="60" cy="60" r="52" />
          <circle className={styles.value} cx="60" cy="60" r="52" pathLength="100" style={{ '--v': score / 10 }} />
        </svg>
        <div className={styles.gaugeLabel}>
          <b>{formatScore(hotel.reviewScore)}</b>
          <small>{scoreLabel(score)}</small>
        </div>
      </div>

      <div className={styles.scoreInfo}>
        <p>
          <b>{hotel.name}</b>
          <br />
          <small>{formatNumber(hotel.reviews)} guest reviews</small>
        </p>
        <ul className={styles.scale}>
          {scale.map((s) => (
            <li key={s.min} data-hit={score >= s.min}>
              <span>{s.min}+</span>
              {s.label}
            </li>
          ))}
        </ul>
        <p className={styles.unrated}>
          <b>{unrated.name}</b> · {formatScore(unrated.reviewScore)}
        </p>
      </div>
    </div>
  )
}
