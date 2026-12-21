// Curated luxury destination, holiday concept, experience, specialist & campaign data.
// Aligned with CEO Brand & Customer Experience Direction (14 December 2026)
// and Website Requirements Specification (9 November 2026).
// Note: Holiday collections are product concepts for development; live offers confirm
// availability, accurate inclusions, and current rates prior to booking.

export type DestinationSlug = 'saudi-arabia' | 'qatar' | 'bahrain';

export interface SeasonGuideItem {
  season: string;
  months: string;
  temperature: string;
  mood: string;
  idealFor: string;
}

export interface PlaceToExplore {
  name: string;
  region: string;
  description: string;
  image: string;
  tag: string;
}

export interface LuxuryStay {
  name: string;
  location: string;
  style: string;
  description: string;
  image: string;
  highlight: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface DestinationProfile {
  slug: DestinationSlug;
  name: string;
  gatewayLabel: string;
  eyebrow: string;
  tagline: string;
  storyHeadline: string;
  storyIntro: string;
  storyBody: string;
  heroImage: string;
  heroVideoUrl?: string;
  heroVideoMobileUrl?: string;
  cardImage: string;
  flightTimeFromLondon: string;
  idealStay: string;
  currencyLocal: string;
  timeZone: string;
  languageNote: string;
  leadCollectionNote?: string;
  pillars: string[];
  places: PlaceToExplore[];
  stays: LuxuryStay[];
  seasonGuide: SeasonGuideItem[];
  faqs: FaqItem[];
  experienceIds: string[];
  holidaySlugs: string[];
  campaignSlug: string;
}

export interface ItinerarySchedule {
  morning?: string;
  afternoon?: string;
  evening?: string;
}

export interface ItineraryDay {
  day: string;
  title: string;
  description: string;
  location?: string;
  overnight?: string;
  meals?: string;
  image?: string;
  imageCaption?: string;
  schedule?: ItinerarySchedule;
  note?: string;
}

export interface HolidayPackage {
  slug: string;
  title: string;
  subtitle: string;
  destination: DestinationSlug | 'twin-centre';
  destinationLabel: string;
  countries: DestinationSlug[];
  category:
    | 'signature'
    | 'desert'
    | 'coastal'
    | 'city-break'
    | 'family'
    | 'stopover'
    | 'wellness'
    | 'events'
    | 'spiritual'
    | 'twin-centre';
  nights: number;
  durationLabel: string;
  dateType: 'flexible' | 'fixed';
  hotelTier: string;
  guidePriceGbp: number;
  priceBasis: string;
  availabilityStatus: 'concept' | 'request' | 'event-pending';
  statusNote: string;
  heroImage: string;
  gallery: string[];
  highlights: string[];
  whySpecial: string;
  whyArabiaBeyond: string;
  included: string[];
  excluded: string[];
  bestMonths: string;
  cabinRecommendation: string;
  itinerary: ItineraryDay[];
  featured: boolean;
  logisticsNote?: string;
}

export type ExperienceCategory =
  | 'heritage'
  | 'desert-dining'
  | 'yacht'
  | 'art-culture'
  | 'wellness'
  | 'sports-events'
  | 'family'
  | 'culinary';

export interface CuratedExperience {
  id: string;
  title: string;
  category: ExperienceCategory;
  categoryLabel: string;
  destination: DestinationSlug | 'all';
  destinationLabel: string;
  location: string;
  duration: string;
  description: string;
  detail: string;
  image: string;
  featured: boolean;
}

export interface SpecialistLead {
  id: string;
  name: string;
  role: string;
  regionFocus: string;
  languages: string;
  email: string;
  phone: string;
  bio: string;
}

export interface CampaignShowcase {
  slug: string;
  code: string;
  destination: DestinationSlug;
  destinationName: string;
  seasonTag: string;
  title: string;
  subtitle: string;
  heroImage: string;
  objective: string;
  targetAudience: string;
  storyLead: string;
  highlights: { label: string; value: string }[];
  featuredHolidaySlugs: string[];
  featuredExperienceIds: string[];
  kpiFocus: string[];
}

// ─── Verified Local Image Asset Constants ──────────────────────
export const IMG = {
  diriyah: '/hero-diriyah-sunlit.jpg',
  riyadh: '/hero-riyadh-dusk.jpg',
  redSea: '/hero-redsea-twilight.jpg',
  alulaNight: '/hero-alula-night.jpg',
  alulaHegra: '/images/saudi-alula-hegra.jpg',
  jeddahAlBalad: '/images/saudi-jeddah-albalad.jpg',
  dohaHero: '/images/qatar-doha-hero.jpg',
  qatarDesert: '/images/qatar-desert-escape.jpg',
  bahrainHero: '/images/bahrain-manama-hero.jpg',
  bahrainSpa: '/images/bahrain-island-spa.jpg',
  desertDining: '/images/exp-desert-dining.jpg',
  yacht: '/images/exp-yacht-cruise.jpg',
  firstClass: '/images/exp-first-class.jpg',
  culinary: '/images/exp-culinary-heritage.jpg',
  motorsport: '/images/exp-bahrain-motorsport.jpg',
  artCulture: '/images/exp-art-culture.jpg',
};

// ─── Destinations (Three Distinct Stories) ─────────────────────
export const DESTINATIONS: DestinationProfile[] = [
  {
    slug: 'saudi-arabia',
    name: 'Saudi Arabia',
    gatewayLabel: 'Discover Saudi Arabia',
    eyebrow: 'Flagship Collection · A Journey of Discovery',
    tagline:
      'Ancient sandstone sanctuaries, mud-brick heritage capitals, coral reefs and visionary desert retreats.',
    storyHeadline:
      'Where millennia of Arabian heritage meet the boldest new horizons in luxury travel.',
    storyIntro:
      'Saudi Arabia unfolds as a journey of remarkable contrasts: the sculpted Nabataean silence of AlUla, the sunlit clay citadels of Diriyah, the cosmopolitan energy of Riyadh, the coral-stone merchant lanes of historic Jeddah, and the untouched archipelago of the Red Sea.',
    storyBody:
      'Designed especially for discerning UK and international travellers seeking longer, richer stays, our Saudi Arabia collection balances private historian-led discovery with exceptional desert and coastal sanctuaries, seamless luxury stopovers, and thoughtfully differentiated private Umrah journeys.',
    heroImage: IMG.alulaHegra,
    cardImage: IMG.diriyah,
    flightTimeFromLondon: '6h 25m direct to Riyadh or Jeddah',
    idealStay: '7 to 12 nights',
    currencyLocal: 'Saudi Riyal (SAR)',
    timeZone: 'GMT+3',
    languageNote: 'Arabic · English widely spoken in luxury hospitality',
    leadCollectionNote: 'Our richest initial collection — 5 curated concepts',
    pillars: [
      'Riyadh & Diriyah',
      'AlUla & Hegra',
      'Historic Jeddah',
      'The Red Sea',
      'Private Desert Retreats',
      'Premium Umrah',
    ],
    places: [
      {
        name: 'AlUla & Hegra',
        region: 'North-West Desert',
        description:
          'Open sandstone valleys, monumental carved Nabataean tombs, date-palm oases and stargazing skies far from any crowd.',
        image: IMG.alulaHegra,
        tag: 'UNESCO Heritage',
      },
      {
        name: 'Riyadh & Diriyah',
        region: 'Central Najd Plateau',
        description:
          'The mud-brick birthplace of the Kingdom at At-Turaif beside contemporary galleries, private salons and skyline dining.',
        image: IMG.diriyah,
        tag: 'Capital & Heritage',
      },
      {
        name: 'Historic Jeddah (Al-Balad)',
        region: 'Red Sea Coast',
        description:
          'Coral-stone merchant residences, carved teak rawashin balconies, spice souqs and coastal art terraces.',
        image: IMG.jeddahAlBalad,
        tag: 'Coastal Culture',
      },
      {
        name: 'The Red Sea',
        region: 'Western Archipelago',
        description:
          'Protected turquoise lagoons, flourishing coral gardens and low-impact overwater and island villa sanctuaries.',
        image: IMG.redSea,
        tag: 'Island Sanctuary',
      },
    ],
    stays: [
      {
        name: 'Private AlUla Canyon Villas',
        location: 'Ashar Valley & AlUla',
        style: 'Architectural Desert Sanctuary',
        description:
          'Floor-to-ceiling glass and sandstone suites tucked directly into silent desert formations with private terraces.',
        image: IMG.alulaHegra,
        highlight: 'Desert serenity & stargazing',
      },
      {
        name: 'Red Sea Overwater & Island Suites',
        location: 'Ummahat & Southern Lagoon',
        style: 'Barefoot Coastal Ultra-Luxury',
        description:
          'Secluded pool villas reached by private boat or seaplane, framing thriving coral reefs and endless horizon views.',
        image: IMG.redSea,
        highlight: 'Private lagoon access',
      },
      {
        name: 'Riyadh & Diriyah Flagship Hotels',
        location: 'Olaya, Diplomatic Quarter & Diriyah',
        style: 'Contemporary Urban Elegance',
        description:
          'Refined five-star residences pairing private butler service, spa sanctuaries and effortless access to heritage quarters.',
        image: IMG.riyadh,
        highlight: 'Gateway to Diriyah',
      },
    ],
    seasonGuide: [
      {
        season: 'Prime Cool Season',
        months: 'November – March',
        temperature: '18°C – 26°C',
        mood: 'Crisp sunlit days, star-filled desert evenings',
        idealFor: 'AlUla, Diriyah, desert dining & multi-centre touring',
      },
      {
        season: 'Shoulder Warmth',
        months: 'October & April',
        temperature: '24°C – 32°C',
        mood: 'Golden light and calm coastal seas',
        idealFor: 'Red Sea yachting, diving & quieter heritage visits',
      },
      {
        season: 'Coastal & Spiritual Season',
        months: 'May – September',
        temperature: '30°C – 40°C (inland)',
        mood: 'Resort-led escapes with cooling Red Sea breezes',
        idealFor: 'Private Red Sea villas, evening city life & off-peak value',
      },
    ],
    faqs: [
      {
        question: 'When is the best time to visit Saudi Arabia for AlUla and Diriyah?',
        answer:
          'November to March typically offers the most comfortable daytime temperatures for outdoor heritage walks, sandstone canyons and desert dining, with crisp evenings under clear skies.',
      },
      {
        question: 'Can we combine AlUla with the Red Sea in a single holiday?',
        answer:
          'Yes. Most guests pair three to four nights in AlUla with three to five nights at a Red Sea island sanctuary, connected via domestic flights or private transfers arranged in one unified itinerary.',
      },
      {
        question: 'Do UK travellers need a visa for Saudi Arabia?',
        answer:
          'UK passport holders are generally eligible to apply for a tourist e-visa or electronic visa waiver prior to departure. Visa rules, fees and passport validity requirements can change, so always verify current requirements with official authorities before travel.',
      },
      {
        question: 'Are the itineraries and prices shown bookable immediately?',
        answer:
          'Itineraries shown are curated guide concepts tailored to your dates, suite preferences and flight cabin. Our desk confirms live availability, exact inclusions and final pricing in writing before any payment is taken.',
      },
    ],
    experienceIds: [
      'private-heritage-alula',
      'desert-dining-lanterns',
      'red-sea-yacht',
      'arabian-culinary-salon',
    ],
    holidaySlugs: [
      'saudi-grand-discovery',
      'red-sea-luxury-retreat',
      'alula-heritage-desert-escape',
      'saudi-premium-stopover',
      'premium-umrah-journey',
    ],
    campaignSlug: 'winter-across-saudi',
  },
  {
    slug: 'qatar',
    name: 'Qatar',
    gatewayLabel: 'Discover Qatar',
    eyebrow: 'Sophisticated City Breaks & Stopovers',
    tagline:
      'Museum-grade architecture, refined waterfront hotels, private inland-sea dunes and effortless family luxury.',
    storyHeadline:
      'Where world-class art, coastal elegance and the quiet sweep of the Inland Sea meet in effortless harmony.',
    storyIntro:
      'Compact, luminous and remarkably refined, Qatar delivers extraordinary cultural and culinary depth within easy reach of Doha’s gleaming bay. Move smoothly from morning gallery walks beneath geometric limestone domes to private sunset majlis gatherings where desert dunes curve straight into the Gulf.',
    storyBody:
      'Whether planned as a three-to-five-night luxury city break, a multi-generational family holiday, a beach-and-desert pairing, or a curated stopover on routes to Asia and Australasia, every Doha journey is paced personally around your interests.',
    heroImage: IMG.dohaHero,
    cardImage: IMG.dohaHero,
    flightTimeFromLondon: '6h 45m direct to Doha',
    idealStay: '3 to 6 nights',
    currencyLocal: 'Qatari Riyal (QAR)',
    timeZone: 'GMT+3',
    languageNote: 'Arabic · English widely spoken across Doha',
    pillars: [
      'Doha Skyline & Corniche',
      'Museums & Architecture',
      'Fine Dining',
      'Family Luxury',
      'Inland Sea Desert',
      'Luxury Stopovers',
    ],
    places: [
      {
        name: 'Museum District & Corniche',
        region: 'Central Doha',
        description:
          'Architectural icons, waterfront promenades and private docent-led visits celebrating Islamic art and contemporary Gulf design.',
        image: IMG.artCulture,
        tag: 'Art & Culture',
      },
      {
        name: 'Khor Al Adaid (Inland Sea)',
        region: 'Southern Peninsula',
        description:
          'One of the rare places on earth where towering golden dunes meet a serene tidal sea, best experienced with a private host.',
        image: IMG.qatarDesert,
        tag: 'Coastal Desert',
      },
      {
        name: 'West Bay & The Pearl',
        region: 'Doha Waterfront',
        description:
          'Five-star beachfront towers, yacht marinas, elevated dining terraces and seamless access to private island clubs.',
        image: IMG.dohaHero,
        tag: 'Modern Luxury',
      },
    ],
    stays: [
      {
        name: 'Doha Waterfront Flagships',
        location: 'Corniche, West Bay & Lusail',
        style: 'Design-Led City Sanctuary',
        description:
          'Sweeping sea-facing suites with destination spas, acclaimed dining concepts and calm private beach clubs.',
        image: IMG.dohaHero,
        highlight: 'Direct seafront & skyline views',
      },
      {
        name: 'Private Desert & Coastal Pavilions',
        location: 'Khor Al Adaid & North Coast',
        style: 'Tented & Villa Hideaways',
        description:
          'Quiet low-density retreats offering candlelit dune dinners, private pools and guided marine excursions.',
        image: IMG.qatarDesert,
        highlight: 'Dunes meeting turquoise sea',
      },
      {
        name: 'Family Resort Villas',
        location: 'The Pearl & Katara Coast',
        style: 'Generational Beach Luxury',
        description:
          'Spacious interconnecting suites, curated children’s cultural clubs and calm private lagoons for relaxed family stays.',
        image: IMG.bahrainSpa,
        highlight: 'Effortless family pacing',
      },
    ],
    seasonGuide: [
      {
        season: 'Peak Terrace Season',
        months: 'November – March',
        temperature: '19°C – 26°C',
        mood: 'Warm sunshine and gentle sea breezes',
        idealFor: 'Alfresco dining, Inland Sea camps, art walks & stopovers',
      },
      {
        season: 'Golden Shoulder',
        months: 'October & April',
        temperature: '26°C – 32°C',
        mood: 'Ideal pool and beach temperatures',
        idealFor: 'Family beach escapes, yacht charters & coastal resorts',
      },
      {
        season: 'Summer Resort & Stopover',
        months: 'May – September',
        temperature: '33°C – 41°C',
        mood: 'World-class indoor galleries, spas & late-night dining',
        idealFor: 'High-value 2–3 night luxury stopovers & wellness retreats',
      },
    ],
    faqs: [
      {
        question: 'How long should we spend in Doha for a luxury stopover?',
        answer:
          'Two to three nights is typically enough to experience the museum district, Souq Waqif, a sunset dhow cruise and a half-day private excursion to Khor Al Adaid without feeling hurried.',
      },
      {
        question: 'Is Qatar suitable for multi-generational family holidays?',
        answer:
          'Yes. Doha offers calm private lagoons, interconnecting suites, engaging cultural museums and short airport transfer times, making winter-sun family breaks easy to coordinate.',
      },
      {
        question: 'What are the entry requirements for Qatar?',
        answer:
          'Entry and visa-on-arrival eligibility depend on nationality, passport validity and any mandatory health insurance rules in force at the time of travel. Always verify current guidance via official government channels before departing.',
      },
    ],
    experienceIds: [
      'doha-art-architecture',
      'desert-dining-lanterns',
      'family-discovery-gulf',
      'arabian-culinary-salon',
    ],
    holidaySlugs: [
      'qatar-luxury-doha-escape',
      'qatar-city-desert-combination',
      'qatar-premium-family-holiday',
      'qatar-luxury-stopover',
    ],
    campaignSlug: 'doha-refined-stopovers',
  },
  {
    slug: 'bahrain',
    name: 'Bahrain',
    gatewayLabel: 'Discover Bahrain',
    eyebrow: 'Boutique Island Luxury',
    tagline:
      'Intimate five-star island resorts, ancient pearling heritage, wellness spas, diving and twilight motorsport.',
    storyHeadline:
      'A serene Gulf archipelago where warm island hospitality meets pearl-diving heritage and effortless elegance.',
    storyIntro:
      'Long celebrated as the pearl of the Arabian Gulf, Bahrain offers an unhurried, deeply welcoming rhythm. Its boutique scale lets you pair serene beachfront spa sanctuaries with ancient fortresses, contemporary galleries, acclaimed dining rooms and celebrated coastal diving within minutes of Manama.',
    storyBody:
      'Ideal for restorative three-to-five-night escapes, romantic spa weekends, culinary and diving discoveries, and — when event access is confirmed — atmospheric twilight motorsport hospitality weekends.',
    heroImage: IMG.bahrainHero,
    cardImage: IMG.bahrainSpa,
    flightTimeFromLondon: '6h 35m direct to Bahrain',
    idealStay: '3 to 5 nights',
    currencyLocal: 'Bahraini Dinar (BHD)',
    timeZone: 'GMT+3',
    languageNote: 'Arabic · English spoken universally in hospitality',
    pillars: [
      'Manama & Bay Resorts',
      'Five-Star Spas',
      'Pearling Heritage',
      'Fine Dining',
      'Diving & Marine Life',
      'Motorsport Weekends',
    ],
    places: [
      {
        name: 'Manama & Bahrain Bay',
        region: 'Capital Waterfront',
        description:
          'A polished harbour skyline framed by boutique hotels, waterfront gardens and destination dining across quiet lagoons.',
        image: IMG.bahrainHero,
        tag: 'Island Capital',
      },
      {
        name: 'Island Spa Sanctuaries',
        region: 'South & West Coast',
        description:
          'Private-beach retreats blending travertine infinity pools, hammam rituals and restorative Gulf-facing suites.',
        image: IMG.bahrainSpa,
        tag: 'Wellness & Calm',
      },
      {
        name: 'Sakhir Desert Circuit Zone',
        region: 'Southern Bahrain',
        description:
          'Home to one of the region’s signature twilight motorsport weekends — curated only once official event access is confirmed.',
        image: IMG.motorsport,
        tag: 'Event Hospitality',
      },
    ],
    stays: [
      {
        name: 'Private Island Beachfront Resorts',
        location: 'Bahrain Bay & West Coast',
        style: 'Five-Star Sanctuary & Spa',
        description:
          'Low-rise villas and sea-view suites designed around serene lagoons, thermal wellness circuits and sunlit private beaches.',
        image: IMG.bahrainSpa,
        highlight: 'Intimate island tranquillity',
      },
      {
        name: 'Boutique Manama Waterfront Hotels',
        location: 'Manama Harbour',
        style: 'Cosmopolitan Urban Retreat',
        description:
          'Refined suites with direct access to galleries, souqs, private boat moorings and contemporary Gulf restaurants.',
        image: IMG.bahrainHero,
        highlight: 'Walkable cultural access',
      },
    ],
    seasonGuide: [
      {
        season: 'Prime Island Season',
        months: 'November – March',
        temperature: '19°C – 25°C',
        mood: 'Temperate breezes and crystal coastal light',
        idealFor: 'Heritage walks, spa breaks, outdoor dining & spring events',
      },
      {
        season: 'Warm Sea & Diving',
        months: 'April – May & October',
        temperature: '26°C – 32°C',
        mood: 'Warm tranquil waters ideal for pearl & reef dives',
        idealFor: 'Diving escapes, private boat charters & beachfront relaxation',
      },
      {
        season: 'Private Spa Retreat',
        months: 'June – September',
        temperature: '33°C – 39°C',
        mood: 'Calm, quiet five-star resort sanctuaries',
        idealFor: 'Restorative spa weekends & off-peak short escapes',
      },
    ],
    faqs: [
      {
        question: 'Can Bahrain be paired with Qatar on a single trip?',
        answer:
          'Yes. A direct regional flight of roughly 50 minutes connects Doha and Manama, making a 7-night culture-and-island twin-centre itinerary very comfortable.',
      },
      {
        question: 'Are Formula 1 race tickets included in the Motorsport Weekend guide?',
        answer:
          'No. Official grandstand or hospitality tickets are quoted separately and only offered once authorised access is formally confirmed in writing.',
      },
      {
        question: 'Do visitors need a visa for Bahrain?',
        answer:
          'Many nationalities can apply for an e-visa or obtain a visa on arrival depending on current regulations. Please confirm up-to-date requirements through official government sources before departure.',
      },
    ],
    experienceIds: [
      'bahrain-wellness-sanctuary',
      'bahrain-motorsport-hospitality',
      'red-sea-yacht',
      'arabian-culinary-salon',
    ],
    holidaySlugs: [
      'bahrain-spa-culture-break',
      'bahrain-motorsport-weekend',
      'bahrain-boutique-weekend-escape',
      'bahrain-diving-culinary-experience',
    ],
    campaignSlug: 'bahrain-boutique-escapes',
  },
];

// ─── Complete Holiday Concepts ─────────────────────────────────
export const HOLIDAYS: HolidayPackage[] = [
  {
    slug: 'saudi-grand-discovery',
    title: 'Riyadh, AlUla & Jeddah Journey',
    subtitle: 'Seven nights through heritage capitals, sculpted canyons and the Red Sea coast.',
    destination: 'saudi-arabia',
    destinationLabel: 'Saudi Arabia',
    countries: ['saudi-arabia'],
    category: 'signature',
    nights: 7,
    durationLabel: '7 nights · 8 days',
    dateType: 'flexible',
    hotelTier: 'Five-Star & Canyon Suites',
    guidePriceGbp: 4850,
    priceBasis: 'Guide price per person, twin share',
    availabilityStatus: 'concept',
    statusNote: 'Tailor-made guide itinerary · Availability & inclusions confirmed on enquiry',
    heroImage: IMG.alulaHegra,
    gallery: [IMG.diriyah, IMG.alulaHegra, IMG.jeddahAlBalad, IMG.desertDining],
    highlights: [
      'Private historian-led walk through Diriyah’s At-Turaif mud-brick citadel',
      'Three serene nights among the sandstone canyons of AlUla with Hegra access',
      'Twilight lantern-lit desert dinner beneath pristine northern skies',
      'Guided architectural stroll through Jeddah’s coral-stone Al-Balad quarter',
    ],
    whySpecial:
      'Designed as the definitive introduction to the Kingdom, this itinerary traces Saudi Arabia’s remarkable cultural arc — from central Najd roots to ancient Nabataean trade routes and Red Sea merchant life — without feeling rushed.',
    whyArabiaBeyond:
      'Every domestic flight, private chauffeur transfer, historian guide and dinner reservation is sequenced by our Arabia Luxury Desk, with 24/7 in-country concierge support throughout.',
    included: [
      'Return international flights from London (Business Class upgrade quoted on request)',
      'Internal flights: Riyadh → AlUla → Jeddah',
      '7 nights in selected five-star luxury hotels & canyon suites with daily breakfast',
      'Private chauffeur-driven transfers throughout',
      'Private guided tours of Diriyah, Hegra, Dadan & Jeddah Al-Balad',
      'One signature private desert dining evening in AlUla',
    ],
    excluded: [
      'Saudi tourist e-visa fees (assistance provided)',
      'Lunches, additional dinners and personal beverages',
      'Travel insurance and optional helicopter or hot-air balloon flights',
      'Tips and discretionary gratuities',
    ],
    bestMonths: 'November – March',
    cabinRecommendation: 'Business Class recommended for overnight departure',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrive in Riyadh',
        location: 'Riyadh',
        overnight: 'Five-Star Riyadh Residence',
        meals: 'In-flight / Evening at leisure',
        image: IMG.riyadh,
        imageCaption: 'Riyadh skyline at dusk',
        description:
          'Arrive into King Khalid International Airport for a warm meet-and-greet welcome, private chauffeur transfer to your five-star residence and time to unwind overlooking the illuminated capital.',
        schedule: {
          afternoon: 'Private arrival transfer, hotel check-in and quiet refreshment.',
          evening: 'Optional sunset terrace aperitif and relaxed dinner reservation.',
        },
      },
      {
        day: 'Day 2',
        title: 'Diriyah & Contemporary Riyadh',
        location: 'Diriyah & Riyadh',
        overnight: 'Five-Star Riyadh Residence',
        meals: 'Breakfast included',
        image: IMG.diriyah,
        imageCaption: 'Sunlit mud-brick architecture at At-Turaif, Diriyah',
        description:
          'Step into the birthplace of the Kingdom with a private historian exploring the mud-brick alleys of At-Turaif and Bujairi Terrace, followed by contemporary galleries and Najdi fine dining.',
        schedule: {
          morning: 'Private guided tour of UNESCO-listed At-Turaif.',
          afternoon: 'Leisurely lunch overlooking Wadi Hanifah and contemporary art galleries.',
          evening: 'Curated Najdi tasting dinner in the Diplomatic Quarter or Olaya.',
        },
        note: 'Modest, breathable attire and comfortable walking shoes recommended for heritage quarters.',
      },
      {
        day: 'Day 3',
        title: 'Fly to AlUla',
        location: 'AlUla & Ashar Valley',
        overnight: 'Luxury Canyon Villa Suite',
        meals: 'Breakfast included',
        image: IMG.alulaNight,
        imageCaption: 'Desert formations beneath AlUla night skies',
        description:
          'Take a morning flight north into sculpted sandstone valleys. Settle into your architectural desert suite surrounded by silent rock faces and watch late-afternoon light shift across Elephant Rock.',
        schedule: {
          morning: 'Private airport transfer and direct domestic flight to AlUla.',
          afternoon: 'Check-in, villa terrace rest and golden-hour viewpoint stop.',
        },
      },
      {
        day: 'Day 4',
        title: 'Hegra & Oasis Heritage',
        location: 'Hegra, Dadan & AlUla Old Town',
        overnight: 'Luxury Canyon Villa Suite',
        meals: 'Breakfast included',
        image: IMG.alulaHegra,
        imageCaption: 'Carved Nabataean facades at Hegra',
        description:
          'Discover monumental carved Nabataean tombs at Hegra alongside a dedicated archaeologist-guide before wandering shaded date-palm oasis paths and artisan courtyards in AlUla Old Town.',
        schedule: {
          morning: 'Private guided discovery of Hegra and Jabal Ikmah inscriptions.',
          afternoon: 'Shaded oasis trail and artisan coffee break.',
          evening: 'Open-air courtyard dinner in Old Town.',
        },
      },
      {
        day: 'Day 5',
        title: 'Private Desert Evening',
        location: 'AlUla Desert',
        overnight: 'Luxury Canyon Villa Suite',
        meals: 'Breakfast & private desert dinner',
        image: IMG.desertDining,
        imageCaption: 'Candlelit private desert dining under northern skies',
        description:
          'Enjoy an unscheduled morning for spa rituals or quiet canyon hikes before venturing into pristine dunes at twilight for a private lantern-lit dinner and dark-sky stargazing session.',
        schedule: {
          morning: 'At leisure — optional spa ritual or private canyon trail.',
          evening: 'Private 4x4 transfer to dune setting for lantern dinner and astronomy.',
        },
        note: 'Desert evenings can cool quickly between December and February; bring a light layer.',
      },
      {
        day: 'Day 6',
        title: 'Fly to Jeddah',
        location: 'Jeddah & Al-Balad',
        overnight: 'Red Sea Waterfront Hotel, Jeddah',
        meals: 'Breakfast included',
        image: IMG.jeddahAlBalad,
        imageCaption: 'Historic coral-stone architecture and carved rawashin balconies',
        description:
          'Fly south to the Red Sea coast. As afternoon cools, explore historic Al-Balad’s coral-stone merchant houses, intricate carved wooden balconies and fragrant spice lanes with a local host.',
      },
      {
        day: 'Day 7',
        title: 'Red Sea Coast & Farewell',
        location: 'Jeddah Coastline',
        overnight: 'Red Sea Waterfront Hotel, Jeddah',
        meals: 'Breakfast included',
        image: IMG.yacht,
        imageCaption: 'Private coastal cruising on calm Red Sea waters',
        description:
          'Spend the day at your own pace with an optional private yacht excursion across calm offshore reefs, ending the journey with a celebratory coastal tasting supper.',
      },
      {
        day: 'Day 8',
        title: 'Departure',
        location: 'Jeddah Airport',
        meals: 'Breakfast included',
        description:
          'Private chauffeur transfer to King Abdulaziz International Airport with VIP lounge assistance ahead of your return flight home.',
      },
    ],
    featured: true,
  },
  {
    slug: 'red-sea-luxury-retreat',
    title: 'Red Sea Luxury Retreat',
    subtitle: 'Overwater calm, protected coral lagoons and unhurried private island hospitality.',
    destination: 'saudi-arabia',
    destinationLabel: 'Saudi Arabia',
    countries: ['saudi-arabia'],
    category: 'coastal',
    nights: 5,
    durationLabel: '5 nights · 6 days',
    dateType: 'flexible',
    hotelTier: 'Private Island Pool Villa',
    guidePriceGbp: 5400,
    priceBasis: 'Guide price per person, twin share',
    availabilityStatus: 'concept',
    statusNote: 'Tailor-made guide itinerary · Resort villa category confirmed on enquiry',
    heroImage: IMG.redSea,
    gallery: [IMG.redSea, IMG.yacht, IMG.desertDining],
    highlights: [
      'Private pool villa perched above thriving coral gardens',
      'Half-day private yacht charter across untouched lagoon islands',
      'Dedicated marine biologist snorkelling excursion',
      'Bespoke sunset dining arranged on a secluded sandbank',
    ],
    whySpecial:
      'One of the world’s last truly pristine coastal marine ecosystems, thoughtfully shaped around low-density architecture, renewable energy and extraordinary quiet.',
    whyArabiaBeyond:
      'Easily combined with two nights in AlUla or Jeddah, creating an effortless desert-and-reef holiday arranged under one dedicated specialist itinerary.',
    included: [
      'Return international flights and domestic connection to Red Sea International',
      'Private speedboat or seaplane resort transfers (villa-dependent)',
      '5 nights in a luxury island or overwater pool villa with breakfast',
      'One private half-day yacht charter with refreshments',
      'Guided reef snorkelling experience',
    ],
    excluded: [
      'Lunch, additional dining and spa treatments',
      'Entry visa fees and travel insurance',
      'Private scuba certification courses',
    ],
    bestMonths: 'October – May',
    cabinRecommendation: 'First or Business Class into Jeddah or Riyadh',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival by Sea or Air',
        location: 'The Red Sea',
        overnight: 'Island / Overwater Pool Villa',
        image: IMG.redSea,
        description:
          'Seamless arrival transfer across turquoise lagoons directly to your private pool villa.',
      },
      {
        day: 'Day 2',
        title: 'Coral Lagoon Discovery',
        location: 'Southern Lagoon',
        overnight: 'Island / Overwater Pool Villa',
        meals: 'Breakfast included',
        description:
          'Morning guided snorkel among healthy coral walls followed by a tranquil afternoon spa ritual.',
      },
      {
        day: 'Day 3',
        title: 'Private Yacht Charter',
        location: 'Red Sea Archipelago',
        overnight: 'Island / Overwater Pool Villa',
        meals: 'Breakfast & onboard refreshments',
        image: IMG.yacht,
        description:
          'Cruise secluded archipelago islands with coastal picnic stops and golden-hour return.',
      },
      {
        day: 'Day 4',
        title: 'Desert Meets Sea',
        location: 'Coastal Dunes',
        overnight: 'Island / Overwater Pool Villa',
        meals: 'Breakfast & sandbank supper',
        image: IMG.desertDining,
        description:
          'Optional coastal dune excursion or wellness pavilion morning, ending with private sandbank dining.',
      },
      {
        day: 'Day 5',
        title: 'Unhurried Sanctuary Day',
        location: 'The Red Sea',
        overnight: 'Island / Overwater Pool Villa',
        meals: 'Breakfast included',
        description:
          'Full day at leisure — paddleboarding, stargazing or private chef supper on your deck.',
      },
      {
        day: 'Day 6',
        title: 'Departure',
        location: 'Red Sea International Airport',
        meals: 'Breakfast included',
        description: 'Private transfer to Red Sea International for onward connections.',
      },
    ],
    featured: true,
  },
  {
    slug: 'alula-heritage-desert-escape',
    title: 'Private AlUla Heritage & Desert Escape',
    subtitle: 'Four intimate nights immersed in sandstone silence, ancient tombs and starlit dining.',
    destination: 'saudi-arabia',
    destinationLabel: 'Saudi Arabia',
    countries: ['saudi-arabia'],
    category: 'desert',
    nights: 4,
    durationLabel: '4 nights · 5 days',
    dateType: 'flexible',
    hotelTier: 'Desert Villa Suite',
    guidePriceGbp: 3950,
    priceBasis: 'Guide price per person, twin share',
    availabilityStatus: 'request',
    statusNote: 'Bespoke on request · Seasonal dates subject to confirmation',
    heroImage: IMG.desertDining,
    gallery: [IMG.alulaHegra, IMG.desertDining, IMG.artCulture],
    highlights: [
      'Four nights in an architectural desert villa suite',
      'Private sunrise access style touring across Hegra & AlUla Old Town',
      'Candlelit fine dining among glowing desert lanterns',
      'Guided dark-sky stargazing with local astronomer',
    ],
    whySpecial:
      'Pure, unhurried immersion in one of the Arabian Peninsula’s most evocative landscapes — ideal for couples, photographers and milestone celebrations.',
    whyArabiaBeyond:
      'We pace visits around quiet golden hours, match villas to your privacy preferences and curate culinary evenings tailored to your tastes.',
    included: [
      'Return flights from London via Riyadh or Jeddah',
      '4 nights luxury desert villa with daily breakfast',
      'Private 4x4 transfers and dedicated heritage guide',
      'One private lantern-lit desert dinner and astronomy evening',
    ],
    excluded: [
      'Visa fees, travel insurance and optional helicopter flights',
      'Additional meals, spa treatments and personal items',
    ],
    bestMonths: 'November – March',
    cabinRecommendation: 'Business Class recommended for overnight sector',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Enter the Valley',
        location: 'Ashar Valley',
        overnight: 'Desert Villa Suite',
        image: IMG.alulaNight,
        description:
          'Private arrival transfer through towering canyons to your desert sanctuary and twilight aperitif.',
      },
      {
        day: 'Day 2',
        title: 'Hegra & Ancient Trade Routes',
        location: 'Hegra & Dadan',
        overnight: 'Desert Villa Suite',
        image: IMG.alulaHegra,
        description:
          'Private guided tour of Hegra’s carved facades, Dadan ruins and Jabal Ikmah inscriptions.',
      },
      {
        day: 'Day 3',
        title: 'Oasis & Starlit Table',
        location: 'AlUla Oasis',
        overnight: 'Desert Villa Suite',
        image: IMG.desertDining,
        description:
          'Guided shaded palm-grove trail, serene spa afternoon, then candlelit dining beneath the stars.',
      },
      {
        day: 'Day 4',
        title: 'Art, Canyons & Old Town',
        location: 'AlUla Old Town',
        overnight: 'Desert Villa Suite',
        image: IMG.artCulture,
        description:
          'Explore contemporary installations, desert architecture viewpoints and Old Town courtyard dinner.',
      },
      {
        day: 'Day 5',
        title: 'Departure',
        location: 'AlUla Airport',
        description:
          'Private airport transfer for your flight home or onward connection to the Red Sea.',
      },
    ],
    featured: false,
  },
  {
    slug: 'saudi-premium-stopover',
    title: 'Premium Saudi Stopover',
    subtitle: 'Turn a long-haul connection into an unforgettable two-to-four-night heritage interlude.',
    destination: 'saudi-arabia',
    destinationLabel: 'Saudi Arabia',
    countries: ['saudi-arabia'],
    category: 'stopover',
    nights: 3,
    durationLabel: '2–4 nights tailored',
    dateType: 'flexible',
    hotelTier: 'Five-Star City Hotel',
    guidePriceGbp: 1490,
    priceBasis: 'Guide land & hotel price per person, twin share',
    availabilityStatus: 'request',
    statusNote: 'Stopover programme · Flights priced separately or bundled',
    heroImage: IMG.diriyah,
    gallery: [IMG.diriyah, IMG.riyadh, IMG.jeddahAlBalad],
    highlights: [
      'Choice of Riyadh & Diriyah or Jeddah Al-Balad & Red Sea coast',
      'Three nights in a five-star address with late check-out on request',
      'Private half-day heritage & culinary orientation tour',
      'Fast-track meet-and-greet airport assistance',
    ],
    whySpecial:
      'Breaks long-haul journeys to Asia, Africa or the Indian Ocean with a warm, restorative glimpse of modern Arabia in minimal travel time.',
    whyArabiaBeyond:
      'Our specialists coordinate stopover visa guidance, airline routing and luggage logistics so every hour ashore feels effortless.',
    included: [
      '3 nights in a curated five-star Riyadh or Jeddah hotel with breakfast',
      'Private return airport transfers with meet-and-greet',
      'Private half-day heritage & dining introduction tour',
    ],
    excluded: [
      'International airfare (bundled quote provided on enquiry)',
      'Visa fees, additional meals and optional excursions',
    ],
    bestMonths: 'Year-round (best October – April)',
    cabinRecommendation: 'Pairs seamlessly with Business or First Class long-haul fares',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Seamless Arrival',
        location: 'Riyadh or Jeddah',
        overnight: 'Five-Star City Hotel',
        image: IMG.riyadh,
        description:
          'Private chauffeur meets you airside; settle into your five-star hotel and enjoy an evening terrace dinner.',
      },
      {
        day: 'Day 2',
        title: 'Heritage & Modernity',
        location: 'Diriyah or Al-Balad',
        overnight: 'Five-Star City Hotel',
        image: IMG.diriyah,
        description:
          'Private guided morning across Diriyah (or Jeddah Al-Balad) with artisan coffee stop and evening city views.',
      },
      {
        day: 'Day 3',
        title: 'Tailored Exploration',
        location: 'Riyadh or Jeddah',
        overnight: 'Five-Star City Hotel',
        description:
          'Choose private shopping, desert sunset escape, spa retreat or museum morning.',
      },
      {
        day: 'Day 4',
        title: 'Onward Flight',
        description:
          'Leisurely breakfast and private transfer to the terminal for your onward journey.',
      },
    ],
    featured: false,
  },
  {
    slug: 'premium-umrah-journey',
    title: 'Premium Umrah Private Journey',
    subtitle: 'Carefully differentiated spiritual travel with serenity, dignity and personal care.',
    destination: 'saudi-arabia',
    destinationLabel: 'Saudi Arabia',
    countries: ['saudi-arabia'],
    category: 'spiritual',
    nights: 6,
    durationLabel: '5–8 nights tailored',
    dateType: 'flexible',
    hotelTier: 'Five-Star Proximity Stays',
    guidePriceGbp: 3450,
    priceBasis: 'Guide price per person, twin share',
    availabilityStatus: 'request',
    statusNote: 'Subject to seasonal dates, hotel proximity and visa rules',
    heroImage: IMG.jeddahAlBalad,
    gallery: [IMG.jeddahAlBalad, IMG.riyadh],
    highlights: [
      'Refined five-star stays carefully selected for proximity and quiet comfort',
      'Private luxury SUV or chauffeur transfers between Jeddah, Makkah and Madinah',
      'Thoughtfully guided Ziyarah visits with knowledgeable local hosts',
      'Optional restorative extension to Jeddah’s coast or AlUla',
    ],
    whySpecial:
      'Designed specifically for guests who value spiritual focus without logistical stress — calm pacing, dignified private transport and attentive personal support before and throughout pilgrimage.',
    whyArabiaBeyond:
      'Handled discretely by dedicated specialists experienced in family, multi-generational and executive spiritual itineraries, with full transparency on seasonal dates and inclusions.',
    included: [
      'Return international flights into Jeddah or Madinah',
      'Selected five-star accommodation with daily breakfast',
      'Private chauffeur ground transport including Haramain rail option',
      'Dedicated arrival meet-and-greet and pre-departure briefing',
    ],
    excluded: [
      'Umrah/tourist visa fees where applicable',
      'Peak Ramadan or school-holiday supplements (quoted transparently)',
      'Meals beyond breakfast and personal expenses',
    ],
    bestMonths: 'Year-round (quieter outside peak school & Ramadan periods)',
    cabinRecommendation: 'Direct Business Class flights available from London',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Jeddah or Madinah',
        overnight: 'Five-Star Hotel',
        image: IMG.jeddahAlBalad,
        description: 'Private welcome and serene transfer to your chosen hotel.',
      },
      {
        day: 'Days 2–3',
        title: 'Madinah Stay',
        location: 'Madinah',
        overnight: 'Five-Star Proximity Hotel',
        description:
          'Calm rhythm for prayer, reflection and optional private Ziyarah historical visits.',
      },
      {
        day: 'Day 4',
        title: 'Journey to Makkah',
        location: 'Makkah',
        overnight: 'Five-Star Proximity Hotel',
        description:
          'High-speed Haramain First Class rail or private chauffeur transfer to Makkah.',
      },
      {
        day: 'Days 5–6',
        title: 'Makkah & Umrah',
        location: 'Makkah',
        overnight: 'Five-Star Proximity Hotel',
        description: 'Guided support as needed, quiet comfort and flexible rest between devotions.',
      },
      {
        day: 'Day 7',
        title: 'Return or Extension',
        description:
          'Private transfer to Jeddah Airport, or extend calmly at a coastal Red Sea sanctuary.',
      },
    ],
    featured: false,
  },
  {
    slug: 'qatar-luxury-doha-escape',
    title: 'Luxury Doha Escape',
    subtitle: 'Four refined nights of iconic museums, waterfront suites and celebrated dining.',
    destination: 'qatar',
    destinationLabel: 'Qatar',
    countries: ['qatar'],
    category: 'city-break',
    nights: 4,
    durationLabel: '3–5 nights tailored',
    dateType: 'flexible',
    hotelTier: 'Five-Star Waterfront Suite',
    guidePriceGbp: 2650,
    priceBasis: 'Guide price per person, twin share',
    availabilityStatus: 'concept',
    statusNote: 'Tailor-made guide itinerary · Hotel tier & seasonal offers confirmed on enquiry',
    heroImage: IMG.dohaHero,
    gallery: [IMG.dohaHero, IMG.artCulture, IMG.culinary],
    highlights: [
      'Four nights in a sea-view suite at one of Doha’s signature waterfront addresses',
      'Private docent-led tour of Doha’s renowned museum architecture',
      'Sunset cruise aboard a traditional wooden dhow across Doha Bay',
      'Curated dinner reservation at an acclaimed contemporary dining room',
    ],
    whySpecial:
      'Effortless sophistication only one direct flight away: sunlit museum galleries by day, calm coastal pools by afternoon and extraordinary skyline dining by dusk.',
    whyArabiaBeyond:
      'We pair your preferred hotel style with insider cultural timing and seamless private transfers from the moment you step off the aircraft.',
    included: [
      'Return direct flights from London to Doha',
      '4 nights sea-view five-star hotel with daily breakfast',
      'Private return airport transfers',
      'Private museum & Souq Waqif architectural walk',
      'Private twilight dhow sail across Doha Bay',
    ],
    excluded: ['Additional lunches, dinners and personal beverages', 'Travel insurance and spa treatments'],
    bestMonths: 'November – April',
    cabinRecommendation: 'Direct Business Class night departure ideal for weekend breaks',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrive in Doha',
        location: 'Doha Waterfront',
        overnight: 'Sea-View Five-Star Hotel',
        image: IMG.dohaHero,
        description:
          'Private transfer to your waterfront suite; unhurried evening terrace dining overlooking West Bay.',
      },
      {
        day: 'Day 2',
        title: 'Architecture & Culture',
        location: 'Museum District & Souq Waqif',
        overnight: 'Sea-View Five-Star Hotel',
        image: IMG.artCulture,
        description:
          'Private gallery tour of Doha’s museum icons followed by afternoon tea and Souq Waqif lanterns at dusk.',
      },
      {
        day: 'Day 3',
        title: 'Bay & Culinary Discovery',
        location: 'Doha Bay',
        overnight: 'Sea-View Five-Star Hotel',
        image: IMG.culinary,
        description: 'Relaxed spa or beach morning, sunset dhow cruise and chef-selected tasting dinner.',
      },
      {
        day: 'Day 4',
        title: 'Optional Desert Half-Day',
        location: 'Khor Al Adaid',
        overnight: 'Sea-View Five-Star Hotel',
        image: IMG.qatarDesert,
        description:
          'Optional trip south to the Inland Sea or quiet coastal relaxation at your hotel.',
      },
      {
        day: 'Day 5',
        title: 'Departure',
        location: 'Hamad International Airport',
        description: 'Late check-out request and private transfer to Hamad International.',
      },
    ],
    featured: true,
  },
  {
    slug: 'qatar-city-desert-combination',
    title: 'Doha City & Desert Combination',
    subtitle: 'Architectural elegance paired with silent dunes meeting the turquoise Inland Sea.',
    destination: 'qatar',
    destinationLabel: 'Qatar',
    countries: ['qatar'],
    category: 'desert',
    nights: 5,
    durationLabel: '5 nights · 6 days',
    dateType: 'flexible',
    hotelTier: 'Five-Star City & Desert Retreat',
    guidePriceGbp: 3450,
    priceBasis: 'Guide price per person, twin share',
    availabilityStatus: 'concept',
    statusNote: 'Tailor-made guide itinerary · Availability confirmed on enquiry',
    heroImage: IMG.qatarDesert,
    gallery: [IMG.dohaHero, IMG.qatarDesert, IMG.desertDining],
    highlights: [
      'Three nights along Doha’s refined waterfront promenade',
      'Two tranquil nights in a private coastal-desert sanctuary',
      'Guided 4x4 journey across sweeping dunes to Khor Al Adaid',
      'Private lantern-lit supper beneath the southern desert sky',
    ],
    whySpecial:
      'Captures the serene duality of Qatar in less than a week — dazzling contemporary art alongside one of Arabia’s rare coastal desert landscapes.',
    whyArabiaBeyond:
      'Private driver-guides adjust pacing effortlessly for relaxation, photography or gentle adventure.',
    included: [
      'Return direct flights from London to Doha',
      '3 nights five-star Doha hotel + 2 nights private desert/coastal retreat',
      'All private transfers including 4x4 desert transfer',
      'One private sunset desert majlis dining experience',
    ],
    excluded: [
      'Lunches, additional dinners and optional water sports',
      'Travel insurance and personal expenses',
    ],
    bestMonths: 'November – March',
    cabinRecommendation: 'Direct Business Class flights available daily',
    itinerary: [
      {
        day: 'Days 1–3',
        title: 'Doha Waterfront & Culture',
        location: 'Doha',
        overnight: 'Five-Star Doha Hotel',
        image: IMG.dohaHero,
        description: 'Museums, contemporary dining, coastal relaxation and twilight dhow sail.',
      },
      {
        day: 'Day 4',
        title: 'Journey to the Inland Sea',
        location: 'Khor Al Adaid',
        overnight: 'Coastal Desert Sanctuary',
        image: IMG.qatarDesert,
        description:
          'Scenic private 4x4 drive across undulating dunes to your serene coastal desert sanctuary.',
      },
      {
        day: 'Day 5',
        title: 'Dunes & Private Supper',
        location: 'Southern Dunes',
        overnight: 'Coastal Desert Sanctuary',
        image: IMG.desertDining,
        description:
          'Calm shoreline morning, sunset ridge stop and private lantern-lit desert dinner.',
      },
      {
        day: 'Day 6',
        title: 'Departure',
        description: 'Private return transfer straight to the airport.',
      },
    ],
    featured: false,
  },
  {
    slug: 'qatar-premium-family-holiday',
    title: 'Premium Qatar Family Holiday',
    subtitle: 'Sunlit beaches, interactive culture and generous suites built for effortless family time.',
    destination: 'qatar',
    destinationLabel: 'Qatar',
    countries: ['qatar'],
    category: 'family',
    nights: 6,
    durationLabel: '5–7 nights tailored',
    dateType: 'flexible',
    hotelTier: 'Five-Star Family Beach Resort',
    guidePriceGbp: 2490,
    priceBasis: 'Guide price per adult, family quotes tailored',
    availabilityStatus: 'request',
    statusNote: 'School-holiday suites & connecting rooms confirmed early',
    heroImage: IMG.dohaHero,
    gallery: [IMG.dohaHero, IMG.qatarDesert, IMG.bahrainSpa],
    highlights: [
      'Connecting luxury suites or private family villa with calm lagoon beach',
      'Private child-friendly museum discovery & traditional dhow sail',
      'Gentle family desert afternoon with sunset camp supper',
      'Flexible late arrivals and private airport assistance for easy transfers',
    ],
    whySpecial:
      'Safe, immaculate, warmly welcoming and rich in hands-on stories — Doha is one of the easiest long-haul winter-sun escapes for families travelling from the UK.',
    whyArabiaBeyond:
      'We verify exact bed configurations, connecting room guarantees and kid-friendly dining times directly before confirmation.',
    included: [
      'Return direct flights from London to Doha',
      '6 nights family-suited five-star beachfront resort with breakfast',
      'Private family SUV airport and excursion transfers',
      'One private gentle Inland Sea family afternoon experience',
    ],
    excluded: [
      'Additional meals, kids’ club specialty workshops and insurance',
      'Peak UK school-holiday airfare variations (quoted transparently)',
    ],
    bestMonths: 'October – April (ideal for half-term & Easter)',
    cabinRecommendation: 'Direct daytime flight outward reduces jet lag for younger guests',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Easy Arrival',
        overnight: 'Family Beachfront Suite',
        image: IMG.dohaHero,
        description: 'Direct meet-and-greet transfer to your beachfront family suite.',
      },
      {
        day: 'Days 2–3',
        title: 'Pool, Beach & Culture',
        overnight: 'Family Beachfront Suite',
        description:
          'Calm lagoon swimming mornings paired with engaging afternoon visits to Katara and Souq Waqif.',
      },
      {
        day: 'Day 4',
        title: 'Inland Sea Adventure',
        image: IMG.qatarDesert,
        overnight: 'Family Beachfront Suite',
        description: 'Gentle 4x4 drive across soft dunes ending in a family sunset camp picnic.',
      },
      {
        day: 'Days 5–6',
        title: 'Relax & Explore',
        overnight: 'Family Beachfront Suite',
        description: 'Choice of kayaking, private yacht morning, museums or quiet beach days.',
      },
      {
        day: 'Day 7',
        title: 'Departure',
        description: 'Smooth private transfer to the terminal.',
      },
    ],
    featured: false,
  },
  {
    slug: 'qatar-luxury-stopover',
    title: 'Luxury Doha Stopover',
    subtitle: 'Elevate a 2-to-3-night pause with five-star calm and private insider moments.',
    destination: 'qatar',
    destinationLabel: 'Qatar',
    countries: ['qatar'],
    category: 'stopover',
    nights: 2,
    durationLabel: '2–3 nights tailored',
    dateType: 'flexible',
    hotelTier: 'Five-Star Waterfront Hotel',
    guidePriceGbp: 980,
    priceBasis: 'Guide land & hotel price per person, twin share',
    availabilityStatus: 'request',
    statusNote: 'Stopover programme · Flights priced as part of onward journey',
    heroImage: IMG.artCulture,
    gallery: [IMG.dohaHero, IMG.artCulture],
    highlights: [
      'Two nights at a curated five-star Doha waterfront property',
      'Private chauffeur arrival and departure transfers',
      'Half-day private highlights tour covering museums & Souq Waqif',
      'Optional evening desert sunset excursion',
    ],
    whySpecial:
      'Turns a routine connection into a genuinely restorative cultural chapter on routes to the Maldives, Asia, East Africa or Australia.',
    whyArabiaBeyond:
      'Synchronised precisely with your connecting flight times and luggage preferences.',
    included: [
      '2 nights luxury Doha hotel with breakfast',
      'Private return airport transfers',
      'Half-day private cultural city guide',
    ],
    excluded: [
      'International connecting flights (quoted together on request)',
      'Meals outside breakfast and optional desert excursion',
    ],
    bestMonths: 'Year-round',
    cabinRecommendation: 'Ideal alongside Business or First Class multi-sector tickets',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Touch Down & Unwind',
        overnight: 'Five-Star Doha Hotel',
        image: IMG.dohaHero,
        description: 'Private transfer to your hotel, spa pause and waterfront dinner.',
      },
      {
        day: 'Day 2',
        title: 'Curated Doha',
        overnight: 'Five-Star Doha Hotel',
        image: IMG.artCulture,
        description:
          'Private morning galleries tour, unhurried afternoon pool time and Souq Waqif evening.',
      },
      {
        day: 'Day 3',
        title: 'Onward Journey',
        description: 'Private airport transfer timed to your onward departure.',
      },
    ],
    featured: false,
  },
  {
    slug: 'bahrain-spa-culture-break',
    title: 'Five-Star Spa & Culture Break',
    subtitle: 'Four restorative nights of island wellness, pearling heritage and acclaimed dining.',
    destination: 'bahrain',
    destinationLabel: 'Bahrain',
    countries: ['bahrain'],
    category: 'wellness',
    nights: 4,
    durationLabel: '3–5 nights tailored',
    dateType: 'flexible',
    hotelTier: 'Five-Star Island Spa Resort',
    guidePriceGbp: 2290,
    priceBasis: 'Guide price per person, twin share',
    availabilityStatus: 'concept',
    statusNote: 'Tailor-made guide itinerary · Availability and spa inclusions confirmed on enquiry',
    heroImage: IMG.bahrainSpa,
    gallery: [IMG.bahrainSpa, IMG.bahrainHero, IMG.culinary],
    highlights: [
      'Four nights in a sea-facing five-star spa resort suite',
      'Signature thermal circuit & restorative hammam ritual',
      'Private heritage tour of the Pearling Path and Bahrain Fort',
      'Evening culinary exploration across Manama’s refined dining scene',
    ],
    whySpecial:
      'Quietly refined, warmly personal and blissfully unhurried — Bahrain’s boutique scale delivers deep restoration without long internal transfers.',
    whyArabiaBeyond:
      'Ideal for couples or solo travellers wanting spa tranquillity paired with genuine Gulf history and contemporary gastronomy.',
    included: [
      'Return flights from London to Bahrain',
      '4 nights five-star island spa resort with daily breakfast',
      'Private return airport transfers',
      'One curated spa ritual per guest',
      'Private half-day Pearling Path & cultural tour',
    ],
    excluded: [
      'Additional spa treatments, lunches and dinners',
      'Travel insurance and personal expenses',
    ],
    bestMonths: 'November – April',
    cabinRecommendation: 'Direct overnight Business Class flights from London',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Island Arrival',
        overnight: 'Five-Star Spa Resort',
        image: IMG.bahrainSpa,
        description:
          'Private transfer to your beachfront spa sanctuary; calming evening overlooking the Gulf.',
      },
      {
        day: 'Day 2',
        title: 'Wellness Immersion',
        overnight: 'Five-Star Spa Resort',
        description:
          'Signature morning hammam and thermal suite, quiet infinity-pool afternoon and coastal dining.',
      },
      {
        day: 'Day 3',
        title: 'Heritage & Gastronomy',
        overnight: 'Five-Star Spa Resort',
        image: IMG.culinary,
        description:
          'Private visit to Muharraq’s historic Pearling Path, Bahrain Fort and curated evening tasting menu.',
      },
      {
        day: 'Day 4',
        title: 'Unhurried Shore',
        overnight: 'Five-Star Spa Resort',
        description: 'Optional private boat sail, beach reading or second restorative treatment.',
      },
      {
        day: 'Day 5',
        title: 'Departure',
        description: 'Leisurely breakfast and private transfer to Bahrain International.',
      },
    ],
    featured: true,
  },
  {
    slug: 'bahrain-motorsport-weekend',
    title: 'Bahrain Motorsport Weekend',
    subtitle: 'Twilight grand prix atmosphere paired with boutique five-star island hospitality.',
    destination: 'bahrain',
    destinationLabel: 'Bahrain',
    countries: ['bahrain'],
    category: 'events',
    nights: 4,
    durationLabel: '4 nights · Event dates',
    dateType: 'fixed',
    hotelTier: 'Five-Star Harbour or Coastal Resort',
    guidePriceGbp: 4250,
    priceBasis: 'Guide price per person — ticket tier quoted separately once confirmed',
    availabilityStatus: 'event-pending',
    statusNote: 'Event access subject to official availability & written confirmation',
    heroImage: IMG.motorsport,
    gallery: [IMG.motorsport, IMG.bahrainHero, IMG.bahrainSpa],
    highlights: [
      'Four nights in a five-star Manama or coastal sanctuary',
      'Dedicated private chauffeur transfers across race weekend',
      'Hospitality lounge or grandstand options quoted only when officially secured',
      'Curated off-track dining reservations during race week',
    ],
    whySpecial:
      'One of the calendar’s most atmospheric twilight race weekends, made effortless with calm five-star sanctuaries just outside the circuit bustle.',
    whyArabiaBeyond:
      'We only offer confirmed, authorised event access — never unverified allocations — and manage every transfer and dining detail transparently.',
    included: [
      'Return flights from London to Bahrain (event dates)',
      '4 nights five-star luxury hotel with breakfast',
      'Private chauffeur transfers including airport & circuit access',
      'Pre-departure weekend briefing and concierge contact',
    ],
    excluded: [
      'Official race tickets / paddock hospitality (quoted separately once access is confirmed)',
      'Additional meals, drinks and personal insurance',
    ],
    bestMonths: 'Spring race calendar (dates updated annually)',
    cabinRecommendation: 'Book early for direct Business Class availability',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrive in Bahrain',
        overnight: 'Five-Star Manama Hotel',
        image: IMG.bahrainHero,
        description:
          'Private welcome transfer and relaxed welcome dinner overlooking Manama Bay.',
      },
      {
        day: 'Day 2',
        title: 'Practice & Waterfront',
        overnight: 'Five-Star Manama Hotel',
        description:
          'Morning spa or heritage stroll, optional twilight circuit session and late evening dining.',
      },
      {
        day: 'Day 3',
        title: 'Qualifying Evening',
        overnight: 'Five-Star Manama Hotel',
        image: IMG.motorsport,
        description: 'Dedicated private transfers for qualifying under the floodlights.',
      },
      {
        day: 'Day 4',
        title: 'Race Night',
        overnight: 'Five-Star Manama Hotel',
        description:
          'Signature twilight race experience with seamless private return to your hotel.',
      },
      {
        day: 'Day 5',
        title: 'Departure',
        description: 'Unhurried recovery morning and private airport transfer.',
      },
    ],
    featured: false,
  },
  {
    slug: 'bahrain-boutique-weekend-escape',
    title: 'Boutique Island Weekend Escape',
    subtitle: 'A crisp three-night luxury pause designed for winter warmth and effortless dining.',
    destination: 'bahrain',
    destinationLabel: 'Bahrain',
    countries: ['bahrain'],
    category: 'city-break',
    nights: 3,
    durationLabel: '3 nights · 4 days',
    dateType: 'flexible',
    hotelTier: 'Five-Star Boutique Waterfront',
    guidePriceGbp: 1850,
    priceBasis: 'Guide price per person, twin share',
    availabilityStatus: 'concept',
    statusNote: 'Tailor-made guide itinerary · Ideal long-weekend format',
    heroImage: IMG.bahrainHero,
    gallery: [IMG.bahrainHero, IMG.bahrainSpa],
    highlights: [
      'Direct overnight flight arriving refreshed for morning coffee',
      'Three nights in a refined waterfront or private-beach suite',
      'Private sunset boat ride and curated dining shortlist',
    ],
    whySpecial:
      'Minimum travel friction, maximum warmth and polish — ideal for milestone birthdays, couples’ resets or effortless winter sun.',
    whyArabiaBeyond:
      'Every restaurant, spa slot and transfer is confirmed ahead of arrival so three days feel remarkably restorative.',
    included: [
      'Return flights from London to Bahrain',
      '3 nights five-star boutique hotel with daily breakfast',
      'Private return airport transfers',
    ],
    excluded: ['Meals beyond breakfast, optional excursions and insurance'],
    bestMonths: 'November – April',
    cabinRecommendation: 'Direct overnight flights maximise your weekend time',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Touch Down & Unwind',
        overnight: 'Boutique Waterfront Suite',
        image: IMG.bahrainHero,
        description: 'Early check-in request, poolside afternoon and sunset dinner terrace.',
      },
      {
        day: 'Day 2',
        title: 'Island Culture & Sea',
        overnight: 'Boutique Waterfront Suite',
        description: 'Private heritage morning, leisure spa hours and twilight boat cruise.',
      },
      {
        day: 'Day 3',
        title: 'Leisure & Fine Dining',
        overnight: 'Boutique Waterfront Suite',
        image: IMG.bahrainSpa,
        description: 'Slow beach morning, optional gallery stop and celebratory evening table.',
      },
      {
        day: 'Day 4',
        title: 'Departure',
        description: 'Private transfer to the airport.',
      },
    ],
    featured: false,
  },
  {
    slug: 'bahrain-diving-culinary-experience',
    title: 'Diving & Culinary Heritage Escape',
    subtitle: 'Natural Gulf reefs, pearl-bed heritage and intimate coastal gastronomy.',
    destination: 'bahrain',
    destinationLabel: 'Bahrain',
    countries: ['bahrain'],
    category: 'coastal',
    nights: 4,
    durationLabel: '4 nights · 5 days',
    dateType: 'flexible',
    hotelTier: 'Five-Star Coastal Resort',
    guidePriceGbp: 2590,
    priceBasis: 'Guide price per person, twin share',
    availabilityStatus: 'request',
    statusNote: 'Bespoke on request · Dive certifications confirmed prior to booking',
    heroImage: IMG.culinary,
    gallery: [IMG.culinary, IMG.yacht, IMG.bahrainSpa],
    highlights: [
      'Guided pearl-diving or reef excursion in calm Gulf waters',
      'Chef-led culinary heritage tasting and traditional market morning',
      'Four nights in a sea-facing five-star island resort',
    ],
    whySpecial:
      'Celebrates the authentic soul of Bahrain — uniting maritime pearl traditions with one of the Gulf’s most vibrant contemporary culinary scenes.',
    whyArabiaBeyond:
      'Tailored for certified divers, confident snorkellers or pure food lovers seeking story-rich travel.',
    included: [
      'Return flights from London to Bahrain',
      '4 nights five-star resort with daily breakfast',
      'Private return airport transfers',
      'One guided diving or snorkelling boat charter',
      'One curated culinary heritage tasting evening',
    ],
    excluded: [
      'Equipment rentals beyond standard charter inclusions & additional meals',
      'Travel and dive insurance',
    ],
    bestMonths: 'April – May & October – November',
    cabinRecommendation: 'Direct flights with generous sports luggage allowances available',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Welcome to the Archipelago',
        overnight: 'Five-Star Coastal Resort',
        image: IMG.bahrainSpa,
        description: 'Settle into your coastal resort and enjoy an introductory harbour dinner.',
      },
      {
        day: 'Day 2',
        title: 'Reefs & Pearl Heritage',
        overnight: 'Five-Star Coastal Resort',
        image: IMG.yacht,
        description:
          'Morning boat excursion across calm marine sites followed by afternoon beach relaxation.',
      },
      {
        day: 'Day 3',
        title: 'Markets & Modern Kitchens',
        overnight: 'Five-Star Coastal Resort',
        image: IMG.culinary,
        description: 'Morning souq walk with local culinary host and refined evening tasting menu.',
      },
      {
        day: 'Day 4',
        title: 'At Leisure',
        overnight: 'Five-Star Coastal Resort',
        description: 'Spa restoration or optional second boat dive.',
      },
      {
        day: 'Day 5',
        title: 'Departure',
        description: 'Private transfer to Bahrain International.',
      },
    ],
    featured: false,
  },
  {
    slug: 'saudi-qatar-twin-centre',
    title: 'AlUla & Doha Twin-Centre',
    subtitle: 'Monumental sandstone canyons paired seamlessly with museum-grade coastal elegance.',
    destination: 'twin-centre',
    destinationLabel: 'Saudi Arabia & Qatar',
    countries: ['saudi-arabia', 'qatar'],
    category: 'twin-centre',
    nights: 8,
    durationLabel: '8 nights · 2 countries',
    dateType: 'flexible',
    hotelTier: 'Five-Star Desert & Waterfront',
    guidePriceGbp: 5650,
    priceBasis: 'Guide price per person, twin share',
    availabilityStatus: 'concept',
    statusNote: 'Sample twin-centre concept · Direct regional routing verified on enquiry',
    logisticsNote:
      'Seamless pairing: direct UK entry into Saudi Arabia or Doha, short regional flight connecting AlUla/Riyadh and Doha with minimal transit friction.',
    heroImage: IMG.dohaHero,
    gallery: [IMG.alulaHegra, IMG.desertDining, IMG.dohaHero, IMG.artCulture],
    highlights: [
      'Four serene nights in AlUla exploring Hegra, oases and starlit canyons',
      'Four sophisticated nights along Doha’s museum-lined waterfront',
      'One private lantern-lit desert dinner plus sunset dhow cruise',
      'Open-jaw international flights so you never backtrack',
    ],
    whySpecial:
      'Brings together two remarkably complementary Arabian worlds — ancient sculpted desert stillness and dazzling contemporary Gulf culture — in one unhurried week.',
    whyArabiaBeyond:
      'Open-jaw flight sequencing, regional connections, visa guidance and private transfers handled under a single itinerary and concierge line.',
    included: [
      'Open-jaw return flights (London → AlUla/Riyadh; Doha → London)',
      'Direct regional flight connecting Saudi Arabia and Qatar',
      '8 nights in curated five-star properties with daily breakfast',
      'All private airport and touring transfers',
      'Signature AlUla heritage tour & Doha museum tour',
    ],
    excluded: ['Entry visa fees where applicable', 'Additional meals, drinks and travel insurance'],
    bestMonths: 'November – March',
    cabinRecommendation: 'Open-jaw Business Class maximises rest on both ends',
    itinerary: [
      {
        day: 'Days 1–4',
        title: 'AlUla Desert & Heritage',
        location: 'AlUla',
        overnight: 'Desert Villa Suite',
        image: IMG.alulaHegra,
        description:
          'Private Hegra exploration, oasis walks, architectural desert villa stay and starlit dinner.',
      },
      {
        day: 'Day 5',
        title: 'Seamless Hop to Doha',
        location: 'Doha',
        overnight: 'Waterfront Five-Star Hotel',
        image: IMG.dohaHero,
        description: 'Smooth regional connection to Qatar; sunset welcome along the Corniche.',
      },
      {
        day: 'Days 6–8',
        title: 'Doha Culture & Coast',
        location: 'Doha',
        overnight: 'Waterfront Five-Star Hotel',
        image: IMG.artCulture,
        description: 'Private museum touring, relaxed beach afternoons, dhow sail and fine dining.',
      },
      {
        day: 'Day 9',
        title: 'Direct Return',
        description: 'Private transfer to Hamad International for your direct flight to London.',
      },
    ],
    featured: true,
  },
  {
    slug: 'qatar-bahrain-twin-centre',
    title: 'Doha & Bahrain Twin-Centre',
    subtitle: 'Cosmopolitan culture and boutique island calm connected by a 50-minute hop.',
    destination: 'twin-centre',
    destinationLabel: 'Qatar & Bahrain',
    countries: ['qatar', 'bahrain'],
    category: 'twin-centre',
    nights: 7,
    durationLabel: '7 nights · 2 countries',
    dateType: 'flexible',
    hotelTier: 'Five-Star City & Island Spa',
    guidePriceGbp: 3890,
    priceBasis: 'Guide price per person, twin share',
    availabilityStatus: 'concept',
    statusNote: 'Sample twin-centre concept · Seamless 50-minute regional flight',
    logisticsNote:
      'Exceptionally effortless twin-centre: a single ~50-minute flight bridges Doha’s museums and Bahrain’s serene island spas with direct open-jaw UK return flights.',
    heroImage: IMG.bahrainHero,
    gallery: [IMG.dohaHero, IMG.bahrainHero, IMG.bahrainSpa, IMG.artCulture],
    highlights: [
      'Four nights in Doha for museums, waterfront suites and coastal dining',
      'Three nights in Bahrain for serene island spas and pearling heritage',
      'Effortless 50-minute regional flight connecting both capitals',
      'Single dedicated specialist managing every detail across both borders',
    ],
    whySpecial:
      'Pairs the grand architectural poise of Doha with the intimate, restorative warmth of Bahrain — zero long transfers, pure luxury contrast.',
    whyArabiaBeyond:
      'Our team aligns flight timings, hotel upgrades and private chauffeurs so transitioning between countries feels as smooth as changing suites.',
    included: [
      'Open-jaw international flights (London → Doha; Bahrain → London)',
      'Short regional flight from Doha to Bahrain',
      '7 nights across curated five-star hotels with daily breakfast',
      'All private airport transfers',
      'Private cultural orientation tour in each capital',
    ],
    excluded: ['Additional meals, spa treatments, entry visas & travel insurance'],
    bestMonths: 'November – April',
    cabinRecommendation: 'Ideal in Business Class for effortless two-capital pacing',
    itinerary: [
      {
        day: 'Days 1–4',
        title: 'Doha City & Desert',
        location: 'Doha',
        overnight: 'Five-Star Doha Hotel',
        image: IMG.dohaHero,
        description: 'Museum icons, fine dining, sunset dhow sail and optional Inland Sea afternoon.',
      },
      {
        day: 'Day 5',
        title: '50-Minute Hop to Bahrain',
        location: 'Manama',
        overnight: 'Island Spa Resort',
        image: IMG.bahrainHero,
        description:
          'Short regional flight to Manama and private transfer to your island spa resort.',
      },
      {
        day: 'Days 6–7',
        title: 'Bahrain Spa & Heritage',
        location: 'Bahrain',
        overnight: 'Island Spa Resort',
        image: IMG.bahrainSpa,
        description: 'Thermal wellness sanctuary, private Pearling Path walk and coastal dining.',
      },
      {
        day: 'Day 8',
        title: 'Direct Return',
        description: 'Private transfer to Bahrain International for your flight home.',
      },
    ],
    featured: false,
  },
];

