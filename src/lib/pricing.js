/**
 * Total price for the whole stay incl. all mandatory taxes and fees (BRD FR-G-002.3, Constraints › Price display).
 * @param {{ nightly: number, taxesPerNight: number }} hotel
 * @param {number} nights
 */
export const stayTotal = (hotel, nights) => (hotel.nightly + hotel.taxesPerNight) * nights

/** @param {{ nightly: number }[]} hotels */
export const averageNightly = (hotels) => Math.round(hotels.reduce((s, h) => s + h.nightly, 0) / hotels.length)
