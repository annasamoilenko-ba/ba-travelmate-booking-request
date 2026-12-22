import Counter from '../../components/ui/Counter'
import Reveal from '../../components/ui/Reveal'
import { SPECS } from '../../data/content'
import { useInView } from '../../hooks/useInView'
import styles from './Specs.module.css'

/** Product commitments from the BRD — each one cites its requirement. */
export default function Specs() {
  const [gridRef, inView] = useInView()

  return (
    <section className={`section ${styles.specs}`} aria-labelledby="specs-title">
      <div className="container">
        <Reveal>
          <p className="eyebrow">By design</p>
          <h2 id="specs-title" className="h2">
            Built around what travelers <em>asked for</em>.
          </h2>
        </Reveal>
        <dl className={styles.grid} ref={gridRef}>
          {SPECS.map((s, i) => (
            <Reveal className={styles.stat} delay={i * 0.1} key={s.label}>
              <dt>{s.label}</dt>
              <dd>
                <Counter className={styles.num} value={s.value} prefix={s.prefix} suffix={s.suffix} start={inView} />
              </dd>
              <dd className={styles.source}>{s.source}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
