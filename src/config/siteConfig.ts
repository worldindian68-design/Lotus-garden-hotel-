import type {
  FacilityItem,
  GalleryCategory,
  GalleryItem,
  MediaKey,
  PromoBannerItem,
  RoomCategory,
  RouteId,
  VenueCategory,
  WeddingEventItem,
} from '../types';

/**
 * OFFICIAL BRAND IDENTITY
 * Keep these values consistent across every page, header, footer, banner, and legal notice.
 */
export const BRAND = {
  fullName: 'LOTUS GARDEN HOTEL & BANQUET HALL',
  shortName: 'LOTUS GARDEN',
  descriptor: 'HOTEL & BANQUET HALL',
  logoSrc: '/assets/aistudio/file_00000000f6f89211a8d8be521e800192_c500d6fa.png',
  heroHeading: 'A Beautiful Place for Your Special Day',
  heroDescription:
    'Clean rooms, spacious banquet halls, and friendly service for weddings, parties, and family functions at LOTUS GARDEN HOTEL & BANQUET HALL.',
  copyrightNote: 'LOTUS GARDEN HOTEL & BANQUET HALL. All rights reserved.',
} as const;

/**
 * OFFICIAL HOTEL CONTACT INFORMATION
 * - 8298520407: Primary Contact, WhatsApp Booking & Booking Confirmation
 * - 9334489102: Alternate Contact Number
 */
export const HOTEL_ADDRESS = {
  full: 'Jai Hind Nagar, Hulluk Pur, Dobhi - Patna Road, Near Patna Four Lane, Patna, Bihar – 800002, India.',
  query:
    'LOTUS GARDEN, JAI HIND NAGAR, HULLUK PUR, Dobhi - Patna Rd, near PATNA, FOUR LANE, Patna, Bihar 800002',
  areaQuery: 'Jai Hind Nagar, Hulluk Pur, Dobhi - Patna Road, Patna, Bihar 800002, India',
} as const;

export const WELCOME_PARAGRAPHS = [
  'Welcome to LOTUS GARDEN, located in JAI HIND NAGAR, HULLUK PUR, Dobhi - Patna Rd, near PATNA, FOUR LANE, Patna, Bihar 800002.',
  'We offer clean, comfortable AC/non-AC rooms for families, business travelers, and guests looking for a peaceful stay. Our spacious and well-decorated banquet hall is ideal for weddings, receptions, engagements, birthday parties, anniversaries, and corporate events.',
  'With facilities like ample parking space, 24/7 power backup, catering support, and friendly staff, we ensure a hassle-free experience for every occasion.',
  'Contact us today for room bookings and event inquiries.',
] as const;

export const BOOKING_CTA_TEXT = 'Contact us today for room bookings and event inquiries.';

