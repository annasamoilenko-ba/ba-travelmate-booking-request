import { useEffect, useId, useRef, useState } from 'react'
import Icon from '../../components/ui/Icon'
import { DESTINATIONS } from '../../data/content'
import { formatCompact, formatMoney, formatScore } from '../../lib/format'
import styles from './Destinations.module.css'

/**
 * One destination. The city name is the only interactive element (a button inside the heading);
 * a stretched ::after makes the whole card clickable while the accessible name stays short.
 *
 * @param {{ destination: import('../../data/types').Destination, onPick: (d: import('../../data/types').Destination) => void }} props
 */
function DestinationCard({ destination: d, onPick }) {
  const metaId = useId()
  return (
    <li className={styles.card} style={{ '--bg': `linear-gradient(160deg, ${d.gradient})` }}>
      <div className={styles.top}>
        <span className={styles.tag}>{d.tag}</span>
        <span className={styles.rating} aria-label={`Average review score ${formatScore(d.avgScore)}`}>
          {formatScore(d.avgScore)}
        </span>
      </div>

      <span className={styles.emoji} aria-hidden="true">
        {d.emoji}
      </span>

      <div className={styles.bottom}>
        <ul className={styles.facts} id={metaId}>
          <li>{formatCompact(d.hotels)} hotels</li>
          <li>{Math.round(d.freeCancellationShare * 100)}% free cancellation</li>
        </ul>

        <h3 className="serif">
          <button type="button" className={styles.pick} onClick={() => onPick(d)} aria-describedby={metaId}>
            {d.city}
          </button>
        </h3>
        <p className={styles.meta}>
          <span>{d.country}</span>
          <span>
            from <b>{formatMoney(d.fromNightly)}</b> / night
          </span>
        </p>
        {/* always takes its space; only fades in — so hovering never shifts the card layout */}
        <span className={styles.cta} aria-hidden="true">
          Search hotels →
        </span>
      </div>
    </li>
  )
}

/**
 * Popular destinations: exactly three cards visible inside the page container,
 * ← → arrows page through the rest one card at a time (swipe/trackpad also work natively).
 * No scroll-jacking — vertical scrolling always scrolls the page.
 * Picking a card fills the search form with that destination.
 *
 * @param {{ onPick: (d: import('../../data/types').Destination) => void }} props
 */
export default function Destinations({ onPick }) {
  const trackRef = useRef(/** @type {HTMLUListElement | null} */ (null))
  const [edges, setEdges] = useState({ start: true, end: false })
  const edgesRef = useRef(edges)
  const listId = useId()

  // Enable/disable the arrows at the ends; React state changes only when an edge flips.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const update = () => {
      const start = track.scrollLeft <= 4
      const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4
      if (start !== edgesRef.current.start || end !== edgesRef.current.end) {
        edgesRef.current = { start, end }
        setEdges({ start, end })
      }
    }
    update()
    track.addEventListener('scroll', update, { passive: true })
    const ro = new ResizeObserver(update)
    ro.observe(track)
    return () => {
      track.removeEventListener('scroll', update)
      ro.disconnect()
    }
  }, [])

  const page = (dir) => {
    const track = trackRef.current
    const card = track?.querySelector('li')
    if (!track || !card) return
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0
    track.scrollBy({ left: dir * (card.getBoundingClientRect().width + gap), behavior: 'smooth' })
  }

  return (
    <section className={`section ${styles.dest}`} id="destinations" aria-labelledby="dest-title">
      <div className="container">
        <div className={styles.head}>
          <div>
            <p className="eyebrow">Popular now</p>
            <h2 id="dest-title" className="h2">
              Where travelers <em>go</em> next.
            </h2>
            <p className="lead">
              Pick a destination to start your search. <span className="note">Example prices and scores.</span>
            </p>
          </div>
          <div className={styles.nav}>
            <button type="button" onClick={() => page(-1)} disabled={edges.start} aria-controls={listId}>
              <Icon name="arrow" size={20} style={{ rotate: '180deg' }} />
              <span className="visually-hidden">Previous destinations</span>
            </button>
            <button type="button" onClick={() => page(1)} disabled={edges.end} aria-controls={listId}>
              <Icon name="arrow" size={20} />
              <span className="visually-hidden">Next destinations</span>
            </button>
          </div>
        </div>

        <ul className={styles.track} ref={trackRef} id={listId}>
          {DESTINATIONS.map((d) => (
            <DestinationCard key={d.id} destination={d} onPick={onPick} />
          ))}
        </ul>
      </div>
    </section>
  )
}
