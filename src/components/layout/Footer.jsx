import styles from './Footer.module.css'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <strong className={styles.brand}>TravelMate</strong>
        <small>© {YEAR} TravelMate · A Mate Academy learning project</small>
      </div>
    </footer>
  )
}
