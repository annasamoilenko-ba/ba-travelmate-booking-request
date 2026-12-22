import HotelRow from '../../components/ui/HotelRow'
import Icon from '../../components/ui/Icon'
import Reveal from '../../components/ui/Reveal'
import { EXAMPLE_STAY, SAMPLE_HOTELS, TRANSPARENCY } from '../../data/content'
import { nightsBetween } from '../../lib/dates'
import styles from './Transparency.module.css'

const NIGHTS = nightsBetween(EXAMPLE_STAY.checkIn, EXAMPLE_STAY.checkOut)
const byId = (pred) => SAMPLE_HOTELS.find(pred)

/** Each principle is shown on the real hotel card it affects. */
const EXAMPLES = {
  recommended: null,
  sponsored: byId((h) => h.sponsored),
  tags: byId((h) => Boolean(h.tag)),
  availability: byId((h) => !h.available),
}
const ICONS = { recommended: 'info', sponsored: 'tag', tags: 'check', availability: 'clock' }
const SORTS = ['Recommended', 'Price (lowest first)', 'Review score', 'Distance from centre']

/** EU consumer-law transparency (BRD Constraints; FR-G-005 … FR-G-007). */
export default function Transparency() {
  return (
    <section className={`section ${styles.transparency}`} id="transparency" aria-labelledby="transparency-title">
      <div className="container">
        <Reveal>
          <p className="eyebrow">How we rank</p>
          <h2 id="transparency-title" className="h2">
            No hidden rules. <em>No fake urgency.</em>
          </h2>
          <p className="lead">
            You can always see why a hotel is where it is — and every label on a card is backed by real data.
          </p>
        </Reveal>

        <ul className={styles.grid}>
          {TRANSPARENCY.map((item, i) => {
            const hotel = EXAMPLES[item.id]
            return (
              <Reveal as="li" className={styles.item} delay={(i % 2) * 0.1} key={item.id}>
                <span className={styles.icon}>
                  <Icon name={ICONS[item.id]} size={20} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <div className={styles.example}>
                  {hotel ? (
                    <HotelRow hotel={hotel} nights={NIGHTS} />
                  ) : (
                    <ol className={styles.sorts} aria-label="Sort options">
                      {SORTS.map((s, n) => (
                        <li key={s} data-on={n === 0}>
                          {s}
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              </Reveal>
            )
          })}
        </ul>
        <p className={`note ${styles.footnote}`}>
          Example hotels. Search analytics run only after you accept analytics cookies (GDPR).
        </p>
      </div>
    </section>
  )
}
