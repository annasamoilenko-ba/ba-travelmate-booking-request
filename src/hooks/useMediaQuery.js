import { useCallback, useSyncExternalStore } from 'react'

/**
 * Live media-query match. Re-renders when the query result changes
 * (OS reduced-motion toggle, plugging in a mouse, rotating a tablet…).
 * @param {string} query
 * @param {boolean} [serverValue] value used for pre-rendering and hydration
 */
export function useMediaQuery(query, serverValue = false) {
  const subscribe = useCallback(
    (onChange) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    [query],
  )
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => serverValue,
  )
}

export const QUERIES = {
  reducedMotion: '(prefers-reduced-motion: reduce)',
  finePointer: '(hover: hover) and (pointer: fine)',
  desktop: '(min-width: 901px)',
}

export const useFinePointer = () => useMediaQuery(QUERIES.finePointer)
