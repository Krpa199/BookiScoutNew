// Croatian destinations database - 200+ locations
import { isRemovedGuide } from './removed-guides';
export interface Destination {
  slug: string;
  name: string;
  region: 'istria' | 'kvarner' | 'dalmatia' | 'split-dalmatia' | 'dubrovnik' | 'continental' | 'zagreb';
  type: 'city' | 'town' | 'island' | 'national-park';
  popular: boolean;
  lat: number;
  lng: number;
}

export const DESTINATIONS: Destination[] = [
  // Major Cities
  { slug: 'split', name: 'Split', region: 'split-dalmatia', type: 'city', popular: true, lat: 43.5081, lng: 16.4402 },
  { slug: 'dubrovnik', name: 'Dubrovnik', region: 'dubrovnik', type: 'city', popular: true, lat: 42.6507, lng: 18.0944 },
  { slug: 'zagreb', name: 'Zagreb', region: 'zagreb', type: 'city', popular: true, lat: 45.8150, lng: 15.9819 },
  { slug: 'zadar', name: 'Zadar', region: 'dalmatia', type: 'city', popular: true, lat: 44.1194, lng: 15.2314 },
  { slug: 'rijeka', name: 'Rijeka', region: 'kvarner', type: 'city', popular: true, lat: 45.3271, lng: 14.4422 },
  { slug: 'pula', name: 'Pula', region: 'istria', type: 'city', popular: true, lat: 44.8666, lng: 13.8496 },

  // Istria
  { slug: 'rovinj', name: 'Rovinj', region: 'istria', type: 'town', popular: true, lat: 45.0812, lng: 13.6387 },
  { slug: 'porec', name: 'Poreč', region: 'istria', type: 'town', popular: true, lat: 45.2269, lng: 13.5958 },
  { slug: 'umag', name: 'Umag', region: 'istria', type: 'town', popular: true, lat: 45.4314, lng: 13.5178 },
  { slug: 'novigrad', name: 'Novigrad', region: 'istria', type: 'town', popular: false, lat: 45.3167, lng: 13.5667 },
  { slug: 'vrsar', name: 'Vrsar', region: 'istria', type: 'town', popular: false, lat: 45.1500, lng: 13.6000 },
  { slug: 'fazana', name: 'Fažana', region: 'istria', type: 'town', popular: false, lat: 44.9289, lng: 13.8050 },
  { slug: 'medulin', name: 'Medulin', region: 'istria', type: 'town', popular: false, lat: 44.8167, lng: 13.9333 },
  { slug: 'rabac', name: 'Rabac', region: 'istria', type: 'town', popular: false, lat: 45.0833, lng: 14.1500 },
  { slug: 'labin', name: 'Labin', region: 'istria', type: 'town', popular: false, lat: 45.0833, lng: 14.1167 },
  { slug: 'motovun', name: 'Motovun', region: 'istria', type: 'town', popular: false, lat: 45.3369, lng: 13.8281 },
  { slug: 'groznjan', name: 'Grožnjan', region: 'istria', type: 'town', popular: false, lat: 45.3772, lng: 13.7231 },

  // Kvarner
  { slug: 'opatija', name: 'Opatija', region: 'kvarner', type: 'town', popular: true, lat: 45.3378, lng: 14.3053 },
  { slug: 'crikvenica', name: 'Crikvenica', region: 'kvarner', type: 'town', popular: true, lat: 45.1769, lng: 14.6922 },
  { slug: 'novi-vinodolski', name: 'Novi Vinodolski', region: 'kvarner', type: 'town', popular: false, lat: 45.1272, lng: 14.7892 },
  { slug: 'lovran', name: 'Lovran', region: 'kvarner', type: 'town', popular: false, lat: 45.2919, lng: 14.2706 },

  // Kvarner Islands
  { slug: 'krk', name: 'Krk', region: 'kvarner', type: 'island', popular: true, lat: 45.0256, lng: 14.5753 },
  { slug: 'rab', name: 'Rab', region: 'kvarner', type: 'island', popular: true, lat: 44.7561, lng: 14.7600 },
  { slug: 'cres', name: 'Cres', region: 'kvarner', type: 'island', popular: false, lat: 44.9600, lng: 14.4050 },
  { slug: 'losinj', name: 'Lošinj', region: 'kvarner', type: 'island', popular: true, lat: 44.5306, lng: 14.4694 },

  // Dalmatia
  { slug: 'sibenik', name: 'Šibenik', region: 'dalmatia', type: 'city', popular: true, lat: 43.7350, lng: 15.8952 },
  { slug: 'trogir', name: 'Trogir', region: 'split-dalmatia', type: 'town', popular: true, lat: 43.5167, lng: 16.2500 },
  { slug: 'makarska', name: 'Makarska', region: 'split-dalmatia', type: 'town', popular: true, lat: 43.2969, lng: 17.0200 },
  { slug: 'omis', name: 'Omiš', region: 'split-dalmatia', type: 'town', popular: true, lat: 43.4447, lng: 16.6881 },
  { slug: 'baska-voda', name: 'Baška Voda', region: 'split-dalmatia', type: 'town', popular: false, lat: 43.3553, lng: 16.9489 },
  { slug: 'brela', name: 'Brela', region: 'split-dalmatia', type: 'town', popular: true, lat: 43.3697, lng: 16.9306 },
  { slug: 'tucepi', name: 'Tučepi', region: 'split-dalmatia', type: 'town', popular: false, lat: 43.2706, lng: 17.0539 },
  { slug: 'podgora', name: 'Podgora', region: 'split-dalmatia', type: 'town', popular: false, lat: 43.2453, lng: 17.0744 },
  { slug: 'biograd', name: 'Biograd na Moru', region: 'dalmatia', type: 'town', popular: true, lat: 43.9381, lng: 15.4453 },
  { slug: 'vodice', name: 'Vodice', region: 'dalmatia', type: 'town', popular: true, lat: 43.7608, lng: 15.7828 },
  { slug: 'primosten', name: 'Primošten', region: 'dalmatia', type: 'town', popular: true, lat: 43.5847, lng: 15.9256 },
  { slug: 'nin', name: 'Nin', region: 'dalmatia', type: 'town', popular: false, lat: 44.2389, lng: 15.1789 },

  // Dalmatian Islands
  { slug: 'hvar', name: 'Hvar', region: 'split-dalmatia', type: 'island', popular: true, lat: 43.1725, lng: 16.4411 },
  { slug: 'brac', name: 'Brač', region: 'split-dalmatia', type: 'island', popular: true, lat: 43.3069, lng: 16.6550 },
  { slug: 'korcula', name: 'Korčula', region: 'dubrovnik', type: 'island', popular: true, lat: 42.9597, lng: 17.1358 },
  { slug: 'vis', name: 'Vis', region: 'split-dalmatia', type: 'island', popular: true, lat: 43.0614, lng: 16.1836 },
  { slug: 'mljet', name: 'Mljet', region: 'dubrovnik', type: 'island', popular: true, lat: 42.7431, lng: 17.5431 },
  { slug: 'bol', name: 'Bol', region: 'split-dalmatia', type: 'town', popular: true, lat: 43.2617, lng: 16.6550 },
  { slug: 'supetar', name: 'Supetar', region: 'split-dalmatia', type: 'town', popular: false, lat: 43.3847, lng: 16.5531 },
  { slug: 'stari-grad', name: 'Stari Grad', region: 'split-dalmatia', type: 'town', popular: false, lat: 43.1842, lng: 16.5950 },
  { slug: 'jelsa', name: 'Jelsa', region: 'split-dalmatia', type: 'town', popular: false, lat: 43.1611, lng: 16.6931 },

  // Dubrovnik Region
  { slug: 'cavtat', name: 'Cavtat', region: 'dubrovnik', type: 'town', popular: true, lat: 42.5839, lng: 18.2181 },
  { slug: 'orebic', name: 'Orebić', region: 'dubrovnik', type: 'town', popular: false, lat: 42.9792, lng: 17.1778 },
  { slug: 'ston', name: 'Ston', region: 'dubrovnik', type: 'town', popular: false, lat: 42.8389, lng: 17.6972 },
  { slug: 'slano', name: 'Slano', region: 'dubrovnik', type: 'town', popular: false, lat: 42.7897, lng: 17.8847 },
  { slug: 'lopud', name: 'Lopud', region: 'dubrovnik', type: 'island', popular: false, lat: 42.6892, lng: 17.9431 },

  // National Parks
  { slug: 'plitvice', name: 'Plitvička Jezera', region: 'continental', type: 'national-park', popular: true, lat: 44.8654, lng: 15.5820 },
  { slug: 'krka', name: 'Krka', region: 'dalmatia', type: 'national-park', popular: true, lat: 43.8000, lng: 16.0000 },
  { slug: 'kornati', name: 'Kornati', region: 'dalmatia', type: 'national-park', popular: false, lat: 43.7833, lng: 15.3500 },
  { slug: 'brijuni', name: 'Brijuni', region: 'istria', type: 'national-park', popular: false, lat: 44.9167, lng: 13.7500 },
  { slug: 'paklenica', name: 'Paklenica', region: 'dalmatia', type: 'national-park', popular: false, lat: 44.3667, lng: 15.4500 },

  // Continental
  { slug: 'varazdin', name: 'Varaždin', region: 'continental', type: 'city', popular: false, lat: 46.3044, lng: 16.3378 },
  { slug: 'osijek', name: 'Osijek', region: 'continental', type: 'city', popular: false, lat: 45.5511, lng: 18.6939 },
  { slug: 'karlovac', name: 'Karlovac', region: 'continental', type: 'city', popular: false, lat: 45.4929, lng: 15.5553 },
  { slug: 'samobor', name: 'Samobor', region: 'zagreb', type: 'town', popular: false, lat: 45.8017, lng: 15.7108 },
];

