export const images = {
  heroSnow: {
    src: '/images/exterior-snow.jpg',
    alt: 'Zen Manali lodge with coral pillars and teal balconies under fresh snow, with snow-covered deodar mountains behind',
  },
  lodgeExterior: {
    src: '/images/exterior-dusk.jpg',
    alt: 'Zen Manali stone-and-timber lodge glowing at dusk beneath a pink Himalayan sky',
  },
  valleyBalcony: {
    src: '/images/balcony-snow.jpg',
    alt: 'View from an upper balcony across the snow-dusted courtyard towards the mountains',
  },
  mountainView: {
    src: '/images/snow-forest.jpg',
    alt: 'Mist drifting through a snow-covered deodar forest, viewed from the property',
  },
  glasshouseCafe: {
    src: '/images/cafe-interior.jpg',
    alt: 'The Glasshouse Cafe with timber walls, pendant lights and windows looking onto snowy trees',
  },
  cafeTable: {
    src: '/images/cafe-table.jpg',
    alt: 'A laid table for four in front of tall cafe windows framing snow-laden branches',
  },
  bonfireLounge: {
    src: '/images/bonfire.jpg',
    alt: 'Guests gathered around a stone fire pit under string lights, one playing guitar',
  },
  fireplaceLounge: {
    src: '/images/fireplace-lounge.jpg',
    alt: 'Common lounge with a stone fireplace, sectional sofa and a hand-painted floral mural',
  },
  gameRoom: {
    src: '/images/game-room.jpg',
    alt: 'A family playing air hockey in the attic common room',
  },
  snowWindow: {
    src: '/images/snow-window.jpg',
    alt: 'Red armchair and tea tray beside a timber window overlooking a snowy deodar forest',
  },
  gardenRoom: {
    src: '/images/deluxe-garden.jpg',
    alt: 'Sunlit room with a red headboard, teal wall and a wide timber window onto the garden',
  },
  valleyRoom: {
    src: '/images/valley-nook.jpg',
    alt: 'Two blue armchairs and a glass tea table by windows facing the valley and deodars',
  },
  premiumCottage: {
    src: '/images/cottage-room.jpg',
    alt: 'Bright room with a coral feature wall, navy headboard, butterfly artwork and a window sitting area',
  },
  premiumCottageCover: {
    src: '/images/premium-cottage.jpg',
    alt: 'Cedar-panelled room with a king bed, wooden-framed mirror, abstract triptych art on a sage wall, bedside lamps and a blue rug',
  },
  familySuite: {
    src: '/images/suite-room.jpg',
    alt: 'Suite bedroom with a teal wall, red upholstered headboard, lantern sconces and floral painting',
  },
  bonfireNight: {
    src: '/images/bonfire-night.jpg',
    alt: 'A couple on a stone bench beside a lit fire pit at night, one playing guitar, under string lights with teal iron chairs around the fire',
  },
  movieNight: {
    src: '/images/movie-night.jpg',
    alt: 'A couple seated close together at night, watching a projected screen under string lights and candles',
  },
  logo: {
    src: '/images/logo.jpg',
    alt: 'Zen Hotels by Keekoo Stays logo',
  },
} as const

export type SiteImage = { src: string; alt: string }

// ---------------------------------------------------------------------------
// Google Maps URL builders (official Maps URLs: https://developers.google.com/maps/documentation/urls)
// ---------------------------------------------------------------------------
// Verified property listing (name + address match across Expedia, Hotels.com, Trip.com, Travelocity):
//   "Zen Manali by Keekoo Stays, Log Huts, Hadimba Temple Road, Old Manali, Himachal Pradesh 175131"
// For pin-exact precision, paste the property's Google Place ID below (Google "Place ID Finder").
// When set, it is passed alongside the text query so Maps opens the exact listing.
export const PROPERTY_PLACE_ID = '' as string

const PROPERTY_MAPS_QUERY =
  'Zen Manali by Keekoo Stays, Log Huts, Hadimba Temple Road, Old Manali, Himachal Pradesh 175131'

const enc = encodeURIComponent

