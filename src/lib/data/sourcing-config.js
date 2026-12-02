export const SOURCING_FEE = 150
export const SUCCESS_COMMISSION_RATE = 0.07
export const SOURCING_WORKING_DAYS = 14
export const UPDATE_EVERY_WORKING_DAYS = 2
export const SHORTLIST_MIN = 2
export const SHORTLIST_TARGET = 3

export const SUPPORTED_SPINTEX_AREAS = [
  { value: 'spintex-road', label: 'Spintex Road' },
  { value: 'baatsona', label: 'Baatsona' },
  { value: 'flexible', label: 'Flexible across supported Spintex areas' },
]

export const ACCOMMODATION_TYPES = [
  { value: 'single-room-self-contained', label: 'Single room self-contained' },
  { value: 'chamber-and-hall-self-contained', label: 'Chamber and hall self-contained' },
  { value: 'two-bedroom', label: 'Two-bedroom apartment' },
  { value: 'three-bedroom', label: 'Three-bedroom apartment' },
]

const spintexRoadMinimums = {
  'single-room-self-contained': 1200,
  'chamber-and-hall-self-contained': 1700,
  'two-bedroom': 2300,
  'three-bedroom': 3500,
}
const baatsonaMinimums = { ...spintexRoadMinimums }

export const MINIMUM_MONTHLY_BUDGETS = {
  'spintex-road': spintexRoadMinimums,
  baatsona: baatsonaMinimums,
  flexible: { ...spintexRoadMinimums },
}

export function getMinimumMonthlyBudget(area, accommodationType) {
  return MINIMUM_MONTHLY_BUDGETS[area]?.[accommodationType] ?? 0
}

export const RENT_ADVANCE_OPTIONS = [1, 3, 6, 12]

export const AMENITY_OPTIONS = [
  'Reliable water',
  'Fibre or strong internet',
  'Private kitchen',
  'Private toilet and bathroom',
  'Security',
  'Parking',
  'Furnished',
  'Pet-friendly',
]
