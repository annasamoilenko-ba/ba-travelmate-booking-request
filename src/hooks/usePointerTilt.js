import { useEffect, useRef } from 'react'
import { createSpring } from '../lib/spring'
import { useFinePointer } from './useMediaQuery'
import { useReducedMotion } from './useReducedMotion'

const VARS = ['--tilt-x', '--tilt-y', '--glare-x', '--glare-y']

/**
 * Makes an element "look at" the cursor with spring physics.
 *
 * Writes CSS custom properties on the element — CSS decides how to use them:
 *   --tilt-x / --tilt-y   rotation in deg
 *   --glare-x / --glare-y highlight position in %
 *
 * The rAF loop sleeps once the spring is at rest or the element is off-screen,
 * so an idle page costs zero frames. Disabled for touch and reduced motion.
 */
export function usePointerTilt({ maxX = 12, maxY = 18, stiffness = 60, damping = 10 } = {}) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const fine = useFinePointer()

  useEffect(() => {
    const node = ref.current
    if (!node || reduced || !fine) return

    const sx = createSpring({ stiffness, damping })
    const sy = createSpring({ stiffness, damping })
    const target = { x: 0, y: 0 }
    let frame = 0
    let last = 0
    let visible = true

    const paint = (x, y) => {
      node.style.setProperty('--tilt-x', `${(-y * maxX).toFixed(2)}deg`)
      node.style.setProperty('--tilt-y', `${(x * maxY).toFixed(2)}deg`)
      node.style.setProperty('--glare-x', `${(50 + x * 50).toFixed(1)}%`)
      node.style.setProperty('--glare-y', `${(50 + y * 50).toFixed(1)}%`)
    }

    const loop = (now) => {
      const dt = last ? (now - last) / 1000 : 1 / 60
      last = now
      paint(sx.step(target.x, dt), sy.step(target.y, dt))

      const settled = sx.isAtRest(target.x) && sy.isAtRest(target.y)
      frame = !settled && visible ? requestAnimationFrame(loop) : 0
      if (!frame) last = 0
    }
    const wake = () => {
      if (!frame && visible) frame = requestAnimationFrame(loop)
    }

    // Normalised to -1…1 around the viewport centre, so the whole page steers the phone.
    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      target.x = (e.clientX / window.innerWidth) * 2 - 1
      target.y = (e.clientY / window.innerHeight) * 2 - 1
      wake()
    }
    const onLeave = () => {
      target.x = 0
      target.y = 0
      wake()
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      wake()
    })
    io.observe(node)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)

    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      VARS.forEach((v) => node.style.removeProperty(v))
    }
  }, [reduced, fine, maxX, maxY, stiffness, damping])

  return ref
}
