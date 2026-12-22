import { useEffect, useRef } from 'react'
import { QUERIES, useMediaQuery } from '../../hooks/useMediaQuery'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { supportsScrollTimeline } from '../../lib/support'

/**
 * Layered hero parallax.
 *
 * - Scroll depth: pure CSS (`animation-timeline: scroll()` on `[data-depth]`, see Hero.module.css)
 *   so layers move in lock-step with native/touch/trackpad scrolling. JS only drives scroll
 *   depth as a fallback when the browser lacks scroll-driven animations.
 * - Pointer depth: JS writes `transform` (separate from the CSS `translate` property, so both compose),
 *   eased, in a rAF loop that sleeps once it has caught up.
 *
 * Disabled for reduced motion and on small screens.
 */
export function useParallax() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const desktop = useMediaQuery(QUERIES.desktop)

  useEffect(() => {
    const root = ref.current
    if (!root || reduced || !desktop) return

    const cssScroll = supportsScrollTimeline()
    const layers = [...root.querySelectorAll('[data-depth]')].map((el) => ({
      el,
      depth: Number(el.dataset.depth),
      mouse: Number(el.dataset.mouse ?? 0),
    }))

    const target = { x: 0, y: 0 }
    const eased = { x: 0, y: 0 }
    let lastScroll = -1
    let frame = 0
    let visible = true

    const loop = () => {
      frame = 0
      eased.x += (target.x - eased.x) * 0.06
      eased.y += (target.y - eased.y) * 0.06
      const scroll = cssScroll ? 0 : window.scrollY
      for (const { el, depth, mouse } of layers) {
        const x = -eased.x * mouse
        const y = scroll * depth - eased.y * mouse
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`
      }
      const settled =
        Math.abs(target.x - eased.x) < 0.001 && Math.abs(target.y - eased.y) < 0.001 && scroll === lastScroll
      lastScroll = scroll
      if (!settled && visible) frame = requestAnimationFrame(loop)
    }
    const wake = () => {
      if (!frame && visible) frame = requestAnimationFrame(loop)
    }
    const onPointer = (e) => {
      target.x = e.clientX / window.innerWidth - 0.5
      target.y = e.clientY / window.innerHeight - 0.5
      wake()
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      wake()
    })
    io.observe(root)
    window.addEventListener('pointermove', onPointer, { passive: true })
    if (!cssScroll) window.addEventListener('scroll', wake, { passive: true })

    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('scroll', wake)
      layers.forEach(({ el }) => (el.style.transform = ''))
    }
  }, [reduced, desktop])

  return ref
}
