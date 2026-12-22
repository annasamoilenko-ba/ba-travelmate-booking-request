import { useEffect, useRef, useState } from 'react'

// One IntersectionObserver per option set, shared by every element that uses it.
// ~20 reveals on the page → 1–2 observers instead of 20.
const pools = new Map()

function observe(node, options, callback) {
  const key = `${options.rootMargin}|${options.threshold}`
  let pool = pools.get(key)
  if (!pool) {
    const callbacks = new Map()
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => callbacks.get(e.target)?.(e)),
      options,
    )
    pool = { observer, callbacks }
    pools.set(key, pool)
  }
  pool.callbacks.set(node, callback)
  pool.observer.observe(node)
  return () => {
    pool.callbacks.delete(node)
    pool.observer.unobserve(node)
  }
}

/**
 * Tracks whether an element is in the viewport.
 * Defaults work for elements taller than the screen too (threshold 0 + bottom margin).
 * `once: true` stops observing after the first hit — ideal for entrance animations.
 * @returns {[import('react').RefObject<any>, boolean]}
 */
export function useInView({ threshold = 0, rootMargin = '0px 0px -10% 0px', once = true } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    let done = false
    let stop = () => {}
    stop = observe(node, { threshold, rootMargin }, (entry) => {
      if (done) return
      setInView(entry.isIntersecting)
      // the callback may fire synchronously inside observe(); defer unobserving to a microtask
      if (entry.isIntersecting && once) {
        done = true
        queueMicrotask(() => stop())
      }
    })
    return () => stop()
  }, [threshold, rootMargin, once])

  return [ref, inView]
}
