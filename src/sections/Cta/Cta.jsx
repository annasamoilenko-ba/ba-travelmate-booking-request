import Icon from '../../components/ui/Icon'
import Reveal from '../../components/ui/Reveal'
import styles from './Cta.module.css'

/** @param {{ onStart: () => void }} props */
export default function Cta({ onStart }) {
  return (
    <div className="container">
      <Reveal as="section" className={styles.cta} aria-labelledby="cta-title">
        <div className={`${styles.blob} ${styles.b1}`} aria-hidden="true" />
        <div className={`${styles.blob} ${styles.b2}`} aria-hidden="true" />
        <h2 id="cta-title" className="h2">
          Your next stay is <em>one search</em> away.
        </h2>
        <p>Total price upfront, taxes and fees included. Filter, compare and choose in minutes.</p>
        <button type="button" className="btn btn--light" onClick={onStart}>
          Start searching <Icon name="arrow" strokeWidth={2.4} />
        </button>
      </Reveal>
    </div>
  )
}