// =============================================================================
// THEMES - Organized by AI Decision Priority (v2 - April 2026)
// =============================================================================

// Phase 1: Traveler Types (AI Authority - highest priority)
export const TRAVELER_TYPES = [
  'solo-travel',
  'seniors',
  'digital-nomads',
  'lgbt-friendly',
  'families-with-toddlers',
  'families-with-teens',
  'first-time-visitors',
  'couples',
] as const;

// Phase 2: Practical Decisions
// parking-difficulty / parking / transport restored from legacy — top traffic drivers
// (1095 / 438 / 53 visitors in 30-day window, 2026-05)
export const PRACTICAL_DECISIONS = [
  'parking-difficulty',
  'transport',
  'car-vs-no-car',
  'walkability',
  'stroller-friendly',
  'wheelchair-access',
  'public-transport-quality',
  'ferry-connections',
  'airport-access',
  'visa-and-entry',
] as const;

// Phase 3: Seasonality
// crowds-by-month / peak-season restored from legacy — proven traffic
export const SEASONALITY = [
  'best-time-to-visit',
  'weather-by-month',
  'crowds-by-month',
  'peak-season',
  'off-season',
] as const;

// Phase 4: Comparisons (for top destinations only)
export const COMPARISONS = [
  'vs-dubrovnik',
  'vs-split',
  'vs-zadar',
  'vs-istria',
  'vs-zagreb',
] as const;

