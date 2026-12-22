import { useEffect, useRef } from 'react'
import { formatNumber } from '../../lib/format'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const easeOutQuart = (t) => 1 - (1 - t) ** 4

/**
 * Counts from 0 to `value` once `start` becomes true.
 * Frames write `textContent` directly (no React re-render per frame).
 * Screen readers always get the final value from the visually-hidden copy.
 */
export default function Counter({ value, prefix = '', suffix = '', start, duration = 1800, className }) {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const final = `${prefix}${formatNumber(value)}${suffix}`

  useEffect(() => {
    const node = ref.current
    if (!node || !start) return
    if (reduced) {
      node.textContent = final
      return
    }
    let frame
    const t0 = performance.now()
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / duration)
      node.textContent = `${prefix}${formatNumber(Math.round(value * easeOutQuart(k)))}${suffix}`
      if (k < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [start, value, prefix, suffix, duration, reduced, final])

  return (
    <span className={className}>
      <span ref={ref} aria-hidden="true">{`${prefix}${formatNumber(0)}${suffix}`}</span>
      <span className="visually-hidden">{final}</span>
    </span>
  )
}
