import { useCallback } from 'react'
import { useFinePointer } from './useMediaQuery'
import { useReducedMotion } from './useReducedMotion'

const noop = () => {}

/**
 * 3D tilt + spotlight for a card. Returns a React 19 ref callback with cleanup.
 * Exposes `--px` / `--py` (pointer position) for the spotlight gradient.
 *
 * The rect is measured once on pointerenter (not on every move — measuring a node
 * we are transforming would feed back into itself), and writes are batched per frame.
 */
export function useTilt({ maxX = 6, maxY = 8 } = {}) {
  const reduced = useReducedMotion()
  const fine = useFinePointer()

  return useCallback(
    (node) => {
      if (!node || reduced || !fine) return noop

      let rect = null
      let frame = 0
      let x = 0.5
      let y = 0.5

      const paint = () => {
        frame = 0
        node.style.transform = `perspective(900px) rotateX(${(0.5 - y) * maxX}deg) rotateY(${(x - 0.5) * maxY}deg)`
        node.style.setProperty('--px', `${x * 100}%`)
        node.style.setProperty('--py', `${y * 100}%`)
      }
      const onEnter = () => {
        node.style.transform = ''
        rect = node.getBoundingClientRect()
      }
      const onMove = (e) => {
        if (!rect) return
        x = (e.clientX - rect.left) / rect.width
        y = (e.clientY - rect.top) / rect.height
        if (!frame) frame = requestAnimationFrame(paint)
      }
      const onLeave = () => {
        cancelAnimationFrame(frame)
        frame = 0
        rect = null
        node.style.transform = ''
      }

      node.addEventListener('pointerenter', onEnter)
      node.addEventListener('pointermove', onMove, { passive: true })
      node.addEventListener('pointerleave', onLeave)
      return () => {
        onLeave()
        node.removeEventListener('pointerenter', onEnter)
        node.removeEventListener('pointermove', onMove)
        node.removeEventListener('pointerleave', onLeave)
      }
    },
    [reduced, fine, maxX, maxY],
  )
}