// ─── Curated Experiences ───────────────────────────────────────
export const EXPERIENCES: CuratedExperience[] = [
  {
    id: 'private-heritage-alula',
    title: 'Private Guided Heritage Visits',
    category: 'heritage',
    categoryLabel: 'Heritage & History',
    destination: 'saudi-arabia',
    destinationLabel: 'Saudi Arabia',
    location: 'AlUla, Diriyah & Al-Balad',
    duration: 'Half to full day',
    description:
      'Walk beside local historians through Nabataean tombs, sunlit mud-brick citadels and carved coral-stone lanes.',
    detail:
      'Carefully paced around soft morning or golden-hour light to preserve quiet atmosphere and genuine storytelling.',
    image: IMG.alulaHegra,
    featured: true,
  },
  {
    id: 'desert-dining-lanterns',
    title: 'Private Desert Dining',
    category: 'desert-dining',
    categoryLabel: 'Desert Dining',
    destination: 'all',
    destinationLabel: 'Saudi Arabia & Qatar',
    location: 'AlUla Canyons & Khor Al Adaid',
    duration: 'Evening experience',
    description:
      'Candlelit linen tables laid atop sweeping dunes, brass lanterns lining the sand and menus inspired by Arabian seasons.',
    detail:
      'Paired with traditional coffee ceremonies and quiet dark-sky astronomy sessions under pristine stars.',
    image: IMG.desertDining,
    featured: true,
  },
  {
    id: 'red-sea-yacht',
    title: 'Private Yacht Experiences',
    category: 'yacht',
    categoryLabel: 'Yacht & Coast',
    destination: 'all',
    destinationLabel: 'Saudi Arabia & Bahrain',
    location: 'The Red Sea & Arabian Gulf',
    duration: 'Half-day to full-day',
    description:
      'Slip across crystalline lagoons and untouched reef archipelagos aboard a sleek private motor yacht with dedicated crew.',
    detail:
      'Swim over flourishing coral gardens, anchor beside quiet sandbanks and toast the horizon as twilight softens the sea.',
    image: IMG.yacht,
    featured: true,
  },
  {
    id: 'doha-art-architecture',
    title: 'Art & Cultural Encounters',
    category: 'art-culture',
    categoryLabel: 'Art & Culture',
    destination: 'qatar',
    destinationLabel: 'Qatar',
    location: 'Doha Museum Quarter & Katara',
    duration: 'Half day',
    description:
      'Explore soaring limestone vaults, geometric sunlit galleries and intimate studio visits led by local art specialists.',
    detail:
      'Available as private architectural walks across Doha, Diriyah and Manama’s contemporary galleries.',
    image: IMG.artCulture,
    featured: true,
  },
  {
    id: 'bahrain-wellness-sanctuary',
    title: 'Wellness & Spa Retreats',
    category: 'wellness',
    categoryLabel: 'Wellness',
    destination: 'bahrain',
    destinationLabel: 'Bahrain',
    location: 'Bahrain Bay & Red Sea',
    duration: 'Full-day rituals & stays',
    description:
      'Restorative thermal circuits, traditional hammam rituals and sunlit infinity pools facing tranquil emerald waters.',
    detail:
      'Designed to unhurry the senses — from quiet private island sanctuaries to desert sound-bath evenings.',
    image: IMG.bahrainSpa,
    featured: true,
  },
  {
    id: 'bahrain-motorsport-hospitality',
    title: 'Sports & Event Hospitality',
    category: 'sports-events',
    categoryLabel: 'Events & Hospitality',
    destination: 'bahrain',
    destinationLabel: 'Bahrain',
    location: 'Sakhir & Gulf Event Calendar',
    duration: 'Weekend packages',
    description:
      'Atmospheric twilight motorsport weekends and major regional cultural seasons curated with private transfers.',
    detail:
      'Event ticket tiers and VIP hospitality are offered strictly subject to confirmed, authorised access.',
    image: IMG.motorsport,
    featured: true,
  },
  {
    id: 'arabian-culinary-salon',
    title: 'Authentic Food Experiences',
    category: 'culinary',
    categoryLabel: 'Culinary',
    destination: 'all',
    destinationLabel: 'Saudi Arabia, Qatar & Bahrain',
    location: 'Riyadh, Jeddah, Doha & Manama',
    duration: 'Afternoon or evening',
    description:
      'From private Najdi courtyards and saffron tasting menus to historic spice souqs and artisan coffee rituals.',
    detail:
      'Intimate introductions to the chefs, bakers and hosts shaping Arabia’s evolving culinary identity.',
    image: IMG.culinary,
    featured: false,
  },
  {
    id: 'family-discovery-gulf',
    title: 'Private Family Discoveries',
    category: 'family',
    categoryLabel: 'Family Luxury',
    destination: 'qatar',
    destinationLabel: 'Qatar',
    location: 'Doha, Inland Sea & Bahrain',
    duration: 'Tailored days',
    description:
      'Hands-on museum storytelling, calm lagoon mornings, gentle desert picnics and boat trips shaped around younger guests.',
    detail:
      'Effortless pacing for multi-generational travellers with spacious connecting suites and private SUVs.',
    image: IMG.qatarDesert,
    featured: false,
  },
];

