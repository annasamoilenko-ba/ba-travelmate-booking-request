import { formatDistance, formatMoney, formatScore } from '../../lib/format'
import { stayTotal } from '../../lib/pricing'
import styles from './HotelRow.module.css'

/**
 * Hotel card in the shape required by BRD FR-G-002 … FR-G-007:
 * photo/placeholder, review score or "No reviews yet", distance to centre,
 * total price for the stay incl. taxes, "Sponsored" label, partner-backed tag, availability.
 *
 * @param {{
 *   hotel: import('../../data/types').Hotel,
 *   nights: number,
 *   currency?: string,
 *   photo?: boolean,
 *   style?: import('react').CSSProperties,
 *   className?: string,
 * }} props
 */
export default function HotelRow({ hotel, nights, currency = 'USD', photo = false, className = '', style }) {
  const { name, reviewScore, distanceKm, freeCancellation, tag, sponsored, available, gradient } = hotel
  const thumb = { '--thumb': `linear-gradient(135deg, ${gradient})` }

  return (
    <article
      className={`${styles.hotel} ${className}`.trim()}
      data-photo={photo}
      data-available={available}
      style={style}
    >
      <div className={styles.media} style={thumb}>
        {photo && sponsored && <span className={styles.sponsored}>Sponsored</span>}
      </div>

      <div className={styles.body}>
        <div className={styles.titleRow}>
          <b className={styles.name}>{name}</b>
          {!photo && sponsored && <span className={styles.sponsored}>Sponsored</span>}
        </div>
        <small className={styles.meta}>
          <span className={styles.score} data-empty={reviewScore == null}>
            {formatScore(reviewScore)}
          </span>
          <span>{formatDistance(distanceKm)} from centre</span>
        </small>
        {available && (freeCancellation || tag) && (
          <small className={styles.tags}>
            {freeCancellation && <span className={styles.ok}>Free cancellation</span>}
            {tag && <span className={styles.tag}>{tag}</span>}
          </small>
        )}
      </div>

      <div className={styles.price}>
        {available ? (
          <>
            <b>{formatMoney(stayTotal(hotel, nights), currency)}</b>
            <small>{nights} nights · taxes incl.</small>
          </>
        ) : (
          <small className={styles.soldOut}>No rooms available</small>
        )}
      </div>
    </article>
  )
}
