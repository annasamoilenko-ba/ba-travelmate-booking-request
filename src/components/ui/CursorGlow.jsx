import { useEffect, useRef } from 'react'
import { useFinePointer } from '../../hooks/useMediaQuery'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Ambient glow that follows the cursor. Variables are written to the glow element itself,
 * not to <html> — a custom property on the root would re-style the whole document every frame.
 */
export default function CursorGlow() {
  const ref = useRef(null)
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const active = fine && !reduced

  useEffect(() => {
    const node = ref.current
    if (!node || !active) return
    let frame = 0
    let x = 50
    let y = 30

    const paint = () => {
      frame = 0
      node.style.setProperty('--cx', `${x.toFixed(1)}%`)
      node.style.setProperty('--cy', `${y.toFixed(1)}%`)
    }
    const onMove = (e) => {
      x = (e.clientX / window.innerWidth) * 100
      y = (e.clientY / window.innerHeight) * 100
      if (!frame) frame = requestAnimationFrame(paint)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
    }
  }, [active])

  return <div ref={ref} className="cursor-glow" data-active={active} aria-hidden="true" />
}
