import Icon from '../../components/ui/Icon'
import Reveal from '../../components/ui/Reveal'
import { EXAMPLE_STAY, FEATURES, SAMPLE_HOTELS } from '../../data/content'
import { nightsBetween } from '../../lib/dates'
import { useTilt } from '../../hooks/useTilt'
import CompareList from './visuals/CompareList'
import ConditionsList from './visuals/ConditionsList'
import FilterDemo from './visuals/FilterDemo'
import MapPreview from './visuals/MapPreview'
import ScoreGauge from './visuals/ScoreGauge'
import styles from './Features.module.css'

const NIGHTS = nightsBetween(EXAMPLE_STAY.checkIn, EXAMPLE_STAY.checkOut)
const SPAN = { 2: styles.span2, 4: styles.span4 }
const RATED = SAMPLE_HOTELS.find((h) => h.reviewScore != null)
const UNRATED = SAMPLE_HOTELS.find((h) => h.reviewScore == null)

/**
 * @param {{ icon: import('../../components/ui/Icon').IconName, tone?: 'accent' | 'mint' | 'sky' | 'gold', title: string, text: string, span?: 2 | 4, delay?: number, children?: import('react').ReactNode }} props
 */
function FeatureCard({ icon, tone = 'accent', title, text, span = 2, delay, children }) {
  const tilt = useTilt()
  return (
    <Reveal as="article" className={`${styles.card} ${SPAN[span]}`} delay={delay}>
      <div ref={tilt} className={styles.inner}>
        <span className={styles.icon} data-tone={tone}>
          <Icon name={icon} />
        </span>
        <h3>{title}</h3>
        <p>{text}</p>
        {children}
      </div>
    </Reveal>
  )
}

export default function Features() {
  const { compare, filters, map, score, conditions } = FEATURES
  return (
    <section className="section" id="features" aria-labelledby="features-title">
      <div className="container">
        <Reveal>
          <p className="eyebrow">{FEATURES.eyebrow}</p>
          <h2 id="features-title" className="h2">
            {FEATURES.title[0]} <em>{FEATURES.title[1]}</em>
          </h2>
          <p className="lead">{FEATURES.lead}</p>
        </Reveal>

        <div className={styles.bento}>
          <FeatureCard icon="receipt" span={4} title={compare.title} text={compare.text}>
            <CompareList hotels={SAMPLE_HOTELS} nights={NIGHTS} />
          </FeatureCard>

          <FeatureCard icon="sliders" tone="mint" delay={0.1} title={filters.title} text={filters.text}>
            <FilterDemo hotels={SAMPLE_HOTELS} price={filters.price} toggles={filters.toggles} />
          </FeatureCard>

          <FeatureCard icon="map" tone="sky" title={map.title} text={map.text}>
            <MapPreview hotels={SAMPLE_HOTELS} nights={NIGHTS} />
          </FeatureCard>

          <FeatureCard icon="star" tone="gold" delay={0.1} title={score.title} text={score.text}>
            <ScoreGauge hotel={RATED} unrated={UNRATED} scale={score.scale} />
          </FeatureCard>

          <FeatureCard icon="shield" delay={0.2} title={conditions.title} text={conditions.text}>
            <ConditionsList items={conditions.items} hotel={RATED} nights={NIGHTS} />
          </FeatureCard>
        </div>
      </div>
    </section>
  )
}
