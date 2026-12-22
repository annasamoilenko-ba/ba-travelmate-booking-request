import { useEffect, useId, useRef, useState } from 'react'
import { NAV_LINKS } from '../../data/content'
import Icon from '../ui/Icon'
import styles from './Header.module.css'

/**
 * @param {{ onAuth: (mode: 'login' | 'register') => void }} props
 */
export default function Header({ onAuth }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolledRef = useRef(false)
  const menuId = useId()

  // Only touch React state when the boolean actually flips.
  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 40
      if (next !== scrolledRef.current) {
        scrolledRef.current = next
        setScrolled(next)
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const auth = (mode) => {
    setMenuOpen(false)
    onAuth(mode)
  }

  return (
    <header className={styles.header} data-scrolled={scrolled} data-menu={menuOpen}>
      <a href="#top" className={styles.logo} aria-label="TravelMate — home">
        <span className={styles.mark}>
          <Icon name="plane" size={16} />
        </span>
        TravelMate
      </a>

      <button
        type="button"
        className={styles.burger}
        aria-expanded={menuOpen}
        aria-controls={menuId}
        onClick={() => setMenuOpen((o) => !o)}
      >
        <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
        <span className="visually-hidden">{menuOpen ? 'Close menu' : 'Open menu'}</span>
      </button>

      <div className={styles.panel} id={menuId}>
        <nav aria-label="Main">
          <ul className={styles.links}>
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href} onClick={() => setMenuOpen(false)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <button type="button" className="btn btn--ghost" onClick={() => auth('login')}>
            Log in
          </button>
          <button type="button" className="btn btn--primary" onClick={() => auth('register')}>
            Sign up
          </button>
        </div>
      </div>
    </header>
  )
}