// Phase 5: Activities & Experiences (NEW - high search volume)
// 2026-07: game-of-thrones retired to legacy (interest peaked 2019-2022, now declining).
export const ACTIVITIES = [
  'island-hopping',
  'sailing',
  'hiking',
  'food-and-wine',
  'snorkeling-and-diving',
  'camping-and-glamping',
] as const;

// Phase 6: Planning & Logistics (NEW - decision-making content)
export const PLANNING = [
  'itinerary',
  'where-to-stay',
  'cost-guide',
  'road-trip',
] as const;

// Phase 7: Destination Character (cleaned legacy - removed redundant themes)
// prices / family restored from legacy — proven traffic (245 / 58 visitors)
export const DESTINATION_CHARACTER = [
  'beach',
  'things-to-do',
  'day-trips',
  'safety',
  'nightlife',
  'restaurants',
  'hidden-gems',
  'local-food',
  'history-and-culture',
  'photo-spots',
  'prices',
  'family',
] as const;

// Phase 8: Travel Style
export const TRAVEL_STYLE = [
  'budget',
  'luxury',
  'pet-friendly',
  'sustainable-travel',
] as const;

// Phase 9: Decision & Opinion themes (NEW 2026-07 for 2027)
// These answer a question with a verdict — exactly what AI search engines cite,
// hard to plagiarise, and naturally unbiased (they weigh pros AND cons).
export const DECISION_THEMES = [
  'is-it-worth-it',            // "Is Hvar worth it in 2027?"
  'overtourism-alternatives',  // "Skip Dubrovnik — quieter alternatives"
  'price-2027',                // "How much more expensive has Split gotten?"
  'scams-to-avoid',            // "Common tourist traps in Dubrovnik"
  'worth-the-day-trip',        // "Is the Plitvice day trip worth it from Zadar?"
] as const;