export const CONTACT_INFO = {
  phone: '8298520407',
  alternatePhone: '9334489102',
  whatsapp: '8298520407',
  email: 'loutsgarden@gmaip.com',
  fullAddress: HOTEL_ADDRESS.full,
  googleMapsUrl: 'https://maps.app.goo.gl/i2HxHBDBVf8T4N9s8?g_st=aw',
  googleMapsDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(HOTEL_ADDRESS.query)}`,
  instagram: 'https://www.instagram.com/lotus_garden.01/',
  instagramHandle: '@lotus_garden.01',
  facebook: '',
} as const;

export const CONTACT_FALLBACKS = {
  businessName: 'LOTUS GARDEN HOTEL & BANQUET HALL',
  phone: 'Contact Details Coming Soon',
  alternatePhone: 'Coming Soon',
  whatsapp: 'Coming Soon',
  email: 'Coming Soon',
  fullAddress: 'LOTUS GARDEN HOTEL & BANQUET HALL',
  googleMapsUrl: 'Coming Soon',
  instagram: 'Coming Soon',
  facebook: 'Coming Soon',
} as const;

/**
 * CONFIGURABLE PAYMENT & ADVANCE-PAYMENT ENQUIRY SETTINGS
 * Leave verifiedPriceDisplay and advancePaymentRequirement blank until verified
 * details are supplied by hotel management. Do not add fake UPI IDs, QR codes,
 * bank account details, or payment links.
 */
export const PAYMENT_CONFIG = {
  verifiedPriceDisplay: '',
  advancePaymentRequirement: '',
  paymentNote:
    'Final price and advance payment details will be shared directly by LOTUS GARDEN HOTEL & BANQUET HALL after checking your event details.',
} as const;

export const EVENT_TIME_OPTIONS = [
  'Morning (08:00 AM – 12:00 PM)',
  'Afternoon (12:00 PM – 05:00 PM)',
  'Evening (05:00 PM – 11:00 PM)',
  'Full Day',
  'Flexible / To be discussed',
];

export const DECORATION_OPTIONS = [
  'Flower & Stage Decoration',
  'Simple & Classic Decoration',
  'Light / Minimal Decoration',
  'Custom Theme (Discuss on Call)',
  'Own Decorator',
  'Will Decide Later',
];

export const CATERING_OPTIONS = [
  'Full Food & Catering',
  'Snacks, Tea & Dinner',
  'Custom Menu (Discuss on Call)',
  'Outside Catering',
  'No Food Needed (Room Stay Only)',
  'Will Decide Later',
];

/**
 * UNIFIED DEMO PHOTOGRAPHY
 * All photographs are styled consistently in warm dusty taupe, beige, champagne,
 * ivory, and dark architectural tones with zero unrelated hotel logos, signs, or watermarks.
 * Replace these paths with real venue photography when supplied by the owner.
 */
export const BRAND_MEDIA: Record<MediaKey, { src: string; label: string }> = {
  heroBanquet: {
    src: '/src/assets/images/hero_grand_banquet_1798393591284.jpg',
    label: 'Grand banquet hall evening setting (demo imagery)',
  },
  hotelLobby: {
    src: '/src/assets/images/about_hotel_lobby_1798393592441.jpg',
    label: 'Hotel lobby lounge interior (demo imagery)',
  },
  receptionStage: {
    src: '/src/assets/images/banquet_reception_stage_1798393593025.jpg',
    label: 'Wedding reception stage and floral arch (demo imagery)',
  },
  luxurySuite: {
    src: '/src/assets/images/hotel_luxury_suite_1798393590975.jpg',
    label: 'Luxury suite bedroom interior (demo imagery)',
  },
  diningTable: {
    src: '/src/assets/images/wedding_celebration_dining_1798393593968.jpg',
    label: 'Candlelit banquet dining arrangement (demo imagery)',
  },
  gardenCourtyard: {
    src: '/src/assets/images/courtyard_garden_evening_1798393593870.jpg',
    label: 'Evening garden courtyard pavilion (demo imagery)',
  },
};

export const PRIMARY_NAV: Array<{ id: RouteId; label: string }> = [
  { id: 'about', label: 'About' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'banquet-halls', label: 'Banquet' },
  { id: 'weddings', label: 'Events' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'queries', label: 'Queries' },
  { id: 'contact', label: 'Contact' },
];

export const SIDE_NAV_ITEMS: Array<{
  id: RouteId;
  label: string;
  icon:
    | 'Home'
    | 'Info'
    | 'BedDouble'
    | 'Building2'
    | 'HeartHandshake'
    | 'Images'
    | 'CalendarCheck2'
    | 'MessageSquareQuestion'
    | 'PhoneCall';
}> = [
  { id: 'home', label: 'Home', icon: 'Home' },
  { id: 'about', label: 'About', icon: 'Info' },
  { id: 'rooms', label: 'Rooms', icon: 'BedDouble' },
  { id: 'banquet-halls', label: 'Banquet', icon: 'Building2' },
  { id: 'weddings', label: 'Events', icon: 'HeartHandshake' },
  { id: 'gallery', label: 'Gallery', icon: 'Images' },
  { id: 'booking', label: 'Booking', icon: 'CalendarCheck2' },
  { id: 'queries', label: 'Queries', icon: 'MessageSquareQuestion' },
  { id: 'contact', label: 'Contact', icon: 'PhoneCall' },
];

export const ALL_PAGES: Array<{ id: RouteId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'banquet-halls', label: 'Banquet Halls' },
  { id: 'weddings', label: 'Events & Weddings' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'booking', label: 'Booking' },
  { id: 'queries', label: 'Queries' },
  { id: 'contact', label: 'Contact' },
  { id: 'privacy', label: 'Privacy Policy' },
  { id: 'terms', label: 'Terms & Conditions' },
  { id: 'booking-policy', label: 'Booking Policy' },
  { id: 'cancellation-policy', label: 'Cancellation Policy' },
  { id: 'disclaimer', label: 'Disclaimer' },
  { id: 'security-safety', label: 'Security & Safety' },
];

export const QUERY_FAQS = [
  {
    id: 'faq-1',
    question: 'How can I check if my wedding or party date is free?',
    answer:
      'Go to the Booking page, pick your event type, hall or room, and date. Send the ready message to us on WhatsApp (8298520407) or call our alternate number (9334489102) to confirm if the date is available.',
  },
  {
    id: 'faq-2',
    question: 'Can we change the seating, stage, and flower decoration?',
    answer:
      'Yes. You can choose seating style, stage setup, flower decoration, and lighting according to your function and budget. Our team will help you plan it.',
  },
  {
    id: 'faq-3',
    question: 'Why are room rates and hall prices not shown on the website?',
    answer:
      'We do not show fake or guess prices online. WhatsApp us on 8298520407 or call 9334489102 with your date and guest count to get the real price and package details.',
  },
  {
    id: 'faq-4',
    question: 'What is the difference between Booking and Queries?',
    answer:
      'Use Booking when you want to plan a date, guest count, hall, room, food, and decoration and send it to WhatsApp. Use Queries if you just want to ask a simple question.',
  },
];

/**
 * CONFIGURABLE BANQUET VENUE CATEGORIES
 * Capacities, specific hall names, and pricing remain intentionally editable.
 */
export const VENUE_CATEGORIES: VenueCategory[] = [
  {
    id: 'grand-banquet-hall',
    index: '01',
    title: 'Grand Banquet Hall',
    subtitle: 'Big Indoor Hall for Weddings',
    description:
      'A big, beautiful indoor hall for weddings, receptions, and large family functions with warm chandelier lights and neat curtains.',
    imageKey: 'heroBanquet',
    imageAlt: 'Grand banquet hall with chandelier lights and clean round tables',
    imagePosition: 'center center',
    capacityLabel: 'Ask us on call / WhatsApp',
    configurationNote: 'Chair and table setup can be arranged as per your guest count.',
    configurableFeatures: [
      'Round-table dinner or chair seating setup',
      'Warm lights and flower decoration area',
      'Separate space to welcome guests',
      'Stage and backdrop setup as per your choice',
    ],
    enquiryEventType: 'Wedding',
  },
  {
    id: 'premium-celebration-hall',
    index: '02',
    title: 'Premium Celebration Hall',
    subtitle: 'Hall for All Types of Functions',
    description:
      'A nice hall for engagements, anniversaries, birthday parties, and wedding functions with plenty of space for guests.',
    imageKey: 'gardenCourtyard',
    imageAlt: 'Evening garden courtyard and lit hall entrance',
    imagePosition: 'center center',
    capacityLabel: 'Ask us on call / WhatsApp',
    configurationNote: 'Works well for both daytime and evening functions.',
    configurableFeatures: [
      'Good indoor space with garden access',
      'Table cloth and flower decoration support',
      'Separate area for food service',
      'Easy walking space for all guests',
    ],
    enquiryEventType: 'Birthday',
  },
  {
    id: 'wedding-reception-space',
    index: '03',
    title: 'Wedding Reception Space',
    subtitle: 'Special Stage Setup for Evenings',
    description:
      'A well-planned reception hall with a bright stage, open walking path, and comfortable dinner tables for evening wedding receptions.',
    imageKey: 'receptionStage',
    imageAlt: 'Wedding reception stage decorated with white flowers and lights',
    imagePosition: 'center center',
    capacityLabel: 'Ask us on call / WhatsApp',
    configurationNote: 'Stage size and table count are planned with you before the event.',
    configurableFeatures: [
      'Main reception stage with flower arch',
      'Soft golden evening lighting',
      'Clear view of the stage from dinner tables',
      'Good space for photos and video shooting',
    ],
    enquiryEventType: 'Reception',
  },
  {
    id: 'intimate-gathering-space',
    index: '04',
    title: 'Intimate Gathering Space',
    subtitle: 'Small Hall for Family Functions',
    description:
      'A calm and comfortable space for small family dinners, ring ceremonies, haldi-mehendi, and private get-togethers.',
    imageKey: 'diningTable',
    imageAlt: 'Decorated dinner table with white flowers and warm lights',
    imagePosition: 'center center',
    capacityLabel: 'Ask us on call / WhatsApp',
    configurationNote: 'Best for smaller groups who want a quiet, warm place.',
    configurableFeatures: [
      'Long table or small group seating',
      'Simple lights and neat table decoration',
      'Comfortable waiting area for guests',
      'Smooth, friendly food service',
    ],
    enquiryEventType: 'Family Function',
  },
  {
    id: 'corporate-event-space',
    index: '05',
    title: 'Corporate Event Space',
    subtitle: 'Space for Office Meetings & Dinners',
    description:
      'A quiet, neat room arranged for office meetings, conferences, team dinners, and business programs.',
    imageKey: 'hotelLobby',
    imageAlt: 'Clean indoor lounge area suitable for office meetings',
    imagePosition: 'center center',
    capacityLabel: 'Ask us on call / WhatsApp',
    configurationNote: 'Seating style and meeting needs are shared on request.',
    configurableFeatures: [
      'Meeting table, classroom, or dinner setup',
      'Calm entry and guest registration area',
      'Tea, snacks, and lunch arrangements',
      'Easy booking coordination on call or WhatsApp',
    ],
    enquiryEventType: 'Corporate Event',
  },
];

/**
 * CONFIGURABLE HOTEL ROOM CATEGORIES
 * Specific room dimensions, tariffs, and real-time availability are not invented.
 */
export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: 'deluxe-room',
    index: '01',
    title: 'Deluxe Room',
    description:
      'A clean, peaceful room with fresh bedsheets, warm wooden finish, and soft lighting. Good for wedding guests and travellers.',
    imageKey: 'hotelLobby',
    imageAlt: 'Warm clean hotel interior sample photo',
    imagePosition: 'right center',
    highlights: [
      'Clean, comfortable bed and soft colours',
      'Warm bedside lights for easy rest',
      'Quiet corner to sit and relax',
      'Room facilities confirmed on call or WhatsApp',
    ],
    availabilityNote: 'Ask us on call or WhatsApp for room price and free dates.',
  },
  {
    id: 'premium-room',
    index: '02',
    title: 'Premium Room',
    description:
      'A comfortable, brighter room with good natural light and neat interiors. Great for families staying for a wedding or function.',
    imageKey: 'luxurySuite',
    imageAlt: 'Comfortable bedroom with light curtains and wooden bed',
    imagePosition: 'left center',
    highlights: [
      'Bright room with clean curtains and calm finish',
      'Warm beige and brown colours with wood look',
      'Handy dressing area to get ready',
      'Room facilities confirmed on call or WhatsApp',
    ],
    availabilityNote: 'Ask us on call or WhatsApp for room price and free dates.',
  },
  {
    id: 'luxury-suite',
    index: '03',
    title: 'Luxury Suite',
    description:
      'A spacious and special room for the bride, groom, or VIP guests with comfortable bedding and a warm, relaxing look.',
    imageKey: 'luxurySuite',
    imageAlt: 'Luxury suite with large bed, crisp white sheets, and warm lamps',
    imagePosition: 'center center',
    highlights: [
      'Large, comfortable king-size style bed',
      'Warm reading lamps and neat side tables',
      'Good space to get ready on the wedding day',
      'Room facilities confirmed on call or WhatsApp',
    ],
    availabilityNote: 'Ask us on call or WhatsApp for room price and free dates.',
  },
];

/**
 * WEDDING & CELEBRATION EXPERIENCES
 */
export const WEDDING_EVENTS: WeddingEventItem[] = [
  {
    id: 'wedding-celebrations',
    index: '01',
    title: 'Wedding Celebrations',
    description:
      'One convenient place for wedding rituals, flower mandap setup, and family dinner together.',
    category: 'Ceremony',
  },
  {
    id: 'grand-receptions',
    index: '02',
    title: 'Grand Receptions',
    description:
      'Bright chandelier-lit halls and neat flower stages for evening wedding receptions.',
    category: 'Reception',
  },
  {
    id: 'engagement-ceremonies',
    index: '03',
    title: 'Engagement Ceremonies',
    description:
      'Warm, welcoming hall for both families to meet and celebrate the engagement.',
    category: 'Ceremony',
  },
  {
    id: 'ring-ceremonies',
    index: '04',
    title: 'Ring Ceremonies',
    description:
      'Nice stage and comfortable dinner setup for your special ring exchange ceremony.',
    category: 'Ceremony',
  },
  {
    id: 'haldi-functions',
    index: '05',
    title: 'Haldi Functions',
    description:
      'Bright daytime setup great for flower decoration and joyful family Haldi rituals.',
    category: 'Ceremony',
  },
  {
    id: 'mehendi-functions',
    index: '06',
    title: 'Mehendi Functions',
    description:
      'Open, comfortable seating for music, colours, Mehendi, and fun with family and friends.',
    category: 'Gathering',
  },
  {
    id: 'anniversary-celebrations',
    index: '07',
    title: 'Anniversary Celebrations',
    description:
      'Neat tables and warm evening lighting to celebrate special wedding anniversaries.',
    category: 'Celebration',
  },
  {
    id: 'birthday-parties',
    index: '08',
    title: 'Birthday Parties',
    description:
      'Easy indoor halls for kids, adults, and family birthday parties with cake and dinner.',
    category: 'Celebration',
  },
  {
    id: 'family-gatherings',
    index: '09',
    title: 'Family Gatherings',
    description:
      'Comfortable place for family get-togethers, festival dinners, and small celebrations.',
    category: 'Gathering',
  },
  {
    id: 'pre-wedding-events',
    index: '10',
    title: 'Pre-Wedding Events',
    description:
      'Easy planning for welcome dinners, sangeet nights, and guest room stays together.',
    category: 'Gathering',
  },
];

/**
 * FOUR BRANDED PROMOTIONAL VISUAL BANNERS
 * Strictly branded exclusively for LOTUS GARDEN HOTEL & BANQUET HALL.
 */
export const PROMO_BANNERS: PromoBannerItem[] = [
  {
    id: 'promo-wedding',
    eyebrow: 'LOTUS GARDEN',
    title: 'Wedding Celebrations at LOTUS GARDEN',
    subtitle: 'Beautiful hall, neat flower decoration, and friendly service for your wedding day.',
    imageKey: 'heroBanquet',
    imageAlt: 'Wedding banquet hall setting at LOTUS GARDEN HOTEL & BANQUET HALL (sample photo)',
    eventType: 'Wedding',
  },
  {
    id: 'promo-reception',
    eyebrow: 'LOTUS GARDEN',
    title: 'Grand Reception at LOTUS GARDEN',
    subtitle: 'Soft curtains, warm lights, and a bright stage for a memorable evening reception.',
    imageKey: 'receptionStage',
    imageAlt: 'Grand reception flower stage at LOTUS GARDEN HOTEL & BANQUET HALL (sample photo)',
    eventType: 'Reception',
  },
  {
    id: 'promo-birthday',
    eyebrow: 'LOTUS GARDEN',
    title: 'Birthday Celebrations at LOTUS GARDEN',
    subtitle: 'Clean, comfortable halls arranged for birthday dinners, cake cutting, and happy moments.',
    imageKey: 'diningTable',
    imageAlt: 'Celebration dinner table at LOTUS GARDEN HOTEL & BANQUET HALL (sample photo)',
    eventType: 'Birthday',
  },
  {
    id: 'promo-moments',
    eyebrow: 'LOTUS GARDEN',
    title: 'Special Moments at LOTUS GARDEN',
    subtitle: 'A peaceful garden look and warm welcome for every family celebration.',
    imageKey: 'gardenCourtyard',
    imageAlt: 'Evening garden courtyard at LOTUS GARDEN HOTEL & BANQUET HALL (sample photo)',
    eventType: 'Anniversary',
  },
];

/**
 * KEY HOTEL & BANQUET FACILITIES (8 REQUESTED HIGHLIGHTS)
 * Displayed prominently on Home and Facilities pages with clean icons.
 */
export const KEY_HOTEL_FACILITIES: FacilityItem[] = [
  {
    id: 'ac-rooms',
    title: 'AC Rooms',
    description: 'Clean, cool air-conditioned rooms for a comfortable and restful stay.',
    iconName: 'Snowflake',
    group: 'Hospitality & Comfort',
  },
  {
    id: 'non-ac-rooms',
    title: 'Non-AC Rooms',
    description: 'Neat, well-ventilated non-AC rooms for budget-friendly family and guest stays.',
    iconName: 'Fan',
    group: 'Hospitality & Comfort',
  },
  {
    id: 'family-friendly',
    title: 'Family-Friendly Accommodation',
    description: 'Peaceful and welcoming rooms suited for families, wedding guests, and business travelers.',
    iconName: 'BedDouble',
    group: 'Hospitality & Comfort',
  },
  {
    id: 'spacious-banquet-hall',
    title: 'Spacious Banquet Hall',
    description: 'Well-decorated indoor banquet hall for weddings, receptions, parties, and office events.',
    iconName: 'Building2',
    group: 'Venue & Events',
  },
  {
    id: 'ample-parking',
    title: 'Ample Parking Space',
    description: 'Plenty of parking space so your guests can arrive and park without hassle.',
    iconName: 'Car',
    group: 'Hospitality & Comfort',
  },
  {
    id: 'power-backup',
    title: '24/7 Power Backup',
    description: 'Continuous electricity backup to keep rooms, lights, and celebrations running smoothly.',
    iconName: 'Zap',
    group: 'Hospitality & Comfort',
  },
  {
    id: 'catering-support',
    title: 'Catering Support',
    description: 'Dedicated food and catering assistance planned to match your event and guest count.',
    iconName: 'UtensilsCrossed',
    group: 'Hospitality & Comfort',
  },
  {
    id: 'friendly-staff',
    title: 'Friendly Staff',
    description: 'Polite and helpful staff ready to assist guests for a hassle-free occasion.',
    iconName: 'HeartHandshake',
    group: 'Media & Coordination',
  },
  {
    id: 'free-wifi',
    title: 'Free Wi-Fi Available',
    description: 'Complimentary high-speed Wi-Fi access for guests during stays and events.',
    iconName: 'Wifi',
    group: 'Hospitality & Comfort',
  },
];

/**
 * CONFIGURABLE FACILITIES & SERVICES (15 ITEMS)
 * Clearly treated as configurable offerings until verified by venue management.
 */
export const FACILITIES: FacilityItem[] = [
  {
    id: 'banquet-hall',
    title: 'Banquet Hall',
    description: 'Clean indoor halls ready for big receptions and small family functions.',
    iconName: 'Building2',
    group: 'Venue & Events',
  },
  {
    id: 'wedding-decoration',
    title: 'Wedding Decoration',
    description: 'Flower, curtain, and light decoration done according to your choice.',
    iconName: 'Flower2',
    group: 'Venue & Events',
  },
  {
    id: 'event-planning',
    title: 'Event Planning',
    description: 'Simple help with seating setup, stage timing, and program flow.',
    iconName: 'CalendarHeart',
    group: 'Media & Coordination',
  },
  {
    id: 'catering-services',
    title: 'Catering Services',
    description: 'Food and catering options planned as per your taste and guest count.',
    iconName: 'UtensilsCrossed',
    group: 'Hospitality & Comfort',
  },
  {
    id: 'dining',
    title: 'Dining',
    description: 'Neat table setup and polite food service for functions and room guests.',
    iconName: 'Wine',
    group: 'Hospitality & Comfort',
  },
  {
    id: 'guest-accommodation',
    title: 'Guest Rooms',
    description: 'Clean, peaceful rooms for wedding families and visiting guests.',
    iconName: 'BedDouble',
    group: 'Hospitality & Comfort',
  },
  {
    id: 'parking',
    title: 'Parking',
    description: 'Parking details for guest vehicles are shared when you confirm booking.',
    iconName: 'Car',
    group: 'Hospitality & Comfort',
  },
  {
    id: 'air-conditioning',
    title: 'Air Conditioning (AC)',
    description: 'Cool and comfortable AC setup planned for halls and guest rooms.',
    iconName: 'Wind',
    group: 'Hospitality & Comfort',
  },
  {
    id: 'stage-decoration',
    title: 'Stage Decoration',
    description: 'Attractive stage setup with curtains, flowers, and warm lights.',
    iconName: 'Sparkles',
    group: 'Venue & Events',
  },
  {
    id: 'corporate-meetings',
    title: 'Office Meetings',
    description: 'Quiet seating rooms ready for business meetings and team dinners.',
    iconName: 'Briefcase',
    group: 'Venue & Events',
  },
  {
    id: 'birthday-celebrations',
    title: 'Birthday Parties',
    description: 'Nice indoor space for birthday cake cutting, dinner, and family fun.',
    iconName: 'Cake',
    group: 'Venue & Events',
  },
  {
    id: 'family-functions',
    title: 'Family Functions',
    description: 'Warm, comfortable space for engagements, anniversaries, and puja dinners.',
    iconName: 'Users',
    group: 'Venue & Events',
  },
  {
    id: 'photography',
    title: 'Photography',
    description: 'Well-lit spots that help your wedding and party photos look great.',
    iconName: 'Camera',
    group: 'Media & Coordination',
  },
  {
    id: 'videography',
    title: 'Videography',
    description: 'Open views and balanced lights for clear event video recording.',
    iconName: 'Video',
    group: 'Media & Coordination',
  },
  {
    id: 'wifi',
    title: 'Free Wi-Fi Available',
    description: 'Complimentary Wi-Fi connectivity for comfortable stays and smooth event coordination.',
    iconName: 'Wifi',
    group: 'Hospitality & Comfort',
  },
];

/**
 * FOOD & DINING CONCEPTS (no invented menu items or pricing)
 */
export const DINING_CONCEPTS = [
  {
    index: '01',
    title: 'Dining Experience',
    description:
      'Clean, comfortable dining tables with warm lights and neat service so guests enjoy their meal happily.',
  },
  {
    index: '02',
    title: 'Catering Options',
    description:
      'Flexible food and catering plans made around your guests, family choice, and function timings.',
  },
  {
    index: '03',
    title: 'Wedding Dining',
    description:
      'Smooth dinner and buffet-style service for weddings and receptions so all guests are served well.',
  },
  {
    index: '04',
    title: 'Event Menus',
    description:
      'Food menu items and veg/non-veg choices are shared directly on call or WhatsApp, not fixed online.',
  },
  {
    index: '05',
    title: 'Special Occasion Dining',
    description:
      'Nicely arranged private tables for anniversaries, birthday dinners, and small family meals.',
  },
];

/**
 * GALLERY CATEGORIES & ITEMS
 * Uses only cohesive brand-consistent demo photography with zero unrelated logos or text.
 */
export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Hotel Interiors',
  'Banquet Halls',
  'Weddings',
  'Receptions',
  'Decorations',
  'Birthday Parties',
  'Dining',
  'Celebrations',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Grand Banquet Hall View',
    caption: 'LOTUS GARDEN HOTEL & BANQUET HALL — Sample hall photo',
    category: 'Banquet Halls',
    imageKey: 'heroBanquet',
    imageAlt: 'Grand banquet hall with warm chandelier lights and round dinner tables',
    imagePosition: 'center center',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-2',
    title: 'Evening Garden Courtyard',
    caption: 'LOTUS GARDEN HOTEL & BANQUET HALL — Sample garden photo',
    category: 'Celebrations',
    imageKey: 'gardenCourtyard',
    imageAlt: 'Evening garden courtyard lit up with warm lights',
    imagePosition: 'center center',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-3',
    title: 'Hotel Lobby Lounge',
    caption: 'LOTUS GARDEN HOTEL & BANQUET HALL — Sample lobby photo',
    category: 'Hotel Interiors',
    imageKey: 'hotelLobby',
    imageAlt: 'Clean hotel lobby lounge with comfortable seating',
    imagePosition: 'center center',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-4',
    title: 'Flower Reception Stage',
    caption: 'LOTUS GARDEN HOTEL & BANQUET HALL — Sample stage photo',
    category: 'Receptions',
    imageKey: 'receptionStage',
    imageAlt: 'Reception stage decorated with white flowers and soft curtains',
    imagePosition: 'center center',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-5',
    title: 'Decorated Dinner Table',
    caption: 'LOTUS GARDEN HOTEL & BANQUET HALL — Sample dining photo',
    category: 'Dining',
    imageKey: 'diningTable',
    imageAlt: 'Clean dinner table with white flowers and golden cutlery',
    imagePosition: 'center center',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-6',
    title: 'Luxury Guest Suite',
    caption: 'LOTUS GARDEN HOTEL & BANQUET HALL — Sample room photo',
    category: 'Hotel Interiors',
    imageKey: 'luxurySuite',
    imageAlt: 'Comfortable hotel suite with clean white bed and wooden finish',
    imagePosition: 'center center',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-7',
    title: 'Wedding Hall Lighting',
    caption: 'LOTUS GARDEN HOTEL & BANQUET HALL — Sample wedding hall view',
    category: 'Weddings',
    imageKey: 'heroBanquet',
    imageAlt: 'Warm evening wedding hall view with curtains and lights',
    imagePosition: 'right center',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-8',
    title: 'Flower Arch Decoration',
    caption: 'LOTUS GARDEN HOTEL & BANQUET HALL — Sample decoration idea',
    category: 'Decorations',
    imageKey: 'receptionStage',
    imageAlt: 'White flower arch decoration with warm evening lighting',
    imagePosition: 'left center',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-9',
    title: 'Birthday Dinner Table',
    caption: 'LOTUS GARDEN HOTEL & BANQUET HALL — Sample birthday dinner setup',
    category: 'Birthday Parties',
    imageKey: 'diningTable',
    imageAlt: 'Neat celebration table with candles and simple flowers',
    imagePosition: 'right center',
    aspectClass: 'aspect-[4/3]',
  },
];

/**
 * NEUTRAL TESTIMONIAL PLACEHOLDERS
 * No fake names, reviews, star ratings, awards, or unverified claims.
 */
export const TESTIMONIAL_PLACEHOLDERS = [
  {
    id: 't-1',
    slotLabel: 'Guest Review 01',
    heading: 'Space for a real guest review',
    note: 'Real reviews from guests who host weddings, receptions, or stay with us will be added here.',
  },
  {
    id: 't-2',
    slotLabel: 'Guest Review 02',
    heading: 'Space for a real family function review',
    note: 'Real feedback from families about our hall, decoration, and service will appear here.',
  },
  {
    id: 't-3',
    slotLabel: 'Guest Review 03',
    heading: 'Space for a real stay & event review',
    note: 'Real reviews from guests staying in our rooms or hosting meetings will be added here.',
  },
];

export const ENQUIRY_EVENT_OPTIONS = [
  'Wedding',
  'Reception',
  'Engagement',
  'Birthday',
  'Anniversary',
  'Corporate Event',
  'Family Function',
  'Room Booking',
  'Other',
];

export const ENQUIRY_VENUE_OPTIONS = [
  'Grand Banquet Hall',
  'Premium Celebration Hall',
  'Wedding Reception Space',
  'Intimate Gathering Space',
  'Corporate Event Space',
  'Deluxe Room',
  'Premium Room',
  'Luxury Suite',
  'To be discussed',
];
