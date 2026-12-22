import { formatDistance, formatMoney } from '../../../lib/format'
import { stayTotal } from '../../../lib/pricing'
import styles from './Visuals.module.css'

// 300×180 mini map, centre at (150, 90). Pins sit at their real distance from the centre
// (PX_PER_KM), so the 1 km / 2 km rings are true to the data; only the bearing is decorative.
const CENTRE = { x: 150, y: 90 }
const PX_PER_KM = 35
const BEARINGS = [0, 200, -25, 90] // chosen so pins never cover the centre marker

const place = (km, i) => {
  const a = (BEARINGS[i % BEARINGS.length] * Math.PI) / 180
  return { x: CENTRE.x + km * PX_PER_KM * Math.cos(a), y: CENTRE.y - km * PX_PER_KM * Math.sin(a) }
}

/**
 * Stylised map view (BRD FR-G-004): pins with total prices, the city centre and distance rings.
 * @param {{ hotels: import('../../../data/types').Hotel[], nights: number }} props
 */
export default function MapPreview({ hotels, nights }) {
  return (
    <figure className={styles.map}>
      <svg
        viewBox="0 0 300 180"
        role="img"
        aria-label={`Map of ${hotels.length} example hotels around the city centre`}
      >
        <g className={styles.streets}>
          <path d="M0 40 H300 M0 100 H300 M0 150 H300 M60 0 V180 M150 0 V180 M220 0 V180 M0 180 L120 0 M180 180 L300 30" />
        </g>
        <path className={styles.river} d="M0 160 C 80 130, 140 175, 210 150 S 280 120, 300 128" />
        <circle className={styles.ringOuter} cx={CENTRE.x} cy={CENTRE.y} r={PX_PER_KM * 2} />
        <circle className={styles.ringInner} cx={CENTRE.x} cy={CENTRE.y} r={PX_PER_KM} />
        <circle className={styles.centre} cx={CENTRE.x} cy={CENTRE.y} r="5" />
        <text className={styles.centreLabel} x={CENTRE.x} y={CENTRE.y + 16} textAnchor="middle">
          Centre
        </text>

        {hotels.map((h, i) => {
          const { x, y } = place(h.distanceKm, i)
          const label = h.available ? formatMoney(stayTotal(h, nights)) : 'No rooms'
          return (
            <g
              key={h.id}
              className={styles.pin}
              data-available={h.available}
              style={{ '--i': i }}
              transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}
            >
              <rect x={-24} y={-22} width={48} height={18} rx={9} />
              <text y={-9.5} textAnchor="middle">
                {label}
              </text>
              <path d="M-4 -4 L0 2 L4 -4Z" />
            </g>
          )
        })}
      </svg>
      <figcaption className={styles.footer}>
        <span className="note">Rings: 1 km and 2 km</span>
        <b className={styles.count}>Closest: {formatDistance(Math.min(...hotels.map((h) => h.distanceKm)))}</b>
      </figcaption>
    </figure>
  )
}
