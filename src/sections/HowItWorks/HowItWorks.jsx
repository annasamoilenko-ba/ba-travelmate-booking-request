import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { STEPS } from '../../data/content'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import PhoneMockup from './PhoneMockup'
import styles from './HowItWorks.module.css'

/** How long each step stays on screen during autoplay (= its segment fill duration). */
const STEP_MS = [3000, 5000, 5000]

/**
 * Three steps + phone preview. Not tied to page scrolling — the section scrolls like any other.
 *
 * - Click / keyboard: each step is a button; the phone shows the selected step.
 * - Autoplay starts only once the steps reach the middle of the screen, and every time the
 *   section comes back into view it restarts from step 1. The active progress segment is a CSS
 *   animation and the step advances on its `animationend` — bar and phone can't drift apart.
 *   Pauses on hover/focus and off-screen; stops after a manual pick; disabled with reduced motion.
 * - All step descriptions are always rendered, so the layout never changes height.
 */
export default function HowItWorks() {
  const [step, setStep] = useState(0)
  const [cycle, setCycle] = useState(0) // bumps on every (re)appearance → restarts the fill animation
  const [inView, setInView] = useState(false)
  const [autoplay, setAutoplay] = useState(true)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const reduced = useReducedMotion()
  const gridRef = useRef(/** @type {HTMLDivElement | null} */ (null))

  // reads the latest `autoplay` without re-creating the observer
  const onVisibility = useEffectEvent((visible) => {
    setInView(visible)
    if (visible && autoplay) {
      setStep(0)
      setCycle((c) => c + 1)
    }
  })

  // "In view" = the content crosses the middle half of the viewport, so autoplay doesn't
  // start (and burn through step 1) while only the top edge of the section is visible.
  useEffect(() => {
    const node = gridRef.current
    if (!node) return
    const io = new IntersectionObserver(([entry]) => onVisibility(entry.isIntersecting), {
      rootMargin: '-25% 0px -25% 0px',
    })
    io.observe(node)
    return () => io.disconnect()
  }, [])

  const playing = autoplay && !reduced
  const paused = !inView || hovered || focused

  const pick = (i) => {
    setAutoplay(false)
    setStep(i)
  }

  const onSegmentEnd = () => setStep((s) => (s + 1) % STEPS.length)

  return (
    <section className={`section ${styles.how}`} id="how" aria-labelledby="how-title">
      <div className={`container ${styles.grid}`} ref={gridRef}>
        <div
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
        >
          <p className="eyebrow">How it works</p>
          <h2 id="how-title" className="h2">
            From search to <em>your hotel</em> in three steps.
          </h2>

          <div className={styles.progress} aria-hidden="true" data-playing={playing} data-paused={paused}>
            {STEPS.map((s, i) => (
              <i key={s.title} data-state={i < step ? 'done' : i === step ? 'active' : 'todo'}>
                {/* key restarts the fill animation every time this segment becomes active */}
                {i === step && (
                  <b
                    key={`${cycle}-${step}`}
                    style={{ '--duration': `${STEP_MS[step]}ms` }}
                    onAnimationEnd={onSegmentEnd}
                  />
                )}
              </i>
            ))}
          </div>

          <ol className={styles.steps}>
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <button
                  type="button"
                  className={styles.step}
                  data-active={i === step}
                  aria-pressed={i === step}
                  onClick={() => pick(i)}
                >
                  <small>{String(i + 1).padStart(2, '0')}</small>
                  <span className={styles.stepTitle}>{s.title}</span>
                  <span className={styles.stepText}>{s.text}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <PhoneMockup step={step} />
      </div>
    </section>
  )
}
