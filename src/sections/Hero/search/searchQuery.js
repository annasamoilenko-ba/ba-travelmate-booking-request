/** @typedef {{ destination: { id: string|null, label: string }, checkIn: string, checkOut: string, adults: number, childAges: (number|null)[] }} SearchQuery */

/** Initial search state. Dates stay empty until the visitor's real "today" is known (see useToday). */
/** @type {SearchQuery} */
export const EMPTY_QUERY = { destination: { id: null, label: '' }, checkIn: '', checkOut: '', adults: 2, childAges: [] }
