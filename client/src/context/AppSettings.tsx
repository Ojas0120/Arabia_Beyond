import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import type { ReactNode } from 'react';

export interface CurrencyItem {
  code: string;
  symbol: string;
  flag: string;
  name: string;
  country?: string;
}

export interface LanguageItem {
  code: string;
  name: string;
  flag: string;
  dir: 'ltr' | 'rtl';
  short?: string;
  country?: string;
}

export const CURRENCIES: CurrencyItem[] = [
  { code: 'GBP', symbol: '£', flag: '🇬🇧', name: 'British Pound', country: 'United Kingdom' },
  { code: 'SAR', symbol: 'SAR ', flag: '🇸🇦', name: 'Saudi Riyal', country: 'Saudi Arabia' },
  { code: 'QAR', symbol: 'QAR ', flag: '🇶🇦', name: 'Qatari Riyal', country: 'Qatar' },
  { code: 'BHD', symbol: 'BHD ', flag: '🇧🇭', name: 'Bahraini Dinar', country: 'Bahrain' },
  { code: 'AED', symbol: 'AED ', flag: '🇦🇪', name: 'UAE Dirham', country: 'United Arab Emirates' },
  { code: 'USD', symbol: '$', flag: '🇺🇸', name: 'US Dollar', country: 'United States' },
  { code: 'EUR', symbol: '€', flag: '🇪🇺', name: 'Euro', country: 'Europe' },
  { code: 'INR', symbol: '₹', flag: '🇮🇳', name: 'Indian Rupee', country: 'India' },
  { code: 'JPY', symbol: '¥', flag: '🇯🇵', name: 'Japanese Yen', country: 'Japan' },
  { code: 'AUD', symbol: 'A$', flag: '🇦🇺', name: 'Australian Dollar', country: 'Australia' },
  { code: 'CAD', symbol: 'C$', flag: '🇨🇦', name: 'Canadian Dollar', country: 'Canada' },
  { code: 'CHF', symbol: 'Fr ', flag: '🇨🇭', name: 'Swiss Franc', country: 'Switzerland' },
  { code: 'CNY', symbol: '¥', flag: '🇨🇳', name: 'Chinese Yuan', country: 'China' },
  { code: 'SEK', symbol: 'kr ', flag: '🇸🇪', name: 'Swedish Krona', country: 'Sweden' },
  { code: 'NZD', symbol: 'NZ$', flag: '🇳🇿', name: 'New Zealand Dollar', country: 'New Zealand' },
  { code: 'MXN', symbol: 'MX$', flag: '🇲🇽', name: 'Mexican Peso', country: 'Mexico' },
  { code: 'SGD', symbol: 'S$', flag: '🇸🇬', name: 'Singapore Dollar', country: 'Singapore' },
  { code: 'HKD', symbol: 'HK$', flag: '🇭🇰', name: 'Hong Kong Dollar', country: 'Hong Kong' },
  { code: 'NOK', symbol: 'kr ', flag: '🇳🇴', name: 'Norwegian Krone', country: 'Norway' },
  { code: 'KRW', symbol: '₩', flag: '🇰🇷', name: 'South Korean Won', country: 'South Korea' },
  { code: 'TRY', symbol: '₺', flag: '🇹🇷', name: 'Turkish Lira', country: 'Turkey' },
  { code: 'RUB', symbol: '₽', flag: '🇷🇺', name: 'Russian Ruble', country: 'Russia' },
  { code: 'BRL', symbol: 'R$', flag: '🇧🇷', name: 'Brazilian Real', country: 'Brazil' },
  { code: 'ZAR', symbol: 'R ', flag: '🇿🇦', name: 'South African Rand', country: 'South Africa' },
  { code: 'THB', symbol: '฿', flag: '🇹🇭', name: 'Thai Baht', country: 'Thailand' },
  { code: 'IDR', symbol: 'Rp ', flag: '🇮🇩', name: 'Indonesian Rupiah', country: 'Indonesia' },
  { code: 'MYR', symbol: 'RM ', flag: '🇲🇾', name: 'Malaysian Ringgit', country: 'Malaysia' },
  { code: 'PHP', symbol: '₱', flag: '🇵🇭', name: 'Philippine Peso', country: 'Philippines' },
  { code: 'VND', symbol: '₫', flag: '🇻🇳', name: 'Vietnamese Dong', country: 'Vietnam' },
  { code: 'EGP', symbol: 'E£', flag: '🇪🇬', name: 'Egyptian Pound', country: 'Egypt' },
];