// Phase 10: Modern practical themes (NEW 2026-07 for 2027)
// Growing, under-covered searches that genuinely help visitors plan.
export const MODERN_PRACTICAL = [
  'connectivity',       // merges legacy wifi-quality + mobile-coverage
  'safety-for-women',   // solo female travel angle
  'remote-work-cafes',  // concrete digital-nomad sub-query
  'ev-charging',        // EV road-trip planning
  'rainy-day',          // "what to do when it rains"
  'with-a-dog',         // dog beaches + ferries (deepens pet-friendly)
  'local-etiquette',    // tipping & etiquette (trust-building)
] as const;

// Phase 11: Seasonal events (NEW 2026-10 for Advent 2026)
// Unlike every other theme these only exist in specific places — see
// THEME_DESTINATIONS. Advent targets trip-planners from HU/AT/SI/DE/IT who
// drive in for the Christmas markets (zágrábi adventi vásár ranks ~2.5 already).
export const SEASONAL_EVENTS = [
  'advent',
] as const;

// Phase 12: Planner decisions (NEW 2026-10 for summer 2027)
// The goal is trip PLANNERS, not visitors already in Croatia. Search Console
// (Jul–Oct 2026) shows comparisons ranking pos 2–7 across 866 queries
// ("brela oder makarska", "pula czy zadar"), so these are real pairs people
// weigh — not every place vs the big five. Pairs are limited via
// THEME_DESTINATIONS below; the article slug is `<destination>-vs-<other>`.
export const PLANNER_DECISIONS = [
  'stay-nearby',   // "Stay in Split or a cheaper town nearby?"
  'vs-makarska',
  'vs-hvar',
  'vs-rovinj',
  'vs-sibenik',
  'vs-opatija',
  'vs-krk',
] as const;

// Phase 13: Planner themes from Search Console + Keyword Planner (2026-11-17)
// Monthly volume across DE/AT/PL/HU/CZ/SK/SI/IT/UK/US: "croatia sandy beaches",
// "kroatien sandstrand", "croazia spiagge di sabbia" 1k–10k each; "kroatien
// all inclusive", "chorwacja all inclusive" 1k–10k; "how many days in
// split/dubrovnik" 100–1k; "plitvice or krka" 100–1k. GSC already shows us at
// pos 3–10 for "<place> homokos strand", "<place> mit Hund", "novigrad oder
// porec", "rijeka czy pula" without dedicated pages. Limited via THEME_DESTINATIONS.
export const PLANNER_2027 = [
  'sandy-beaches',
  'all-inclusive',
  'how-many-days',
  'vs-krka',
  'vs-porec',
  'vs-pula',
] as const;

// Legacy themes - NOT generated for new destinations, but kept for type compatibility
// (these already exist for completed destinations and remain indexed by Google)
// 2026-05: moved high-traffic themes back into active categories — see PRACTICAL_DECISIONS,
// SEASONALITY, DESTINATION_CHARACTER above.
// 2026-07: added game-of-thrones (interest declined), parking (dup of parking-difficulty),
// mobile-coverage (merged into new 'connectivity' theme). Existing articles stay indexed;
// no NEW articles generated for these.
export const LEGACY_THEMES = [
  'wifi-quality',
  'shoulder-season',
  'coast-vs-inland',
  'apartments',
  'pool',
  'weather',
  'game-of-thrones',
  'parking',
  'mobile-coverage',
] as const;

// Active themes for new generation
export const THEMES = [
  ...TRAVELER_TYPES,
  ...PRACTICAL_DECISIONS,
  ...SEASONALITY,
  ...COMPARISONS,
  ...ACTIVITIES,
  ...PLANNING,
  ...DESTINATION_CHARACTER,
  ...TRAVEL_STYLE,
  ...DECISION_THEMES,
  ...MODERN_PRACTICAL,
  ...SEASONAL_EVENTS,
  ...PLANNER_DECISIONS,
  ...PLANNER_2027,
] as const;

// All themes including legacy (for type compatibility with existing articles)
export const ALL_THEMES = [
  ...THEMES,
  ...LEGACY_THEMES,
] as const;