// ─── First & Business Class Journeys ───────────────────────────
export const AVIATION_HIGHLIGHTS = [
  {
    title: 'Private Suites & Direct Long-Haul',
    description:
      'Access First and Business Class cabins on direct flights from London Heathrow, Gatwick and Manchester into Riyadh, Jeddah, Doha and Bahrain.',
  },
  {
    title: 'Airside Meet & Greet',
    description:
      'Fast-track arrival hosting, dedicated private chauffeurs and lounge continuity so transitions feel genuinely seamless.',
  },
  {
    title: 'Effortless Open-Jaw Twin-Centres',
    description:
      'Fly into Saudi Arabia and return home from Doha or Bahrain without backtracking — built into one unified ticket and itinerary.',
  },
];

// ─── Named Luxury Holiday Team ─────────────────────────────────
export const SPECIALIST_TEAM: SpecialistLead[] = [
  {
    id: 'desk-saudi',
    name: 'Saudi Arabia & Red Sea Desk',
    role: 'Dedicated Luxury Holiday Specialists',
    regionFocus: 'Riyadh, Diriyah, AlUla, Jeddah, Red Sea & Twin-Centres',
    languages: 'English · Arabic',
    email: 'luxury@arabiabeyond.com',
    phone: '+966 11 510 0000',
    bio: 'Designs multi-centre journeys across AlUla, Diriyah, Jeddah and the Red Sea tailored to your preferred pace, hotels and experiences.',
  },
  {
    id: 'desk-qatar',
    name: 'Qatar & Stopovers Desk',
    role: 'City Breaks, Family & Stopover Specialists',
    regionFocus: 'Doha, Museums, Inland Sea & Luxury Stopovers',
    languages: 'English · Arabic',
    email: 'bookings@arabiabeyond.com',
    phone: '+966 11 510 0000',
    bio: 'Crafts museum-led city breaks, Inland Sea desert combinations and seamless winter-sun family holidays across Qatar.',
  },
  {
    id: 'desk-bahrain',
    name: 'Bahrain & Events Desk',
    role: 'Island Luxury, Wellness & Hospitality Specialists',
    regionFocus: 'Manama, Spas, Diving, Motorsport & Private Umrah',
    languages: 'English · Arabic',
    email: 'luxury@arabiabeyond.com',
    phone: '+966 11 510 0000',
    bio: 'Oversees boutique Bahrain spa escapes, culinary and diving breaks, confirmed event hospitality and serene private Umrah travel.',
  },
];

