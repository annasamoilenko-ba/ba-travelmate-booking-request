// Page content, aligned with documentation/BRD_TravelMate.docx (v0.2, "Hotel Search and Filtering").
// Structured data only — no pre-formatted strings; components format through src/lib/format.js.
// Hotel, price and destination values are EXAMPLE data for the landing page and are labelled as such in the UI.

export const NAV_LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#how', label: 'How it works' },
  { href: '#destinations', label: 'Destinations' },
  { href: '#transparency', label: 'How we rank' },
]

export const HERO = {
  badge: { label: 'NEW', text: 'Filters, map view and total prices' },
  title: [{ text: 'Find' }, { text: 'the' }, { text: 'right', accent: true }, { text: 'hotel' }, { text: 'faster' }],
  subtitle: 'Search, filter and compare hotels with the total price for your whole stay — taxes and fees included.',
}

/** Destination autocomplete source (FR-G-001.1): city, region or hotel name. */
export const SUGGESTIONS = [
  { id: 'lisbon', label: 'Lisbon', detail: 'City · Portugal', type: 'city' },
  { id: 'algarve', label: 'Algarve', detail: 'Region · Portugal', type: 'region' },
  { id: 'casa-lisboa', label: 'Casa Lisboa', detail: 'Hotel · Lisbon', type: 'hotel' },
  { id: 'bali', label: 'Bali', detail: 'Region · Indonesia', type: 'region' },
  { id: 'kyoto', label: 'Kyoto', detail: 'City · Japan', type: 'city' },
  { id: 'marrakech', label: 'Marrakech', detail: 'City · Morocco', type: 'city' },
  { id: 'zermatt', label: 'Zermatt', detail: 'Town · Switzerland', type: 'city' },
  { id: 'santorini', label: 'Santorini', detail: 'Island · Greece', type: 'region' },
  { id: 'reykjavik', label: 'Reykjavík', detail: 'City · Iceland', type: 'city' },
  { id: 'kyiv', label: 'Kyiv', detail: 'City · Ukraine', type: 'city' },
  { id: 'krakow', label: 'Kraków', detail: 'City · Poland', type: 'city' },
  { id: 'barcelona', label: 'Barcelona', detail: 'City · Spain', type: 'city' },
  { id: 'rome', label: 'Rome', detail: 'City · Italy', type: 'city' },
  { id: 'paris', label: 'Paris', detail: 'City · France', type: 'city' },
]

/** One example stay reused by the hero phone, the comparison card and "How it works". */
export const EXAMPLE_STAY = {
  destination: 'Lisbon',
  checkIn: '2027-05-12',
  checkOut: '2027-05-16',
  adults: 2,
  children: 0,
  results: 48,
}

/**
 * Example hotels in the shape of a search result (FR-G-002).
 * reviewScore: existing 10-point review score or null → "No reviews yet".
 * tag: marketing tag shown ONLY when backed by partner data (FR-G-006).
 */
export const SAMPLE_HOTELS = [
  {
    id: 'casa-lisboa',
    name: 'Casa Lisboa',
    reviewScore: 9.2,
    reviews: 2341,
    distanceKm: 0.8,
    nightly: 112,
    taxesPerNight: 4,
    freeCancellation: true,
    amenities: ['wifi', 'breakfast'],
    tag: 'Only 1 room left',
    sponsored: false,
    available: true,
    gradient: '#ff9a6b, #c4507a',
  },
  {
    id: 'alfama-loft',
    name: 'Alfama Loft',
    reviewScore: 8.9,
    reviews: 864,
    distanceKm: 1.2,
    nightly: 126,
    taxesPerNight: 4,
    freeCancellation: true,
    amenities: ['wifi', 'parking'],
    tag: null,
    sponsored: true,
    available: true,
    gradient: '#5b8cff, #4fd1c5',
  },
  {
    id: 'tejo-view',
    name: 'Tejo View',
    reviewScore: 8.4,
    reviews: 412,
    distanceKm: 2.6,
    nightly: 98,
    taxesPerNight: 3,
    freeCancellation: false,
    amenities: ['wifi', 'parking', 'breakfast'],
    tag: null,
    sponsored: false,
    available: true,
    gradient: '#ffc857, #ff7a59',
  },
  {
    id: 'baixa-suites',
    name: 'Baixa Suites',
    reviewScore: null,
    reviews: 0,
    distanceKm: 0.5,
    nightly: 139,
    taxesPerNight: 5,
    freeCancellation: true,
    amenities: ['wifi'],
    tag: null,
    sponsored: false,
    available: false,
    gradient: '#7b5cff, #ff5fa2',
  },
]

export const FEATURES = {
  eyebrow: 'Why TravelMate',
  title: ['Compare hotels', 'without opening each one.'],
  lead: 'Everything you need to decide is on the hotel card — and the filters travelers asked for are one tap away.',
  compare: {
    title: 'Total price, upfront',
    text: 'Every card shows the price for the whole stay with all mandatory taxes and fees, the review score and the distance to the centre.',
  },
  filters: {
    title: 'Filters that matter',
    text: 'Price per night, review score 8+, free cancellation, Wi-Fi, parking and breakfast.',
    price: { min: 40, max: 400, from: 80, to: 180 },
    toggles: [
      { id: 'score', label: 'Review score 8+', on: true },
      { id: 'cancel', label: 'Free cancellation', on: true },
      { id: 'wifi', label: 'Wi-Fi', on: true },
      { id: 'parking', label: 'Parking', on: false },
      { id: 'breakfast', label: 'Breakfast', on: false },
    ],
  },
  map: {
    title: 'List or map',
    text: 'Switch to the map to see where each hotel is and how far it is from the centre.',
  },
  score: {
    title: 'Review scores at a glance',
    text: 'The review score from guests who stayed — or an honest "No reviews yet".',
    scale: [
      { min: 9, label: 'Superb' },
      { min: 8, label: 'Very good' },
      { min: 7, label: 'Good' },
    ],
  },
  conditions: {
    title: 'Clear conditions',
    text: 'Free cancellation, breakfast and taxes are visible before you choose.',
    items: [
      { label: 'Free cancellation', detail: 'until 10 May' },
      { label: 'Breakfast included', detail: 'buffet, 7–10 am' },
      { label: 'Taxes and fees', detail: 'included in the total' },
      { label: 'Prepayment', detail: 'not required' },
    ],
  },
}