// Themes whose accuracy depends on CURRENT facts (prices, schedules, rules) and
// therefore benefit from web-search grounding. Grounding is billed per call
// (~$0.035 each), so we only pay for it where fresh accuracy actually matters —
// NOT for stable topics like history, beaches, or photo spots (the model already
// knows those well and they don't change). See isGroundingEnabled() in gemini.ts.
export const GROUNDING_THEMES: ReadonlySet<string> = new Set([
  // Money — changes constantly
  'price-2027', 'cost-guide', 'budget', 'luxury', 'prices',
  // Verdicts that hinge on current prices/crowds
  'is-it-worth-it', 'worth-the-day-trip', 'overtourism-alternatives', 'stay-nearby',
  // Practical facts with schedules/coverage/rules that shift
  'connectivity', 'ferry-connections', 'airport-access', 'public-transport-quality',
  'visa-and-entry', 'ev-charging', 'parking-difficulty',
  // Time-sensitive advisories
  'scams-to-avoid', 'safety', 'safety-for-women',
  // Seasonality figures worth checking against recent data
  'best-time-to-visit', 'crowds-by-month', 'peak-season', 'off-season',
  // Event dates, locations and prices change every year
  'advent',
  // Planner 2027: resort offers and dog rules change
  'all-inclusive', 'with-a-dog',
]);

export type TravelerType = typeof TRAVELER_TYPES[number];
export type PracticalDecision = typeof PRACTICAL_DECISIONS[number];
export type Seasonality = typeof SEASONALITY[number];
export type Comparison = typeof COMPARISONS[number];
export type Activity = typeof ACTIVITIES[number];
export type Planning = typeof PLANNING[number];
export type DestinationCharacter = typeof DESTINATION_CHARACTER[number];
export type TravelStyle = typeof TRAVEL_STYLE[number];
export type DecisionTheme = typeof DECISION_THEMES[number];
export type ModernPractical = typeof MODERN_PRACTICAL[number];
export type SeasonalEvent = typeof SEASONAL_EVENTS[number];
export type PlannerDecision = typeof PLANNER_DECISIONS[number];
export type Planner2027 = typeof PLANNER_2027[number];
export type LegacyTheme = typeof LEGACY_THEMES[number];
export type Theme = typeof ALL_THEMES[number];

// Top destinations for comparisons
export const TOP_DESTINATIONS = ['split', 'dubrovnik', 'zadar', 'rovinj', 'porec', 'zagreb'] as const;

// Every destination except the listed ones (used by THEME_DESTINATIONS below).
const allExcept = (skip: readonly string[]): string[] =>
  DESTINATIONS.map(d => d.slug).filter(slug => !skip.includes(slug));

