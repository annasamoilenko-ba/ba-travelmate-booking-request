import { useState } from 'react'
import Icon from '../../components/ui/Icon'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import styles from './Marquee.module.css'

/**
 * Infinite ticker with a pause control (WCAG 2.2.2 Pause, Stop, Hide).
 * The list is rendered twice for a seamless loop; the copy is hidden from assistive tech.
 * With reduced motion it renders as a static, wrapping list.
 *
 * @param {{ items: string[], label: string }} props
 */
export default function Marquee({ items, label }) {
  const reduced = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const moving = !reduced && !paused

  return (
    <section className={styles.marquee} aria-label={label} data-static={reduced}>
      <div className={styles.track} data-paused={!moving}>
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {!reduced && (
          <ul className={styles.list} aria-hidden="true">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>
      {!reduced && (
        <button type="button" className={styles.toggle} onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
          <Icon name={paused ? 'play' : 'pause'} size={14} />
          <span className="visually-hidden">Pause scrolling</span>
        </button>
      )}
    </section>
  )
}
