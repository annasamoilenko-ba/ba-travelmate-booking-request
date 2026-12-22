import styles from './PhoneFrame.module.css'

/**
 * Device shell shared by the hero and "How it works".
 * The back plate sits at translateZ(-14px), so in a 3D context the phone has real thickness.
 * Size it with `--phone-w` from the parent.
 */
export default function PhoneFrame({ children, className = '', glare = false }) {
  return (
    <div className={`${styles.device} ${className}`.trim()} aria-hidden="true">
      <div className={styles.back} />
      <div className={styles.body}>
        <span className={styles.island} />
        <div className={styles.screen}>{children}</div>
        {glare && <span className={styles.glare} />}
      </div>
    </div>
  )
}
