// JSDoc types for content data — checked by `npm run typecheck` (tsc with checkJs).

/**
 * @typedef {object} Hotel
 * @property {string} id
 * @property {string} name
 * @property {number|null} reviewScore existing 10-point review score; null → "No reviews yet"
 * @property {number} reviews
 * @property {number} distanceKm
 * @property {number} nightly base price per night, USD
 * @property {number} taxesPerNight mandatory taxes and fees per night, USD
 * @property {boolean} freeCancellation
 * @property {string[]} amenities
 * @property {string|null} tag marketing tag backed by partner data
 * @property {boolean} sponsored
 * @property {boolean} available
 * @property {string} gradient placeholder photo colours
 */

/**
 * @typedef {object} Destination
 * @property {string} id
 * @property {string} city
 * @property {string} country
 * @property {string} emoji
 * @property {string} tag
 * @property {string} gradient
 * @property {number} fromNightly
 * @property {number} avgScore
 * @property {number} hotels
 * @property {number} freeCancellationShare
 */

export {}