export function placeSearchUrl(query: string, placeId?: string) {
  return `https://www.google.com/maps/search/?api=1&query=${enc(query)}${placeId ? `&query_place_id=${enc(placeId)}` : ''}`
}

/** Directions from the property to a destination. Walking for on-foot hops, driving otherwise. */
export function directionsFromPropertyUrl(destinationQuery: string, mode: 'walk' | 'drive') {
  const travelmode = mode === 'walk' ? 'walking' : 'driving'
  return (
    `https://www.google.com/maps/dir/?api=1&origin=${enc(PROPERTY_MAPS_QUERY)}` +
    (PROPERTY_PLACE_ID ? `&origin_place_id=${enc(PROPERTY_PLACE_ID)}` : '') +
    `&destination=${enc(destinationQuery)}&travelmode=${travelmode}`
  )
}

export const property = {
  name: 'Zen Manali',
  fullName: 'Zen Manali by Keekoo Stays',
  operator: 'Keekoo Hospitality Pvt. Ltd.',
  rooms: 20,
  categories: 6,
  rating: 4.8,
  address: {
    line: 'Log Huts, Hadimba Temple Road',
    locality: 'Old Manali',
    region: 'Himachal Pradesh',
    postalCode: '175131',
    full: 'Log Huts, Hadimba Temple Road, Old Manali, Himachal Pradesh 175131',
  },
  phoneDisplay: '+91 73888 44438',
  phoneHref: 'tel:+917388844438',
  email: 'mitra@keekoo.in',
  website: 'https://zenhotels.in/',
  mapsUrl: placeSearchUrl(PROPERTY_MAPS_QUERY, PROPERTY_PLACE_ID),
} as const

// Single source of truth for every Book Now / Check Availability / Select Room button.
export const BOOKING_URL = 'https://letsbook.me/booking/zenmanalibykeekoostays'

export const booking = {
  defaultUrl: BOOKING_URL,
  datedUrl: BOOKING_URL,
} as const

export type RoomGroup = 'mountain' | 'valley' | 'family'

export type Room = {
  id: string
  index: string
  name: string
  price: number
  size: number
  view: string
  guests: string
  features: string[]
  image: SiteImage
  group: RoomGroup[]
  description: string
}

export const rooms: Room[] = [
  {
    id: 'premium-cottage',
    index: '05',
    name: 'Premium Cottage Mountain View',
    price: 4499,
    size: 300,
    view: 'Unobstructed Himalayan Ridge View',
    guests: 'Up to 2–3 Guests',
    features: ['Independent Cottage Charm', 'Timber Ceilings', 'Private Balcony', 'Plush Seating'],
    image: images.premiumCottageCover,
    group: ['mountain'],
    description: 'Timber ceilings, ridge balcony.',
  },
  {
    id: 'family-suite',
    index: '06',
    name: 'Family Suite with Mountain View',
    price: 5499,
    size: 420,
    view: '180° Snow-Clad Peak View',
    guests: 'Up to 4 Guests',
    features: ['Two Interconnected Sleeping Zones', 'Living Nook', 'Panoramic Valley Windows'],
    image: images.familySuite,
    group: ['family', 'mountain'],
    description: 'Two sleeping zones, peak views.',
  },
  {
    id: 'deluxe-mountain',
    index: '03',
    name: 'Deluxe Mountain View',
    price: 3699,
    size: 250,
    view: 'Snow-Peak & Forest View',
    guests: 'Up to 2–3 Guests',
    features: ['King Bed', 'Panoramic Windows', 'Wooden Flooring', 'Heater on Request'],
    image: images.snowWindow,
    group: ['mountain'],
    description: 'Panoramic windows, snow peaks.',
  },
  {
    id: 'deluxe-valley',
    index: '02',
    name: 'Deluxe Valley Facing',
    price: 3499,
    size: 230,
    view: 'Kullu Valley View',
    guests: 'Up to 2–3 Guests',
    features: ['King Bed', 'Private Sit-Out Balcony', 'Mountain Breeze', 'Tea/Coffee Maker'],
    image: images.valleyRoom,
    group: ['valley'],
    description: 'A sit-out facing the valley.',
  },
  {
    id: 'standard-garden',
    index: '01',
    name: 'Standard Garden View',
    price: 2999,
    size: 200,
    view: 'Garden & Deodar View',
    guests: 'Up to 2 Guests',
    features: ['Queen Bed', 'Warm Cedar Interiors', 'En-suite Bath', 'High-Speed Wi-Fi'],
    image: images.gardenRoom,
    group: ['valley'],
    description: 'Cedar warmth over the garden.',
  },
]