export const LANGUAGES: LanguageItem[] = [
  { code: 'en', name: 'English', flag: '🇬🇧', dir: 'ltr', short: 'EN', country: 'Global / United Kingdom' },
  { code: 'ar', name: 'العربية (السعودية)', flag: '🇸🇦', dir: 'rtl', short: 'عربي', country: 'Saudi Arabia Arabic' },
  { code: 'ar-ae', name: 'العربية (AE)', flag: '🇦🇪', dir: 'rtl', short: 'عربي', country: 'UAE Arabic' },
  { code: 'he', name: 'עברית', flag: '🇮🇱', dir: 'rtl', short: 'עב', country: 'Israel Hebrew' },
  { code: 'en-gb', name: 'English (UK)', flag: '🇬🇧', dir: 'ltr', short: 'EN', country: 'United Kingdom' },
  { code: 'en-ca', name: 'English (CA)', flag: '🇨🇦', dir: 'ltr', short: 'EN', country: 'Canada' },
  { code: 'en-au', name: 'English (AU)', flag: '🇦🇺', dir: 'ltr', short: 'EN', country: 'Australia' },
  { code: 'fr', name: 'Français', flag: '🇫🇷', dir: 'ltr', short: 'FR', country: 'France French' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪', dir: 'ltr', short: 'DE', country: 'Germany German' },
  { code: 'es', name: 'Español', flag: '🇪🇸', dir: 'ltr', short: 'ES', country: 'Spain Spanish' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹', dir: 'ltr', short: 'IT', country: 'Italy Italian' },
  { code: 'pt', name: 'Português', flag: '🇵🇹', dir: 'ltr', short: 'PT', country: 'Portugal Brazil Portuguese' },
  { code: 'nl', name: 'Nederlands', flag: '🇳🇱', dir: 'ltr', short: 'NL', country: 'Netherlands Dutch' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺', dir: 'ltr', short: 'RU', country: 'Russia Russian' },
  { code: 'zh', name: '中文 (简体)', flag: '🇨🇳', dir: 'ltr', short: 'ZH', country: 'China Chinese Mandarin' },
  { code: 'ja', name: '日本語', flag: '🇯🇵', dir: 'ltr', short: 'JA', country: 'Japan Japanese' },
  { code: 'ko', name: '한국어', flag: '🇰🇷', dir: 'ltr', short: 'KO', country: 'South Korea Korean' },
  { code: 'hi', name: 'हिन्दी (Hindi)', flag: '🇮🇳', dir: 'ltr', short: 'HI', country: 'India Hindi' },
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷', dir: 'ltr', short: 'TR', country: 'Turkey Turkish' },
  { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳', dir: 'ltr', short: 'VI', country: 'Vietnam Vietnamese' },
  { code: 'th', name: 'ไทย', flag: '🇹🇭', dir: 'ltr', short: 'TH', country: 'Thailand Thai' },
  { code: 'id', name: 'Bahasa Indonesia', flag: '🇮🇩', dir: 'ltr', short: 'ID', country: 'Indonesia Indonesian' },
  { code: 'pl', name: 'Polski', flag: '🇵🇱', dir: 'ltr', short: 'PL', country: 'Poland Polish' },
  { code: 'sv', name: 'Svenska', flag: '🇸🇪', dir: 'ltr', short: 'SV', country: 'Sweden Swedish' },
  { code: 'da', name: 'Dansk', flag: '🇩🇰', dir: 'ltr', short: 'DA', country: 'Denmark Danish' },
  { code: 'no', name: 'Norsk', flag: '🇳🇴', dir: 'ltr', short: 'NO', country: 'Norway Norwegian' },
  { code: 'fi', name: 'Suomi', flag: '🇫🇮', dir: 'ltr', short: 'FI', country: 'Finland Finnish' },
  { code: 'el', name: 'Ελληνικά', flag: '🇬🇷', dir: 'ltr', short: 'EL', country: 'Greece Greek' },
];

export const translations: Record<string, Record<string, string>> = {
  en: {
    tagline: 'Bespoke luxury holidays across Saudi Arabia, Qatar and Bahrain',
    discover: 'DISCOVER',
    theArtOf: 'EXTRAORDINARY',
    travel: 'ARABIA',
    description:
      'Carefully curated luxury holidays, exclusive experiences and personally planned journeys across Saudi Arabia, Qatar and Bahrain.',
    exploreDestinations: 'Where to Next?',
    viewPackages: 'View Destinations',
    flights: 'Flights',
    hotels: 'Hotels',
    bestPrices: 'Best fares',
    myTrips: 'My Trips',
    loginSignup: 'Sign In',
    searchNow: 'Search Flights',
    from: 'FROM',
    to: 'TO',
    departure: 'DEPARTURE',
    return: 'RETURN',
    travelers: 'TRAVELERS',
    oneWay: 'One-way',
    roundTrip: 'Round-trip',
    cabin: 'Cabin',
    economy: 'Economy',
    business: 'Business',
    first: 'First',
    resultsFound: 'results found',
    noFlights: 'No flights found. Try different dates or airports.',
    searching: 'Searching flights...',
    best: 'BEST',
    cheapest: 'CHEAPEST',
    fastest: 'FASTEST',
    recommended: 'Recommended',
    direct: 'Direct',
    stop: 'stop',
    stops: 'stops',
    perPerson: 'per person',
    select: 'Select',
    topDeals: 'Popular Flight Deals',
    whereToNext: 'Where to next?',
    bookNow: 'Book Now',
    explore: 'Explore',
    flightFilters: 'Flight Filters',
    airlines: 'Airlines',
    times: 'Times',
    price: 'Price',
    clearAll: 'Clear All',
    apply: 'Apply',
    multiCityFlights: 'Multi City Flights',
    bookAStopover: 'Book a Stopover',
    popularStopoverCities: 'Popular stopover cities',
    searchFailed: 'Search failed',
    goBack: 'Go Back',
    flightsFrom: 'Flights from',
    flightsTo: 'to',
    sortedBy: 'Sorted by',
    duration: 'Duration',
    wait: 'WAIT...',
    update: 'UPDATE',
    home: 'Home',
    flyingFrom: 'Flying from',
    goingTo: 'Going To',
    addAnotherFlight: 'add another flight',
    search: 'SEARCH',
    Stays: 'Hotels',
    // Luxury editorial homepage keys
    heroRegions: 'Saudi Arabia · Qatar · Bahrain',
    heroTitlePrefix: 'Discover extraordinary',
    heroTitleAccent: 'Arabia',
    heroCtaPrimary: 'Explore Signature Holidays',
    heroCtaSecondary: 'Let Us Design Your Journey',
    heroQuickSearch: 'Looking for direct flights or a standalone stay? Open quick search',
    nowFeaturing: 'Now Featuring',
    threeWorldsEyebrow: 'Three Distinct Worlds',
    threeWorldsTitle: 'Begin Your Journey',
    threeWorldsDesc:
      'Each destination tells a character of its own — from monumental sandstone canyons and coral lagoons to museum-grade skylines and intimate island spas.',
    compareDestinations: 'Compare All Three Destinations',
    finderEyebrow: 'Curated Discovery',
    finderHolidaysTab: 'Holiday Packages',
    finderHotelsTab: 'Hotels & Resorts',
    finderDestination: 'Destination',
    finderWhen: 'Travel Window',
    finderGuests: 'Guests',
    finderSubmitHolidays: 'Find Holidays',
    finderSubmitHotels: 'Find Stays',
    sigEyebrow: 'Signature Holidays',
    sigTitle: 'Complete, Personally Planned Journeys',
    sigDesc:
      'Thoughtfully paced itineraries combining luxury stays, private transfers and standout experiences — each tailored around your dates and cabin preference.',
    expEyebrow: 'Beyond the Hotel',
    expTitle: 'Experiences That Define the Journey',
    expDesc:
      'Where you stay sets the tone; what you actually live makes the memory. Every holiday pairs exceptional sanctuaries with authentic, private moments.',
    expAll: 'Explore All Experiences',
    expAdd: 'Include in my journey',
    aviationEyebrow: 'Elevated From Departure',
    aviationTitlePrefix: 'Exceptional Resorts &',
    aviationTitleAccent: 'First & Business Class',
    aviationTitleSuffix: 'Journeys',
    aviationDesc:
      'A truly restorative holiday begins long before check-in. We arrange private-suite long-haul cabins, lounge access, open-jaw multi-centre routings and seamless airside meet-and-greet across every gateway.',
    deskEyebrow: 'Personal Service Channel',
    deskTitle: 'Let Us Design Your Journey',
    deskDesc:
      'Speak directly with our dedicated Arabia Luxury Desk — real specialists who listen carefully, craft transparent proposals and stay with you from first conversation to welcome home.',
    careEyebrow: 'Carlton Leisure · Arabia Beyond',
    careTitle: 'Looked After Before, During & After Every Journey',
    careLink: 'Read Our Story & Protection',
  },
  ar: {
    tagline: 'عطلات فاخرة مصممة خصيصاً في السعودية وقطر والبحرين',
    discover: 'اكتشف',
    theArtOf: 'روعة',
    travel: 'العربية',
    description:
      'عطلات فاخرة منتقاة بعناية وتجارب حصرية ورحلات مخططة شخصياً عبر المملكة العربية السعودية وقطر والبحرين.',
    exploreDestinations: 'وجهتك القادمة؟',
    viewPackages: 'عرض الوجهات',
    flights: 'الرحلات',
    hotels: 'الفنادق',
    bestPrices: 'أفضل الأسعار',
    myTrips: 'رحلاتي',
    loginSignup: 'تسجيل الدخول',
    searchNow: 'ابحث عن رحلات',
    from: 'من',
    to: 'إلى',
    departure: 'المغادرة',
    return: 'العودة',
    travelers: 'المسافرون',
    oneWay: 'ذهاب فقط',
    roundTrip: 'ذهاب وعودة',
    cabin: 'الدرجة',
    economy: 'اقتصادية',
    business: 'أعمال',
    first: 'أولى',
    resultsFound: 'نتيجة',
    noFlights: 'لم يتم العثور على رحلات. جرّب تواريخ أو مطارات مختلفة.',
    searching: 'جارٍ البحث عن رحلات...',
    best: 'الأفضل',
    cheapest: 'الأرخص',
    fastest: 'الأسرع',
    recommended: 'موصى به',
    direct: 'مباشر',
    stop: 'توقف',
    stops: 'توقفات',
    perPerson: 'للشخص',
    select: 'اختيار',
    topDeals: 'أبرز عروض الرحلات',
    whereToNext: 'إلى أين بعد ذلك؟',
    bookNow: 'احجز الآن',
    explore: 'استكشف',
    flightFilters: 'فلاتر الرحلات',
    airlines: 'شركات الطيران',
    times: 'الأوقات',
    price: 'السعر',
    clearAll: 'مسح الكل',
    apply: 'تطبيق',
    multiCityFlights: 'رحلات متعددة المدن',
    bookAStopover: 'حجز توقف مؤقت',
    popularStopoverCities: 'مدن التوقف الشهيرة',
    searchFailed: 'فشل البحث',
    goBack: 'عودة',
    flightsFrom: 'رحلات من',
    flightsTo: 'إلى',
    sortedBy: 'مرتبة حسب',
    duration: 'المدة',
    wait: 'انتظر...',
    update: 'تحديث',
    home: 'الرئيسية',
    flyingFrom: 'المغادرة من',
    goingTo: 'الوجهة',
    addAnotherFlight: 'إضافة رحلة أخرى',
    search: 'بحث',
    Stays: 'الفنادق',
    // Luxury editorial homepage keys
    heroRegions: 'المملكة العربية السعودية · قطر · البحرين',
    heroTitlePrefix: 'اكتشف روعة',
    heroTitleAccent: 'العربية',
    heroCtaPrimary: 'استكشف العطلات المميزة',
    heroCtaSecondary: 'دعنا نصمّم رحلتك',
    heroQuickSearch: 'تبحث عن رحلة طيران مباشرة أو إقامة منفصلة؟ افتح البحث السريع',
    nowFeaturing: 'نبرز الآن',
    threeWorldsEyebrow: 'ثلاثة عوالم متميزة',
    threeWorldsTitle: 'ابدأ رحلتك',
    threeWorldsDesc:
      'تحمل كل وجهة طابعاً فريداً — من الوديان الرملية الشاهقة وبحيرات الشعاب المرجانية إلى المتاحف المعمارية ومنتجعات الجزر الهادئة.',
    compareDestinations: 'قارن بين الوجهات الثلاث',
    finderEyebrow: 'استكشاف سريع',
    finderHolidaysTab: 'باقات العطلات',
    finderHotelsTab: 'الفنادق والمنتجعات',
    finderDestination: 'الوجهة',
    finderWhen: 'موعد السفر',
    finderGuests: 'الضيوف',
    finderSubmitHolidays: 'ابحث عن عطلات',
    finderSubmitHotels: 'ابحث عن إقامات',
    sigEyebrow: 'العطلات المميزة',
    sigTitle: 'رحلات متكاملة ومخططة شخصياً',
    sigDesc:
      'مسارات متوازنة تجمع بين الإقامات الفاخرة والتنقلات الخاصة والتجارب الاستثنائية — مصممة حسب تواريخك ودرجة سفرك المفضلة.',
    expEyebrow: 'أبعد من الفندق',
    expTitle: 'تجارب تصنع ذكريات الرحلة',
    expDesc:
      'مكان إقامتك يرسم ملامح الرحلة، وما تعيشه فعلياً يخلّدها. تجمع كل عطلة بين ملاذات استثنائية ولحظات خاصة أصيلة.',
    expAll: 'استكشف جميع التجارب',
    expAdd: 'أضف إلى رحلتي',
    aviationEyebrow: 'رفاهية تبدأ من المطار',
    aviationTitlePrefix: 'منتجعات استثنائية ورحلات',
    aviationTitleAccent: 'الدرجة الأولى ورجال الأعمال',
    aviationTitleSuffix: '',
    aviationDesc:
      'تبدأ العطلة المريحة قبل تسجيل الوصول بوقت طويل. نرتب لك مقصورات خاصة للرحلات الطويلة، والدخول إلى الصالات، ومسارات مفتوحة متعددة الوجهات، وخدمة الاستقبال الخاصة.',
    deskEyebrow: 'خدمة شخصية مباشرة',
    deskTitle: 'دعنا نصمّم رحلتك',
    deskDesc:
      'تحدث مباشرة مع مكتب العربية الفاخر — مستشارون حقيقيون يستمعون إليك بعناية، ويقدمون عروضاً واضحة، ويرافقونك من أول محادثة حتى عودتك.',
    careEyebrow: 'كارلتون ليجر · أرابيا بيوند',
    careTitle: 'رعاية متكاملة قبل الرحلة وأثناءها وبعدها',
    careLink: 'اقرأ قصتنا وضماناتنا',
  },
  he: {
    exploreDestinations: 'לאן ממשיכים?',
    viewPackages: 'צפה ביעדים',
    flights: 'טיסות',
    hotels: 'מלונות',
    searchNow: 'חפש טיסות',
    from: 'מ',
    to: 'אל',
    departure: 'יציאה',
    return: 'חזרה',
    travelers: 'נוסעים',
    oneWay: 'כיוון אחד',
    roundTrip: 'הלוך ושוב',
    economy: 'תיירים',
    business: 'עסקים',
    first: 'ראשונה',
    home: 'בית',
    Stays: 'מלונות',
  },
  fr: {
    exploreDestinations: 'Explorer les Destinations',
    viewPackages: 'Voir les Forfaits',
    flights: 'Vols',
    hotels: 'Hôtels',
    searchNow: 'Rechercher',
    from: 'DE',
    to: 'À',
    departure: 'DÉPART',
    return: 'RETOUR',
    travelers: 'VOYAGEURS',
    oneWay: 'Aller simple',
    roundTrip: 'Aller-retour',
    economy: 'Économique',
    business: 'Affaires',
    first: 'Première',
    home: 'Accueil',
    Stays: 'Hôtels',
    heroCtaPrimary: 'Découvrir nos Voyages',
    heroCtaSecondary: 'Créer votre Voyage',
  },
  de: {
    exploreDestinations: 'Reiseziele Erkunden',
    viewPackages: 'Pakete Anzeigen',
    flights: 'Flüge',
    hotels: 'Hotels',
    searchNow: 'Jetzt Suchen',
    from: 'VON',
    to: 'NACH',
    departure: 'ABFLUG',
    return: 'RÜCKKEHR',
    travelers: 'REISENDE',
    oneWay: 'Einfach',
    roundTrip: 'Hin & Zurück',
    economy: 'Economy',
    business: 'Business',
    first: 'First',
    home: 'Startseite',
    Stays: 'Hotels',
    heroCtaPrimary: 'Signature-Reisen entdecken',
    heroCtaSecondary: 'Reise planen lassen',
  },
  es: {
    exploreDestinations: 'Explorar Destinos',
    viewPackages: 'Ver Paquetes',
    flights: 'Vuelos',
    hotels: 'Hoteles',
    searchNow: 'Buscar Ahora',
    from: 'DESDE',
    to: 'HASTA',
    departure: 'SALIDA',
    return: 'REGRESO',
    travelers: 'VIAJEROS',
    oneWay: 'Ida',
    roundTrip: 'Ida y vuelta',
    economy: 'Económica',
    business: 'Negocios',
    first: 'Primera',
    home: 'Inicio',
    Stays: 'Hoteles',
    heroCtaPrimary: 'Explorar Viajes Exclusivos',
    heroCtaSecondary: 'Diseñar tu Viaje',
  },
  hi: {
    exploreDestinations: 'गंतव्य देखें',
    viewPackages: 'पैकेज देखें',
    flights: 'उड़ानें',
    hotels: 'होटल',
    searchNow: 'अभी खोजें',
    from: 'कहाँ से',
    to: 'कहाँ तक',
    departure: 'प्रस्थान',
    return: 'वापसी',
    travelers: 'यात्री',
    oneWay: 'एक तरफ़',
    roundTrip: 'राउंड ट्रिप',
    economy: 'इकोनॉमी',
    business: 'बिज़नेस',
    first: 'फ़र्स्ट',
    home: 'होम',
    Stays: 'होटल',
    heroCtaPrimary: 'विशेष छुट्टियाँ देखें',
    heroCtaSecondary: 'अपनी यात्रा डिज़ाइन करवाएँ',
  },
  zh: {
    exploreDestinations: '探索目的地',
    viewPackages: '查看套票',
    flights: '航班',
    hotels: '酒店',
    searchNow: '立即搜索',
    from: '出发地',
    to: '目的地',
    departure: '出发日期',
    return: '返回日期',
    travelers: '旅客',
    oneWay: '单程',
    roundTrip: '往返',
    economy: '经济舱',
    business: '商务舱',
    first: '头等舱',
    home: '首页',
    Stays: '酒店',
    heroCtaPrimary: '探索精选假期',
    heroCtaSecondary: '定制专属行程',
  },
};

const FALLBACK_RATES: Record<string, number> = {
  GBP: 1,
  USD: 1.27,
  EUR: 1.17,
  INR: 106.5,
  AED: 4.67,
  SAR: 4.76,
  QAR: 4.62,
  BHD: 0.48,
  JPY: 190.5,
  AUD: 1.96,
  CAD: 1.74,
  CHF: 1.13,
  CNY: 9.2,
  SEK: 13.3,
  NZD: 2.12,
  MXN: 21.6,
  SGD: 1.7,
  HKD: 9.9,
  NOK: 13.5,
  KRW: 1715,
  TRY: 40.5,
  RUB: 115,
  BRL: 6.3,
  ZAR: 24.3,
  THB: 45.1,
  IDR: 19800,
  MYR: 6.05,
  PHP: 71.0,
  VND: 31000,
  EGP: 60,
};

function readStorage(key: string, fallback: string): string {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage failures in private browsing
  }
}

interface AppSettings {
  currency: string;
  setCurrency: (c: string) => void;
  language: string;
  setLanguage: (l: string) => void;
  isRtl: boolean;
  dir: 'ltr' | 'rtl';
  t: (key: string) => string;
  convertPrice: (amount: number | string, fromCurrency?: string) => string;
  formatGuidePrice: (amountGbp: number) => string;
  currencySymbol: string;
  rates: Record<string, number>;
}

const AppSettingsContext = createContext<AppSettings | null>(null);

export function useAppSettings() {
  const ctx = useContext(AppSettingsContext);
  if (!ctx) throw new Error('useAppSettings must be inside AppSettingsProvider');
  return ctx;
}

export function AppSettingsProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<string>(() => {
    const saved = readStorage('ab_currency', 'GBP');
    return CURRENCIES.some((c) => c.code === saved) ? saved : 'GBP';
  });
  const [language, setLanguageState] = useState<string>(() => {
    const saved = readStorage('ab_language', 'en');
    return LANGUAGES.some((l) => l.code === saved) ? saved : 'en';
  });
  const [rates, setRates] = useState<Record<string, number>>(FALLBACK_RATES);

  const isRtl =
    language.startsWith('ar') || language === 'he' || language.startsWith('ur');
  const dir: 'ltr' | 'rtl' = isRtl ? 'rtl' : 'ltr';

  const setCurrency = useCallback((c: string) => {
    setCurrencyState(c);
    writeStorage('ab_currency', c);
  }, []);

  const setLanguage = useCallback((l: string) => {
    setLanguageState(l);
    writeStorage('ab_language', l);
  }, []);

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
  }, [dir, language]);

  // Fetch live exchange rates with timeout & clean abort
  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 6000);
    fetch('https://open.er-api.com/v6/latest/GBP', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.rates && typeof data.rates === 'object') {
          setRates({ ...FALLBACK_RATES, ...data.rates });
        }
      })
      .catch(() => {
        // Silently keep fallback rates
      })
      .finally(() => window.clearTimeout(timer));

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  const t = useCallback(
    (key: string): string => {
      const baseLang = language.split('-')[0];
      return (
        translations[language]?.[key] ||
        translations[baseLang]?.[key] ||
        translations.en[key] ||
        key
      );
    },
    [language]
  );

  const currencySymbol = useMemo(
    () => CURRENCIES.find((c) => c.code === currency)?.symbol || `${currency} `,
    [currency]
  );

  const convertPrice = useCallback(
    (amount: number | string, fromCurrency = 'GBP'): string => {
      const num = typeof amount === 'string' ? parseFloat(amount) : amount;
      if (!Number.isFinite(num)) return 'N/A';
      const fromRate = rates[fromCurrency] || 1;
      const toRate = rates[currency] || 1;
      const converted = (num / fromRate) * toRate;
      const decimals = ['JPY', 'KRW', 'VND', 'IDR'].includes(currency) ? 0 : 2;
      return `${currencySymbol}${converted.toLocaleString('en-GB', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}`;
    },
    [rates, currency, currencySymbol]
  );

  const formatGuidePrice = useCallback(
    (amountGbp: number): string => {
      const toRate = rates[currency] || 1;
      const raw = amountGbp * toRate;
      const converted = currency === 'BHD' ? Math.round(raw) : Math.round(raw / 10) * 10;
      return `${currencySymbol}${converted.toLocaleString('en-GB')}`;
    },
    [rates, currency, currencySymbol]
  );

  const value = useMemo(
    () => ({
      currency,
      setCurrency,
      language,
      setLanguage,
      isRtl,
      dir,
      t,
      convertPrice,
      formatGuidePrice,
      currencySymbol,
      rates,
    }),
    [
      currency,
      setCurrency,
      language,
      setLanguage,
      isRtl,
      dir,
      t,
      convertPrice,
      formatGuidePrice,
      currencySymbol,
      rates,
    ]
  );

  return (
    <AppSettingsContext.Provider value={value}>{children}</AppSettingsContext.Provider>
  );
}
