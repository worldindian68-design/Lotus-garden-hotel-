export type RouteId =
  | 'home'
  | 'about'
  | 'rooms'
  | 'banquet-halls'
  | 'weddings'
  | 'facilities'
  | 'gallery'
  | 'booking'
  | 'queries'
  | 'contact'
  | 'enquire'
  | 'privacy'
  | 'terms'
  | 'booking-policy'
  | 'cancellation-policy'
  | 'disclaimer'
  | 'security-safety';

export interface VenueCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  imageKey: MediaKey;
  imageAlt: string;
  imagePosition?: string;
  capacityLabel: string;
  configurationNote: string;
  configurableFeatures: string[];
  enquiryEventType: string;
}

export interface RoomCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  imageKey: MediaKey;
  imageAlt: string;
  imagePosition?: string;
  highlights: string[];
  availabilityNote: string;
}

export interface WeddingEventItem {
  id: string;
  index: string;
  title: string;
  description: string;
  category: 'Ceremony' | 'Reception' | 'Celebration' | 'Gathering';
}

export interface PromoBannerItem {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  imageKey: MediaKey;
  imageAlt: string;
  imagePosition?: string;
  eventType: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | 'Building2'
    | 'Flower2'
    | 'CalendarHeart'
    | 'UtensilsCrossed'
    | 'Wine'
    | 'BedDouble'
    | 'Car'
    | 'Wind'
    | 'Sparkles'
    | 'Briefcase'
    | 'Cake'
    | 'Users'
    | 'Camera'
    | 'Video'
    | 'Snowflake'
    | 'Fan'
    | 'Zap'
    | 'HeartHandshake'
    | 'Wifi';
  group: 'Venue & Events' | 'Hospitality & Comfort' | 'Media & Coordination';
}

export type GalleryCategory =
  | 'All'
  | 'Hotel Interiors'
  | 'Banquet Halls'
  | 'Weddings'
  | 'Receptions'
  | 'Decorations'
  | 'Birthday Parties'
  | 'Dining'
  | 'Celebrations';

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  imageKey: MediaKey;
  imageAlt: string;
  imagePosition?: string;
  aspectClass: string;
}

export type MediaKey =
  | 'heroBanquet'
  | 'hotelLobby'
  | 'receptionStage'
  | 'luxurySuite'
  | 'diningTable'
  | 'gardenCourtyard';

export interface EnquiryPrefill {
  eventType?: string;
  preferredVenue?: string;
}
