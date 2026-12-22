import HotelRow from '../../components/ui/HotelRow'
import Icon from '../../components/ui/Icon'
import PhoneFrame from '../../components/ui/PhoneFrame'
import { EXAMPLE_STAY, SAMPLE_HOTELS } from '../../data/content'
import { nightsBetween } from '../../lib/dates'
import { formatDateRange, formatDistance, formatGuests, formatMoney, formatScore, scoreLabel } from '../../lib/format'
import { stayTotal } from '../../lib/pricing'
import styles from './PhoneMockup.module.css'

const NIGHTS = nightsBetween(EXAMPLE_STAY.checkIn, EXAMPLE_STAY.checkOut)
const CHOSEN = SAMPLE_HOTELS[0]

const Screen = ({ active, children }) => (
  <div className={styles.screen} data-active={active}>
    {children}
  </div>
)

/** Decorative device preview (PhoneFrame is aria-hidden) — the step list carries the meaning. */
export default function PhoneMockup({ step }) {
  return (
    <PhoneFrame className={styles.phone}>
      <Screen active={step === 0}>
        <h4>Where are you going?</h4>
        <div className={styles.input}>
          <span>Destination</span>
          <b>{EXAMPLE_STAY.destination}, Portugal</b>
        </div>
        <ul className={styles.suggest}>
          <li data-on>
            <b>Lisbon</b>
            <small>City · Portugal</small>
          </li>
          <li>
            <b>Lisbon Oriente</b>
            <small>Area · Lisbon</small>
          </li>
        </ul>
        <div className={styles.input}>
          <span>Dates</span>
          <b>
            {formatDateRange(EXAMPLE_STAY.checkIn, EXAMPLE_STAY.checkOut)} · {NIGHTS} nights
          </b>
        </div>
        <div className={styles.input}>
          <span>Guests</span>
          <b>{formatGuests(2, 1)} (age 6)</b>
        </div>
        <div className={`btn btn--primary ${styles.fakeBtn}`}>Search</div>
      </Screen>

      <Screen active={step === 1}>
        <h4>{EXAMPLE_STAY.results} hotels</h4>
        <div className={styles.sortRow}>
          <span className={styles.chip} data-on>
            8+
          </span>
          <span className={styles.chip} data-on>
            Free cancellation
          </span>
          <span className={styles.chip}>Wi-Fi</span>
        </div>
        <p className={styles.sortNote}>
          <Icon name="info" size={12} /> Sorted by <b>Recommended</b> — how we rank
        </p>
        <div className={styles.list}>
          {SAMPLE_HOTELS.map((h) => (
            <HotelRow key={h.id} hotel={h} nights={NIGHTS} />
          ))}
        </div>
      </Screen>

      <Screen active={step === 2}>
        <div className={styles.detailPhoto} style={{ '--thumb': `linear-gradient(135deg, ${CHOSEN.gradient})` }} />
        <h4>{CHOSEN.name}</h4>
        <p className={styles.detailMeta}>
          <span className={styles.score}>{formatScore(CHOSEN.reviewScore)}</span> {scoreLabel(CHOSEN.reviewScore ?? 0)}{' '}
          · {formatDistance(CHOSEN.distanceKm)} from centre
        </p>
        <div className={styles.available}>
          <span className="pulse-dot" />
          Availability confirmed with the partner just now
        </div>
        <dl className={styles.summary}>
          <div>
            <dt>{NIGHTS} nights</dt>
            <dd>{formatMoney(CHOSEN.nightly * NIGHTS)}</dd>
          </div>
          <div>
            <dt>Taxes and fees</dt>
            <dd>{formatMoney(CHOSEN.taxesPerNight * NIGHTS)}</dd>
          </div>
          <div className={styles.sumTotal}>
            <dt>Total</dt>
            <dd>{formatMoney(stayTotal(CHOSEN, NIGHTS))}</dd>
          </div>
        </dl>
        <div className={`btn btn--primary ${styles.fakeBtn}`}>Continue</div>
      </Screen>
    </PhoneFrame>
  )
}