export const roomFilters: { id: 'all' | RoomGroup; label: string }[] = [
  { id: 'all', label: 'All Stays' },
  { id: 'mountain', label: 'Mountain View' },
  { id: 'valley', label: 'Valley & Garden' },
  { id: 'family', label: 'Family & Group' },
]

export const offerings = [
  {
    id: 'balconies',
    title: 'Mountain View Balconies',
    description: 'Morning tea above the snowy courtyard.',
    image: images.valleyBalcony,
  },
  {
    id: 'bonfire',
    title: 'Evening Bonfire & Acoustic Lounge',
    description: 'Firelit evenings, a guitar nearby.',
    image: images.bonfireLounge,
  },
  {
    id: 'workation',
    title: 'Workation Wi-Fi & Power Backup',
    description: 'Fast Wi-Fi, 24/7 power.',
    image: images.snowWindow,
  },
  {
    id: 'desk',
    title: 'Travel & Trekking Desk',
    description: 'Treks and day trips, planned for you.',
    image: images.mountainView,
  },
] as const

export const amenities = [
  'High-speed Wi-Fi',
  'Workation-ready environment',
  '24/7 power backup',
  'Evening bonfire & acoustic lounge',
  'Curated Manali travel & trekking desk',
  'On-site parking',
] as const

const landmarkData = [
  { name: 'Hadimba Devi Temple', place: 'Hadimba Devi Temple, Manali, Himachal Pradesh', distance: '400m', mode: 'walk' as const, time: '4-minute forest walk', note: 'Cedar-forest sanctuary.' },
  { name: 'Old Manali Cafe Street', place: 'Old Manali Cafe Street, Manu Temple Road, Old Manali, Manali, Himachal Pradesh', distance: '1.2km', mode: 'drive' as const, time: '5-minute drive', note: 'Riverside cafes, live music.' },
  { name: 'Mall Road, Manali', place: 'Mall Road, Manali, Himachal Pradesh', distance: '2.1km', mode: 'drive' as const, time: '8-minute drive', note: 'Tibetan market, handicrafts.' },
  { name: 'Jogini Waterfall', place: 'Jogini Waterfall, Vashisht, Manali, Himachal Pradesh', distance: '3.5km', mode: 'drive' as const, time: 'Guided day trip', note: 'A trail to the falls.' },
  { name: 'Solang Valley', place: 'Solang Valley, Manali, Himachal Pradesh', distance: '14km', mode: 'drive' as const, time: 'Guided day trip', note: 'Paragliding and snow sports.' },
]

// Every destination gets its own directions link from the Zen Manali property.
export const landmarks = landmarkData.map((l) => ({
  ...l,
  mapsUrl: directionsFromPropertyUrl(l.place, l.mode),
}))

// Photography gallery. Every genuine property photograph in /public/images appears exactly once (the logo is not a photograph).
// `caption` is short display text; `alt` (from `images`) describes the photograph. `position` is the CSS object-position
// used when a frame is cropped on the homepage collage.
export type GalleryImage = SiteImage & { caption: string; position?: string }