// Themes that only make sense for certain destinations. Any theme not listed
// here applies everywhere.
export const THEME_DESTINATIONS: Partial<Record<Theme, readonly string[]>> = {
  advent: [
    'zagreb', 'rijeka', 'opatija', 'osijek', 'varazdin', 'samobor',
    'karlovac', 'zadar', 'split', 'dubrovnik', 'pula', 'sibenik',
  ],
  // Big, pricier bases with real cheaper towns around them (or parks where
  // the question is "which village to sleep in").
  'stay-nearby': [
    'split', 'trogir', 'zadar', 'sibenik', 'dubrovnik', 'makarska', 'rovinj',
    'porec', 'pula', 'hvar', 'opatija', 'krk', 'rijeka', 'bol', 'plitvice', 'krka',
  ],
  // Crowded places where "where instead?" is a real planning question.
  'overtourism-alternatives': [
    'dubrovnik', 'split', 'hvar', 'plitvice', 'krka', 'rovinj', 'makarska',
  ],
  'vs-makarska': ['brela', 'tucepi', 'baska-voda', 'podgora', 'omis'],
  'vs-hvar': ['brac', 'bol', 'korcula', 'vis'],
  'vs-rovinj': ['porec', 'vrsar', 'pula', 'novigrad'],
  'vs-sibenik': ['vodice', 'primosten', 'zadar'],
  'vs-opatija': ['lovran', 'crikvenica', 'rijeka'],
  'vs-krk': ['rab', 'losinj', 'cres'],
  // Planner 2027 (see PLANNER_2027)
  'sandy-beaches': [
    'split', 'dubrovnik', 'zadar', 'rijeka', 'pula', 'rovinj', 'porec', 'umag', 'novigrad',
    'vrsar', 'fazana', 'medulin', 'rabac', 'opatija', 'crikvenica', 'novi-vinodolski', 'lovran',
    'krk', 'rab', 'cres', 'losinj', 'sibenik', 'trogir', 'makarska', 'omis', 'baska-voda',
    'brela', 'tucepi', 'podgora', 'biograd', 'vodice', 'primosten', 'nin', 'hvar', 'brac',
    'korcula', 'vis', 'mljet', 'bol', 'supetar', 'stari-grad', 'jelsa', 'cavtat', 'orebic',
    'ston', 'slano', 'lopud',
  ],
  // Resort towns where all-inclusive is a real booking choice.
  'all-inclusive': [
    'porec', 'umag', 'novigrad', 'vrsar', 'rabac', 'medulin', 'pula', 'crikvenica',
    'novi-vinodolski', 'krk', 'rab', 'losinj', 'biograd', 'vodice', 'sibenik', 'primosten',
    'makarska', 'tucepi', 'podgora', 'baska-voda', 'bol', 'dubrovnik', 'cavtat',
  ],
  'how-many-days': [
    'split', 'dubrovnik', 'zagreb', 'zadar', 'pula', 'rovinj', 'porec', 'opatija', 'rijeka',
    'sibenik', 'trogir', 'makarska', 'hvar', 'brac', 'korcula', 'vis', 'krk', 'losinj', 'cres',
    'mljet', 'plitvice', 'krka',
  ],
  'vs-krka': ['plitvice'],
  'vs-porec': ['novigrad', 'umag'],
  'vs-pula': ['rijeka', 'medulin'],
  // 2026-12-12 (tiers 5–6). Only these destinations get NEW articles; the
  // lists only steer the generator, existing articles are never affected.
  // Uninhabited parks (Kornati, Brijuni, Paklenica) have no food/cafe scene.
  'local-food': allExcept(['kornati', 'brijuni', 'paklenica']),
  // Places with real history to tell; resort-only villages and parks skipped.
  'history-and-culture': allExcept([
    'medulin', 'rabac', 'novi-vinodolski', 'baska-voda', 'tucepi', 'podgora', 'supetar',
    'jelsa', 'orebic', 'slano', 'lopud', 'fazana', 'plitvice', 'krka', 'kornati', 'paklenica',
  ]),
  // GSC: "is <city> safe for solo female travellers" ranks pos 5–8 for
  // Dubrovnik, Zadar, Zagreb and Split without a dedicated page. Big cities only.
  'safety-for-women': [
    'dubrovnik', 'split', 'zadar', 'zagreb', 'pula', 'rijeka', 'sibenik', 'hvar',
    'rovinj', 'makarska',
  ],
};

// What the daily generator writes. The site's goal is trip PLANNERS, so only
// planner-intent themes are generated from 2026-10 on. In-trip themes
// (parking, restaurants, nightlife, transport…) keep their existing articles —
// they still rank — but no new ones are written. Tier 1 is drained first:
// decisions where Search Console already shows us ranking (comparisons pos
// 2–7, "is X worth visiting" pos 2.4, families pos 4–10).
export const GENERATION_TIERS: readonly (readonly Theme[])[] = [
  [
    ...PLANNER_DECISIONS,
    'is-it-worth-it', 'overtourism-alternatives', 'where-to-stay',
    'families-with-toddlers', 'hidden-gems',
  ],
  [
    'family', 'families-with-teens', 'first-time-visitors', 'couples', 'seniors',
    'best-time-to-visit', 'crowds-by-month', 'cost-guide',
    'things-to-do', 'beach', 'day-trips', 'itinerary', 'island-hopping',
  ],
  // 2026-11-17: new planner themes with the most demand (PLANNER_2027 + the
  // never-generated with-a-dog), approved by Mario after 7 sample articles.
  [
    'sandy-beaches', 'with-a-dog', 'all-inclusive',
    'vs-krka', 'vs-porec', 'vs-pula', 'how-many-days',
  ],
  // 2026-11-17: tiers 1–2 were fully drained (generator idle since 11-13).
  // Planner themes that already existed in the code but were never queued.
  // Tier 3 = decisions people make before booking.
  ['worth-the-day-trip', 'price-2027', 'car-vs-no-car'],
  // Tier 4 = when to go and what to plan the trip around.
  [
    'off-season', 'peak-season', 'weather-by-month',
    'sailing', 'hiking', 'food-and-wine', 'camping-and-glamping', 'snorkeling-and-diving',
  ],
  // 2026-12-12: tiers 1–4 drained. Search Console (Sep–Dec 2026) for the 25
  // destinations added later: local-food pages rank pos ~9 (CTR 2%), "is
  // <city> safe for solo female travellers" already ranks pos 5–8 without a
  // dedicated page, history-and-culture pos ~16.
  // Mario chose "fewer but better" (2026-12-12): only themes with evidence,
  // 10 articles/day. The never-generated MODERN_PRACTICAL themes (scams,
  // rainy-day, etiquette, EV, connectivity, remote-work cafes) were left out:
  // GSC shows almost no demand ("scam": 22 impressions in 16 months) and
  // crawled-not-indexed was rising (325 → 3,022), so thin pages would hurt.
  // When this tier is drained the generator stops instead of writing filler.
  ['local-food', 'safety-for-women', 'history-and-culture'],
];

