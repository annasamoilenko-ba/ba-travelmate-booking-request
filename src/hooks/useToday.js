import { useSyncExternalStore } from 'react'
import { today } from '../lib/dates'

const subscribe = () => () => {}

/**
 * Today's local date (YYYY-MM-DD), or `null` during pre-rendering and hydration.
 * The page is pre-rendered at build time — a build-day date baked into HTML would be stale,
 * so date-dependent UI renders after hydration with the visitor's real "today".
 */
export const useToday = () => useSyncExternalStore(subscribe, today, () => null)
