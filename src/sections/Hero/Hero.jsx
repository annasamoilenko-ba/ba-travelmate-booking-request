import { useId } from 'react'
import { HERO } from '../../data/content'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import HeroPhone from './HeroPhone'
import SearchForm from './search/SearchForm'
import { useParallax } from './useParallax'
import styles from './Hero.module.css'

// The flight curve is drawn once and reused by the plane via <mpath>,
// so trail and plane can never drift apart — and it needs zero JS.
const FLIGHT_PATH = 'M-50 620 C 300 380, 600 700, 900 380 S 1300 160, 1500 240'

function Scenery() {
  return (
    <>
      <div className={`${styles.layer} ${styles.sky}`} />
      <div className={`${styles.layer} ${styles.stars}`} data-depth="0.15" style={{ '--depth': 0.15 }} data-mouse="6" />
      <div className={styles.layer} data-depth="0.25" style={{ '--depth': 0.25 }} data-mouse="10">
        <div className={styles.sun} />
      </div>
      <div className={styles.layer} data-depth="0.1" style={{ '--depth': 0.1 }}>
        <div className={`${styles.cloud} ${styles.c1}`} />
        <div className={`${styles.cloud} ${styles.c2}`} />
        <div className={`${styles.cloud} ${styles.c3}`} />
      </div>

      <div className={styles.layer} data-depth="0.35" style={{ '--depth': 0.35 }} data-mouse="14">
        <svg viewBox="0 0 1440 500" preserveAspectRatio="none" className={`${styles.ridge} ${styles.r1}`}>
          <path
            fill="#4a2c6e"
            d="M0 320 L120 220 L240 300 L380 150 L520 280 L640 200 L780 310 L900 170 L1040 260 L1180 140 L1320 250 L1440 190 V500 H0Z"
          />
        </svg>
      </div>
      <div className={styles.layer} data-depth="0.55" style={{ '--depth': 0.55 }} data-mouse="22">
        <svg viewBox="0 0 1440 500" preserveAspectRatio="none" className={`${styles.ridge} ${styles.r2}`}>
          <path
            fill="#2a1d55"
            d="M0 360 L160 250 L300 330 L460 210 L600 320 L760 230 L900 340 L1060 220 L1220 320 L1440 240 V500 H0Z"
          />
        </svg>
      </div>
      <div className={styles.layer} data-depth="0.8" style={{ '--depth': 0.8 }} data-mouse="34">
        <svg viewBox="0 0 1440 400" preserveAspectRatio="none" className={`${styles.ridge} ${styles.r3}`}>
          <path
            fill="#151a3d"
            d="M0 300 C 200 200, 360 320, 540 240 S 900 300, 1080 210 S 1340 260, 1440 220 V400 H0Z"
          />
          <g fill="#151a3d">
            <path d="M180 250 l14 -60 l14 60z" />
            <path d="M210 260 l10 -44 l10 44z" />
            <path d="M1100 220 l16 -70 l16 70z" />
            <path d="M1134 230 l11 -48 l11 48z" />
          </g>
        </svg>
      </div>
      <div className={styles.layer} data-depth="1" style={{ '--depth': 1 }}>
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className={`${styles.ridge} ${styles.r4}`}>
          <path fill="var(--ink)" d="M0 60 C 360 120, 1080 0, 1440 60 V120 H0Z" />
        </svg>
      </div>
    </>
  )
}

function Flight({ animate }) {
  const pathId = useId()
  return (
    <svg className={styles.flight} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
      <path id={pathId} className={styles.trail} d={FLIGHT_PATH} />
      {animate && (
        <g className={styles.plane}>
          <path
            d="M-12 0 L4 -3 L10 -10 L12 -9 L9 -2 L14 -1 L16 -4 L17 -4 L16 0 L17 4 L16 4 L14 1 L9 2 L12 9 L10 10 L4 3 Z"
            transform="scale(1.6)"
          />
          <animateMotion
            dur="14s"
            repeatCount="indefinite"
            rotate="auto"
            keyPoints="0;1"
            keyTimes="0;1"
            calcMode="spline"
            keySplines="0.45 0.05 0.55 0.95"
          >
            <mpath href={`#${pathId}`} />
          </animateMotion>
        </g>
      )}
    </svg>
  )
}

/**
 * @param {{ searchRef?: import('react').Ref<any>, query: import('./search/searchQuery').SearchQuery, onQueryChange: (q: any) => void }} props
 */
export default function Hero({ searchRef, query, onQueryChange }) {
  const reduced = useReducedMotion()
  const sceneRef = useParallax()
  const fullTitle = HERO.title.map((w) => w.text).join(' ')

  return (
    <section className={styles.hero} id="top" aria-labelledby="hero-title">
      <div className={styles.scene} ref={sceneRef} aria-hidden="true">
        <Scenery />
        <Flight animate={!reduced} />
      </div>

      <div className={`container ${styles.content}`}>
        <div className={styles.copy}>
          <p className={styles.badge}>
            <b>{HERO.badge.label}</b> {HERO.badge.text}
          </p>

          {/* Real text for screen readers, translators and find-in-page; animated words are decorative. */}
          <h1 id="hero-title" className={`serif ${styles.title}`}>
            <span className="visually-hidden">{fullTitle}</span>
            {HERO.title.map((word, i) => (
              <span className={styles.word} key={i} aria-hidden="true">
                <span style={{ '--i': i }}>{word.accent ? <em>{word.text}</em> : word.text}</span>
              </span>
            ))}
          </h1>

          <p className={styles.sub}>{HERO.subtitle}</p>
        </div>

        <div className={styles.stageCell}>
          <HeroPhone />
        </div>

        <div className={styles.searchRow}>
          <SearchForm ref={searchRef} query={query} onQueryChange={onQueryChange} />
        </div>
      </div>
    </section>
  )
}