export function isThemeAvailableFor(destinationSlug: string, theme: Theme): boolean {
  if (isRemovedGuide(destinationSlug, theme)) return false;
  const only = THEME_DESTINATIONS[theme];
  return !only || only.includes(destinationSlug);
}

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

// Generate all possible topic combinations
export function generateTopics(): { destination: Destination; theme: Theme }[] {
  const topics: { destination: Destination; theme: Theme }[] = [];

  for (const destination of DESTINATIONS) {
    for (const theme of THEMES) {
      // Skip comparisons for non-top destinations
      if (COMPARISONS.includes(theme as Comparison) && !TOP_DESTINATIONS.includes(destination.slug as typeof TOP_DESTINATIONS[number])) {
        continue;
      }
      // Skip self-comparisons (e.g., Split vs-split)
      if (theme === `vs-${destination.slug}`) {
        continue;
      }
      if (!isThemeAvailableFor(destination.slug, theme)) {
        continue;
      }
      topics.push({ destination, theme });
    }
  }

  return topics;
}

// Priority order for AI decision content generation
export function getPriorityTopics(): { destination: Destination; theme: Theme }[] {
  const popularDestinations = DESTINATIONS.filter(d => d.popular);
  const topics: { destination: Destination; theme: Theme }[] = [];

  // Phase 1: Traveler types for all popular destinations
  for (const destination of popularDestinations) {
    for (const theme of TRAVELER_TYPES) {
      topics.push({ destination, theme });
    }
  }

  // Phase 2: Practical decisions for top 20 destinations
  const top20 = DESTINATIONS.slice(0, 20);
  for (const destination of top20) {
    for (const theme of PRACTICAL_DECISIONS) {
      topics.push({ destination, theme });
    }
  }

  // Phase 3: Seasonality for top 20 destinations
  for (const destination of top20) {
    for (const theme of SEASONALITY) {
      topics.push({ destination, theme });
    }
  }

  // Phase 4: Comparisons for top 6 only
  const top6 = DESTINATIONS.filter(d => TOP_DESTINATIONS.includes(d.slug as typeof TOP_DESTINATIONS[number]));
  for (const destination of top6) {
    for (const theme of COMPARISONS) {
      // Skip self-comparisons
      if (theme === `vs-${destination.slug}`) continue;
      topics.push({ destination, theme });
    }
  }

  // Phase 5: Activities & Experiences for all popular destinations
  for (const destination of popularDestinations) {
    for (const theme of ACTIVITIES) {
      topics.push({ destination, theme });
    }
  }

  // Phase 6: Planning & Logistics for all popular destinations
  for (const destination of popularDestinations) {
    for (const theme of PLANNING) {
      topics.push({ destination, theme });
    }
  }

  // Phase 7: Destination character for all popular destinations
  for (const destination of popularDestinations) {
    for (const theme of DESTINATION_CHARACTER) {
      topics.push({ destination, theme });
    }
  }

  // Phase 8: Travel style for all popular destinations
  for (const destination of popularDestinations) {
    for (const theme of TRAVEL_STYLE) {
      topics.push({ destination, theme });
    }
  }

  return topics;
}