// ─── Before, During & After Care Promise ───────────────────────
export const CARE_PILLARS = [
  {
    phase: 'Before You Travel',
    title: 'Personal Design & Clarity',
    description:
      'One dedicated Arabia Beyond specialist listens first, builds a tailored proposal with transparent pricing and exact inclusions, and prepares your visas, transfers and dining reservations.',
  },
  {
    phase: 'During Your Journey',
    title: '24/7 On-Ground Concierge',
    description:
      'Direct WhatsApp and telephone support from our London & Riyadh desks throughout your stay — adjusting dinner times, transfers or spontaneous requests quietly behind the scenes.',
  },
  {
    phase: 'After You Return',
    title: 'Ongoing Relationship & Care',
    description:
      'We follow up personally after every journey to gather feedback, confirm satisfaction and note preferences for your next Arabian or international escape.',
  },
];

// ─── Illustrative Campaign Showcase Templates ──────────────────
export const CAMPAIGNS: CampaignShowcase[] = [
  {
    slug: 'winter-across-saudi',
    code: 'KSA_WINTER_2026',
    destination: 'saudi-arabia',
    destinationName: 'Saudi Arabia',
    seasonTag: 'Illustrative Seasonal Feature · Nov – Mar',
    title: 'Winter Discovery Across Saudi Arabia',
    subtitle:
      'Longer stays spanning Diriyah, AlUla, Jeddah and the Red Sea — curated for affluent UK travellers.',
    heroImage: IMG.alulaHegra,
    objective:
      'Increase multi-night length of stay, regional dispersion beyond a single gateway and higher-value luxury itinerary spend.',
    targetAudience:
      'Affluent UK couples, culture-led travellers and milestone celebratory groups.',
    storyLead:
      'Swap grey winter skies for sunlit sandstone valleys, coral-stone heritage lanes and calm turquoise reefs — all structured as complete, personally planned luxury holidays.',
    highlights: [
      { label: 'Target Stay Length', value: '7–10 nights' },
      { label: 'Primary Gateways', value: 'RUH · ULH · JED' },
      { label: 'Travel Window', value: 'Nov – Mar' },
      { label: 'Attribution Tracked', value: 'Visits → Arrivals' },
    ],
    featuredHolidaySlugs: [
      'saudi-grand-discovery',
      'red-sea-luxury-retreat',
      'alula-heritage-desert-escape',
    ],
    featuredExperienceIds: ['private-heritage-alula', 'desert-dining-lanterns', 'red-sea-yacht'],
    kpiFocus: [
      'Campaign visits',
      'Qualified enquiries',
      'Confirmed bookings',
      'Actual arrivals',
      'Room nights',
      'Total booking value',
    ],
  },
  {
    slug: 'doha-refined-stopovers',
    code: 'QAT_STOPOVER_2026',
    destination: 'qatar',
    destinationName: 'Qatar',
    seasonTag: 'Illustrative Seasonal Feature · Year-Round',
    title: 'Doha: The Art of the Refined Stopover',
    subtitle:
      'Converting transit journeys into high-value 2-to-5-night cultural, desert and family stays.',
    heroImage: IMG.dohaHero,
    objective:
      'Convert long-haul connecting UK passengers into measurable hotel room nights and experiential spend in Doha.',
    targetAudience:
      'Business & First Class long-haul travellers, couples and winter-sun families.',
    storyLead:
      'With world-class museums, calm seafront suites and the dramatic Inland Sea less than an hour from Doha, a pause in Qatar becomes a highlight in its own right.',
    highlights: [
      { label: 'Target Stay Length', value: '2–5 nights' },
      { label: 'Primary Gateway', value: 'DOH' },
      { label: 'Travel Window', value: 'Year-round' },
      { label: 'Attribution Tracked', value: 'Visits → Arrivals' },
    ],
    featuredHolidaySlugs: [
      'qatar-luxury-doha-escape',
      'qatar-city-desert-combination',
      'qatar-luxury-stopover',
    ],
    featuredExperienceIds: [
      'doha-art-architecture',
      'desert-dining-lanterns',
      'family-discovery-gulf',
    ],
    kpiFocus: [
      'Campaign visits',
      'Stopover conversion enquiries',
      'Confirmed room nights',
      'Average booking value',
    ],
  },
  {
    slug: 'bahrain-boutique-escapes',
    code: 'BHR_BOUTIQUE_2026',
    destination: 'bahrain',
    destinationName: 'Bahrain',
    seasonTag: 'Illustrative Seasonal Feature · Social & Digital',
    title: 'Bahrain: Boutique Island Serenity',
    subtitle:
      'Story-led digital campaigns positioning Manama, spas, diving and culture for short UK luxury escapes.',
    heroImage: IMG.bahrainSpa,
    objective:
      'Support social and digital destination awareness that translates cleanly into measurable tourist arrivals and five-star room nights.',
    targetAudience:
      'Luxury weekend-break couples, wellness seekers, divers and culinary travellers.',
    storyLead:
      'Unhurried island hospitality meets five-star wellness, pearling heritage and vibrant contemporary dining — just one direct flight from London.',
    highlights: [
      { label: 'Target Stay Length', value: '3–5 nights' },
      { label: 'Primary Gateway', value: 'BAH' },
      { label: 'Travel Window', value: 'Oct – May' },
      { label: 'Attribution Tracked', value: 'Visits → Arrivals' },
    ],
    featuredHolidaySlugs: [
      'bahrain-spa-culture-break',
      'bahrain-boutique-weekend-escape',
      'bahrain-diving-culinary-experience',
    ],
    featuredExperienceIds: [
      'bahrain-wellness-sanctuary',
      'arabian-culinary-salon',
      'bahrain-motorsport-hospitality',
    ],
    kpiFocus: [
      'Digital campaign visits',
      'Enquiries by channel',
      'Confirmed bookings',
      'Actual arrivals',
      'Room nights',
    ],
  },
];

// ─── Helper Lookups ────────────────────────────────────────────
export function getDestinationBySlug(slug: string): DestinationProfile | undefined {
  return DESTINATIONS.find((d) => d.slug === slug);
}

export function getHolidayBySlug(slug: string): HolidayPackage | undefined {
  return HOLIDAYS.find((h) => h.slug === slug);
}

export function getCampaignBySlug(slug: string): CampaignShowcase | undefined {
  return CAMPAIGNS.find((c) => c.slug === slug);
}

export function getHolidaysForDestination(slug: DestinationSlug): HolidayPackage[] {
  return HOLIDAYS.filter((h) => h.countries.includes(slug));
}

export function getExperiencesForDestination(slug: DestinationSlug): CuratedExperience[] {
  return EXPERIENCES.filter((e) => e.destination === slug || e.destination === 'all');
}
