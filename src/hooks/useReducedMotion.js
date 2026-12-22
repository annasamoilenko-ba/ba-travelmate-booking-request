import { QUERIES, useMediaQuery } from './useMediaQuery'

/** Live `prefers-reduced-motion` value; re-renders if the OS setting changes. */
export const useReducedMotion = () => useMediaQuery(QUERIES.reducedMotion)
