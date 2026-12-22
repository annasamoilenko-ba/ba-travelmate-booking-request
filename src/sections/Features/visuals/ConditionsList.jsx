import Icon from '../../../components/ui/Icon'
import { formatMoney } from '../../../lib/format'
import { stayTotal } from '../../../lib/pricing'
import styles from './Visuals.module.css'

/**
 * Booking conditions surfaced up front, ending with the all-in total (BRD FR-G-002.3).
 * The total is derived from the hotel data — never typed by hand.
 *
 * @param {{ items: { label: string, detail: string }[], hotel: import('../../../data/types').Hotel, nights: number }} props
 */
export default function ConditionsList({ items, hotel, nights }) {
  return (
    <div className={styles.conditions}>
      <ul>
        {items.map((c, i) => (
          <li key={c.label} style={{ '--i': i }}>
            <span className={styles.check}>
              <Icon name="check" size={14} strokeWidth={3} />
            </span>
            <span>
              <b>{c.label}</b>
              <small>{c.detail}</small>
            </span>
          </li>
        ))}
      </ul>
      <p className={styles.footer}>
        <span>
          {hotel.name} · {nights} nights, taxes incl.
        </span>
        <b className={styles.total}>{formatMoney(stayTotal(hotel, nights))}</b>
      </p>
    </div>
  )
}