export const galleryImages: GalleryImage[] = [
  { ...images.heroSnow, caption: 'The lodge under fresh snow', position: '50% 55%' },
  { ...images.lodgeExterior, caption: 'The lodge at dusk', position: '50% 55%' },
  { ...images.mountainView, caption: 'Mist through the deodars', position: '50% 55%' },
  { ...images.valleyBalcony, caption: 'Balcony over the courtyard', position: '50% 45%' },
  { ...images.glasshouseCafe, caption: 'The Glasshouse Cafe', position: '50% 62%' },
  { ...images.cafeTable, caption: 'A table by the windows', position: '50% 55%' },
  { ...images.bonfireLounge, caption: 'Evenings around the fire pit', position: '50% 58%' },
  { ...images.bonfireNight, caption: 'Bonfire & acoustic lounge', position: '50% 58%' },
  { ...images.movieNight, caption: 'Under the string lights', position: '50% 40%' },
  { ...images.fireplaceLounge, caption: 'Fireside lounge', position: '50% 62%' },
  { ...images.gameRoom, caption: 'The attic games room', position: '50% 55%' },
  { ...images.snowWindow, caption: 'Window seat over the snow', position: '50% 55%' },
  { ...images.gardenRoom, caption: 'Deluxe Garden room', position: '50% 55%' },
  { ...images.valleyRoom, caption: 'Valley-view nook', position: '50% 55%' },
  { ...images.premiumCottage, caption: 'Premium Cottage', position: '50% 55%' },
  { ...images.familySuite, caption: 'Family Suite', position: '50% 62%' },
]

// Homepage slider: eight photographs across the property (exterior, views, cafe, evenings, lounge, rooms), shown one at a time.
// Every entry is also in `galleryImages`, so the full gallery page holds every photograph exactly once.
export const galleryFeatured: GalleryImage[] = [
  images.lodgeExterior,
  images.glasshouseCafe,
  images.valleyBalcony,
  images.bonfireNight,
  images.fireplaceLounge,
  images.premiumCottage,
  images.heroSnow,
  images.mountainView,
].map((img) => galleryImages.find((g) => g.src === img.src)!)

/** `label` is a neutral descriptor. Only show "Verified Stay" once a review is genuinely verified. */
export type Review = { quote: string; author: string; stay: string; label: string; rating: number }

// SAMPLE TEXT: replace every entry below with genuine, verified guest reviews before launch.
export const reviews: Review[] = [
  { quote: 'Walked to Hadimba Devi Temple in minutes, and woke up to snow on the deodars from our balcony.', author: 'Aarav M.', stay: 'Stayed Jan 2026', label: 'Guest Experience', rating: 5 },
  { quote: 'Breakfast at the Glasshouse Cafe with the forest outside the glass was the highlight of our trip.', author: 'Priya & Karan', stay: 'Stayed Dec 2025', label: 'Guest Experience · Couple', rating: 5 },
  { quote: 'Warm, helpful staff, spotless cedar rooms, and a bonfire every evening. We will be back.', author: 'Neha S.', stay: 'Stayed Nov 2025', label: 'Guest Experience', rating: 5 },
]

export const experienceSteps = [
  { id: 'bonfire', title: 'Bonfire Evenings Under Cedar', description: 'Stone fire pit, string lights and acoustic warmth in the crisp Old Manali night.', image: images.bonfireLounge },
  { id: 'mornings', title: 'Orchard & Snow-Peak Mornings', description: 'Deodar mist, apple blossoms and Rohtang valley views from your balcony.', image: images.valleyBalcony },
  { id: 'lounge', title: 'Fireside Lounge & Indoor Games', description: 'A stone fireplace in the lounge, and air hockey in the attic games room.', image: images.fireplaceLounge },
  { id: 'walks', title: 'Snow-Dusted Deodar Walks', description: 'Forest paths in the mist, 400m from Hadimba Devi Temple.', image: images.mountainView },
] as const

// The two real Glasshouse Cafe photographs, shown side by side in the cafe section.
export const cafeShowcase = {
  interior: { ...images.glasshouseCafe, label: 'Glasshouse interior' },
  table: { ...images.cafeTable, label: 'Window table' },
} as const

export const navLinks = [
  { label: 'Stays', href: '#stays' },
  { label: 'Experience', href: '#experience' },
  { label: 'Glasshouse Cafe', href: '#cafe' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Attractions', href: '#location' },
  { label: 'Gallery', href: '#gallery' },
] as const

export const formatPrice = (value: number) => `₹${value.toLocaleString('en-IN')}`
