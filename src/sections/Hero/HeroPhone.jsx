import HotelRow from '../../components/ui/HotelRow'
import Icon from '../../components/ui/Icon'
import PhoneFrame from '../../components/ui/PhoneFrame'
import { EXAMPLE_STAY, SAMPLE_HOTELS } from '../../data/content'
import { nightsBetween } from '../../lib/dates'
import { formatDateRange, formatGuests, formatNumber } from '../../lib/format'
import { usePointerTilt } from '../../hooks/usePointerTilt'
import styles from './HeroPhone.module.css'

const FILTERS = ['8+', 'Free cancellation', 'Wi-Fi', 'Breakfast']
const NIGHTS = nightsBetween(EXAMPLE_STAY.checkIn, EXAMPLE_STAY.checkOut)
const [FIRST, SECOND] = SAMPLE_HOTELS

function AppScreen() {
  return (
    <div className={styles.app}>
      <div className={styles.status}>
        <b>9:41</b>
        <span>●●● ▮</span>
      </div>

      <header className={styles.appHead}>
        <small>{formatGuests(EXAMPLE_STAY.adults, EXAMPLE_STAY.children)}</small>
        <b>
          {EXAMPLE_STAY.destination} · {formatDateRange(EXAMPLE_STAY.checkIn, EXAMPLE_STAY.checkOut)}
        </b>
      </header>

      <ul className={styles.chips}>
        {FILTERS.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>

      <div className={styles.sortRow}>
        <span>{EXAMPLE_STAY.results} hotels</span>
        <span>
          Recommended <Icon name="info" size={12} />
        </span>
      </div>

      <div className={styles.list}>
        {SAMPLE_HOTELS.slice(0, 3).map((h, i) => (
          <HotelRow
            key={h.id}
            hotel={h}
            nights={NIGHTS}
            photo={i === 0}
            className={styles.hotel}
            style={{ '--i': i }}
          />
        ))}
      </div>

      <nav className={styles.tabbar}>
        <span data-on>List</span>
        <span>Map</span>
        <span>Filters</span>
      </nav>
    </div>
  )
}

/**
 * 3D hero device. Layer stack (outer → inner):
 *   stage  — perspective + scroll-driven "dive" (pure CSS)
 *   rig    — rest pose + spring cursor tilt (CSS vars from usePointerTilt)
 *   float  — idle breathing loop
 *   phone + floating cards at different translateZ depths → real parallax inside one 3D space
 * Decorative: the same information is in the page copy, so it's hidden from assistive tech.
 */
export default function HeroPhone() {
  const stageRef = usePointerTilt({ maxX: 12, maxY: 20 })

  return (
    <div className={styles.stage} ref={stageRef} aria-hidden="true">
      <div className={styles.rig}>
        <div className={styles.float}>
          <PhoneFrame glare className={styles.phone}>
            <AppScreen />
          </PhoneFrame>

          <div className={`${styles.card} ${styles.cardPrice}`}>
            <span className={styles.cardIcon}>
              <Icon name="receipt" size={16} />
            </span>
            <div>
              <b>Total for {NIGHTS} nights</b>
              <small>Taxes and fees included</small>
            </div>
          </div>
          <div className={`${styles.card} ${styles.cardScore}`}>
            <b className={styles.score}>{FIRST.reviewScore}</b>
            <div>
              <b>Review score</b>
              <small>{formatNumber(FIRST.reviews)} guest reviews</small>
            </div>
          </div>
          <div className={`${styles.card} ${styles.cardSponsored}`}>
            <span className={styles.cardIcon}>
              <Icon name="tag" size={16} />
            </span>
            <div>
              <b>“Sponsored” is labelled</b>
              <small>{SECOND.name} · paid placement</small>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.shadow} />
    </div>
  )
}