export const STEPS = [
  {
    title: 'Tell us where, when and who',
    text: 'Pick a destination from suggestions, your dates and guests — including children’s ages for a correct price.',
  },
  {
    title: 'Filter and compare',
    text: 'Narrow results by price, review score and amenities, then compare total prices, scores and distances.',
  },
  {
    title: 'Choose your hotel',
    text: 'Open the hotel you like. We re-check availability with the partner before you continue.',
  },
]

/** Popular destinations (3 visible at a time, arrows page through). Example data — labelled "Example prices" in the UI. */
export const DESTINATIONS = [
  {
    id: 'lisbon',
    city: 'Lisbon',
    country: 'Portugal',
    emoji: '🏰',
    tag: 'City break',
    gradient: '#ffb36b, #c4507a 60%, #3b2a6b',
    fromNightly: 89,
    avgScore: 8.7,
    hotels: 1420,
    freeCancellationShare: 0.64,
  },
  {
    id: 'bali',
    city: 'Bali',
    country: 'Indonesia',
    emoji: '🏝️',
    tag: 'Beach',
    gradient: '#4fd1c5, #2b6cb0 60%, #1a2050',
    fromNightly: 54,
    avgScore: 8.6,
    hotels: 3210,
    freeCancellationShare: 0.71,
  },
  {
    id: 'kyoto',
    city: 'Kyoto',
    country: 'Japan',
    emoji: '⛩️',
    tag: 'Culture',
    gradient: '#ff9ac1, #7b5cff 60%, #1d1650',
    fromNightly: 120,
    avgScore: 8.9,
    hotels: 980,
    freeCancellationShare: 0.58,
  },
  {
    id: 'marrakech',
    city: 'Marrakech',
    country: 'Morocco',
    emoji: '🐪',
    tag: 'Desert',
    gradient: '#ffe3a3, #ff7a59 60%, #5b1f3a',
    fromNightly: 67,
    avgScore: 8.5,
    hotels: 1130,
    freeCancellationShare: 0.66,
  },
  {
    id: 'zermatt',
    city: 'Zermatt',
    country: 'Switzerland',
    emoji: '🏔️',
    tag: 'Mountains',
    gradient: '#a3d8ff, #5b8cff 60%, #13215e',
    fromNightly: 210,
    avgScore: 9.0,
    hotels: 320,
    freeCancellationShare: 0.52,
  },
  {
    id: 'santorini',
    city: 'Santorini',
    country: 'Greece',
    emoji: '🌅',
    tag: 'Island',
    gradient: '#ffd27a, #e0567a 60%, #2a1d55',
    fromNightly: 140,
    avgScore: 8.8,
    hotels: 760,
    freeCancellationShare: 0.6,
  },
  {
    id: 'reykjavik',
    city: 'Reykjavík',
    country: 'Iceland',
    emoji: '🌋',
    tag: 'Nature',
    gradient: '#9be7c4, #2fa89d 60%, #0f2e3a',
    fromNightly: 135,
    avgScore: 8.6,
    hotels: 410,
    freeCancellationShare: 0.55,
  },
]

/** Product commitments taken from the BRD — not marketing claims. */
export const SPECS = [
  { value: 2, prefix: '< ', suffix: ' s', label: 'to show search results', source: 'NFR, Performance' },
  { value: 31, label: 'nights per search, starting today', source: 'FR-G-001.2' },
  { value: 17, prefix: '0–', label: "children's ages for a correct price", source: 'FR-G-001.3' },
  { value: 100, suffix: '%', label: 'of mandatory taxes and fees in the total', source: 'FR-G-002.3' },
]

/** EU consumer-law transparency (BRD Constraints, FR-G-005 … FR-G-007). */
export const TRANSPARENCY = [
  {
    id: 'recommended',
    title: 'Recommended order, explained',
    text: 'By default results are sorted by "Recommended" — business rules such as hotel margin and partner agreements, never your personal history. You can sort by price, review score or distance at any time.',
  },
  {
    id: 'sponsored',
    title: 'Sponsored is always labelled',
    text: 'Hotels shown higher because they pay TravelMate carry a visible "Sponsored" label.',
  },
  {
    id: 'tags',
    title: 'Tags only when true',
    text: 'Tags like "Only 1 room left" or "Best price" appear only when current partner data supports them.',
  },
  {
    id: 'availability',
    title: 'Real-time availability',
    text: 'Rooms booked elsewhere disappear or show "No rooms available" within seconds.',
  },
]

/** Ticker under the hero — in-scope capabilities from the BRD. */
export const HIGHLIGHTS = [
  'Total price incl. taxes',
  'Review score 8+',
  'Free cancellation',
  'Wi-Fi · Parking · Breakfast',
  'List or map',
  'Sort by price, score or distance',
  'Your currency and language',
  'Desktop and mobile web',
]
