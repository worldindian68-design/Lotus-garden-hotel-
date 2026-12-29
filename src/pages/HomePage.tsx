import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import {
  BOOKING_CTA_TEXT,
  BRAND,
  CONTACT_INFO,
  DINING_CONCEPTS,
  GALLERY_ITEMS,
  KEY_HOTEL_FACILITIES,
  PROMO_BANNERS,
  ROOM_CATEGORIES,
  TESTIMONIAL_PLACEHOLDERS,
  VENUE_CATEGORIES,
  WEDDING_EVENTS,
  WELCOME_PARAGRAPHS,
} from '../config/siteConfig';
import type { EnquiryPrefill, RouteId } from '../types';
import { BrandImage } from '../components/BrandImage';
import { EnquiryForm } from '../components/EnquiryForm';
import { FacilityIcon } from '../components/FacilityIcon';
import { Lightbox } from '../components/Lightbox';
import { LocationMap } from '../components/LocationMap';
import { LotusEmblem, LotusHorizontalLockup } from '../components/LotusLogo';
import { Reveal } from '../components/Reveal';

interface HomePageProps {
  onNavigate: (route: RouteId, prefill?: EnquiryPrefill) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeDiningIdx, setActiveDiningIdx] = useState<number>(0);
  const previewGallery = GALLERY_ITEMS.slice(0, 6);

  return (
    <div>
      {/* 01. FULL-SCREEN OPENING HERO */}
      <section className="relative min-h-[92svh] lg:min-h-[100svh] flex flex-col justify-between items-center bg-[#241F1B] text-[#F7F3EC] overflow-hidden">
        <div className="absolute inset-0">
          <BrandImage
            mediaKey="heroBanquet"
            alt={`Grand banquet hall interior prepared for a wedding celebration at ${BRAND.fullName}`}
            priority
            className="w-full h-full"
            imgClassName="scale-[1.02]"
            overlayClassName="absolute inset-0 bg-gradient-to-b from-[#1B1613]/78 via-[#261F1B]/64 to-[#1A1512]/88"
          />
          {/* Subtle warm champagne illumination behind the official logo artwork */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_42%_at_50%_40%,rgba(232,216,192,0.16),transparent_72%)]"
          />
        </div>

        <div className="relative z-10 flex-1 w-full max-w-[1020px] mx-auto px-4 sm:px-8 pt-24 sm:pt-28 pb-10 flex flex-col items-center justify-center text-center">
          <div className="animate-fade-up flex flex-col items-center w-full min-w-0">
            <LotusHorizontalLockup size="hero" />
            <div className="flex items-center gap-3 my-6 sm:my-7 animate-gold-line">
              <span className="w-10 sm:w-16 h-px bg-[#C8AD82]/75" aria-hidden="true" />
              <span className="w-1.5 h-1.5 rotate-45 bg-[#C98E8A]/90" aria-hidden="true" />
              <span className="w-12 sm:w-16 h-px bg-[#C8AD82]/75" aria-hidden="true" />
            </div>
          </div>

          <h1
            className="animate-fade-up font-display text-[clamp(2.35rem,5.4vw,4.5rem)] leading-[1.08] font-medium tracking-[0.08em] uppercase text-[#F7F3EC]"
            style={{ animationDelay: '90ms' }}
          >
            Opening Soon
          </h1>

          <p
            className="animate-fade-up mt-3 font-display text-[clamp(1.05rem,2vw,1.45rem)] tracking-[0.16em] uppercase text-[#DBC49C]"
            style={{ animationDelay: '150ms' }}
          >
            {BRAND.fullName}
          </p>

          <p
            className="animate-fade-up mt-5 text-[15px] sm:text-[16px] leading-relaxed text-[#E8DFD2]/90 max-w-xl"
            style={{ animationDelay: '210ms' }}
          >
            {BRAND.heroDescription}
          </p>

          <div
            className="animate-fade-up mt-9 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5 w-full sm:w-auto"
            style={{ animationDelay: '270ms' }}
          >
            <button
              type="button"
              onClick={() => onNavigate('booking')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#C8AD82] text-[#241F1B] text-xs tracking-[0.14em] font-semibold uppercase hover:bg-[#DBC49C] transition-colors cursor-pointer min-h-[48px] whitespace-nowrap"
            >
              <span>Book Your Event</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('queries')}
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-4 border border-[#DBC49C]/75 text-[#F7F3EC] text-xs tracking-[0.14em] font-medium uppercase hover:bg-[#3D352F]/75 hover:border-[#DBC49C] transition-colors cursor-pointer min-h-[48px] whitespace-nowrap"
            >
              Ask a Question
            </button>
            <button
              type="button"
              onClick={() => onNavigate('banquet-halls')}
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-4 text-[#DBC49C] text-xs tracking-[0.14em] font-medium uppercase hover:text-[#F7F3EC] transition-colors cursor-pointer min-h-[48px] whitespace-nowrap"
            >
              See Halls →
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            const el = document.getElementById('about-preview');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          aria-label="Scroll down to read more"
          className="relative z-10 mb-6 sm:mb-7 flex flex-col items-center gap-1.5 text-[#DBC49C]/85 hover:text-[#F7F3EC] transition-colors cursor-pointer shrink-0"
        >
          <span className="text-[10px] tracking-[0.22em] uppercase">Scroll Down</span>
          <ChevronDown className="w-4 h-4 animate-scroll-cue" strokeWidth={1.5} />
        </button>
      </section>

      {/* 02. ABOUT EDITORIAL SPLIT */}
      <section id="about-preview" className="bg-[#F7F3EC] py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <Reveal className="lg:col-span-6">
              <div className="h-full min-h-[340px] lg:min-h-[520px] overflow-hidden group">
                <BrandImage
                  mediaKey="hotelLobby"
                  alt={`Architectural lobby interior of ${BRAND.fullName} (demo imagery)`}
                  className="w-full h-full"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs tracking-[0.2em] uppercase text-[#C8AD82]">
                About {BRAND.shortName}
              </p>
              <div className="w-12 h-px bg-[#C8AD82] my-5" />
              <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.16] text-[#2C2622]">
                Welcome to {BRAND.shortName}
              </h2>
              <div className="mt-6 space-y-4 text-[15px] sm:text-base leading-[1.75] text-[#25201D]/80 max-w-xl">
                {WELCOME_PARAGRAPHS.map((paragraph, idx) => (
                  <p key={idx} className={idx === WELCOME_PARAGRAPHS.length - 1 ? 'font-medium text-[#2C2622]' : ''}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-[#2C2622]/12 grid grid-cols-2 sm:grid-cols-3 gap-6 text-sm">
                <div>
                  <p className="font-display text-lg text-[#2C2622]">Friendly Service</p>
                  <p className="mt-1 text-xs text-[#25201D]/65 leading-relaxed">
                    Warm welcome for every guest
                  </p>
                </div>
                <div>
                  <p className="font-display text-lg text-[#2C2622]">Celebrations</p>
                  <p className="mt-1 text-xs text-[#25201D]/65 leading-relaxed">
                    Weddings, receptions &amp; parties
                  </p>
                </div>
                <div>
                  <p className="font-display text-lg text-[#2C2622]">Clean Rooms</p>
                  <p className="mt-1 text-xs text-[#25201D]/65 leading-relaxed">
                    Comfortable stay for families
                  </p>
                </div>
              </div>

              <div className="mt-9">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2.5 text-xs tracking-[0.16em] font-semibold uppercase text-[#2C2622] border-b border-[#C8AD82] pb-1.5 hover:text-[#5C4E43] hover:border-[#2C2622] transition-colors cursor-pointer"
                >
                  <span>Know More About Us</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03. BANQUET HALLS SHOWCASE */}
      <section className="bg-[#FFFFFF] py-20 lg:py-28 border-t border-[#2C2622]/8">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.2em] uppercase text-[#C8AD82]">
                Banquet Halls
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.15] text-[#2C2622]">
                Halls for Big &amp; Small Functions
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('banquet-halls')}
              className="inline-flex items-center gap-2 text-xs tracking-[0.14em] font-semibold uppercase text-[#2C2622] border-b border-[#C8AD82] pb-1.5 hover:text-[#5C4E43] transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              <span>See All 5 Halls</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Lead featured banquet */}
            <Reveal className="lg:col-span-7 flex flex-col group bg-[#F7F3EC] border border-[#2C2622]/10">
              <div className="overflow-hidden aspect-[16/10]">
                <BrandImage
                  mediaKey={VENUE_CATEGORIES[0].imageKey}
                  alt={VENUE_CATEGORIES[0].imageAlt}
                  className="w-full h-full"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5 sm:p-7 lg:p-9 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-xs text-[#C8AD82] tracking-[0.1em]">
                    <span className="tabular-nums">{VENUE_CATEGORIES[0].index}.</span>{' '}
                    <span aria-hidden="true">·</span> {VENUE_CATEGORIES[0].subtitle}
                  </p>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl text-[#2C2622]">
                    {VENUE_CATEGORIES[0].title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#25201D]/75 max-w-xl">
                    {VENUE_CATEGORIES[0].description}
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-[#2C2622]/10 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#5C4E43]">
                    Capacity: {VENUE_CATEGORIES[0].capacityLabel}
                  </span>
                  <div className="flex items-center gap-5">
                    <button
                      type="button"
                      onClick={() => onNavigate('banquet-halls')}
                      className="text-xs tracking-[0.12em] uppercase text-[#2C2622] font-medium hover:text-[#C8AD82] transition-colors cursor-pointer"
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('booking', {
                          eventType: VENUE_CATEGORIES[0].enquiryEventType,
                          preferredVenue: VENUE_CATEGORIES[0].title,
                        })
                      }
                      className="px-4 py-2 bg-[#2C2622] text-[#F7F3EC] text-[11px] tracking-[0.12em] uppercase font-medium hover:bg-[#5C4E43] transition-colors cursor-pointer"
                    >
                      Book / Ask
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Two stacked secondary banquets */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              {[VENUE_CATEGORIES[2], VENUE_CATEGORIES[1]].map((venue, idx) => (
                <Reveal
                  key={venue.id}
                  delayMs={(idx + 1) * 90}
                  className="flex flex-col flex-1 group bg-[#F7F3EC] border border-[#2C2622]/10"
                >
                  <div className="overflow-hidden aspect-[16/9]">
                    <BrandImage
                      mediaKey={venue.imageKey}
                      alt={venue.imageAlt}
                      className="w-full h-full"
                      imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 flex flex-col justify-between flex-1">
                    <div>
                      <p className="text-xs text-[#C8AD82]">
                        <span className="tabular-nums">{venue.index}.</span>{' '}
                        <span aria-hidden="true">·</span> {venue.subtitle}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl sm:text-2xl text-[#2C2622]">
                        {venue.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#25201D]/75 leading-relaxed">
                        {venue.description}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#2C2622]/10 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-[#5C4E43]">{venue.capacityLabel}</span>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate('booking', {
                            eventType: venue.enquiryEventType,
                            preferredVenue: venue.title,
                          })
                        }
                        className="text-xs tracking-[0.12em] uppercase font-semibold text-[#2C2622] hover:text-[#C8AD82] transition-colors cursor-pointer"
                      >
                        Book / Ask →
                      </button>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04. WEDDINGS & 4 BRANDED PROMOTIONAL BANNERS (Deep Forest Green Band) */}
      <section className="bg-[#2C2622] text-[#F7F3EC] py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-14">
            <p className="text-xs tracking-[0.2em] uppercase text-[#DBC49C]">
              Weddings &amp; Celebrations
            </p>
            <div className="w-12 h-px bg-[#C8AD82] my-5" />
            <h2 className="font-display text-[clamp(2rem,3.5vw,3.1rem)] leading-[1.15] text-[#F7F3EC]">
              Make Your Special Day Memorable
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#F7F3EC]/78">
              From weddings and grand receptions to birthdays and family gatherings, we help make
              every function easy and joyful at {BRAND.fullName}.
            </p>
          </div>

          {/* 4 Branded Visual Promotional Banners */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            {PROMO_BANNERS.map((banner, idx) => (
              <Reveal
                key={banner.id}
                delayMs={idx * 70}
                className="group relative min-h-[260px] sm:min-h-0 sm:aspect-[16/10] overflow-hidden border border-[#C8AD82]/25 flex flex-col justify-end"
              >
                <div className="absolute inset-0">
                  <BrandImage
                    mediaKey={banner.imageKey}
                    alt={banner.imageAlt}
                    className="w-full h-full"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    overlayClassName="absolute inset-0 bg-gradient-to-t from-[#1B1714]/92 via-[#2C2622]/52 to-[#1B1714]/24"
                  />
                </div>
                <div className="relative z-10 p-5 sm:p-7 lg:p-9 flex flex-col justify-end">
                  <p className="text-[11px] tracking-[0.24em] uppercase text-[#DBC49C]">
                    {banner.eyebrow}
                  </p>
                  <h3 className="mt-2 font-display text-2xl sm:text-[26px] leading-snug text-[#F7F3EC]">
                    {banner.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#F7F3EC]/80 max-w-md leading-relaxed">
                    {banner.subtitle}
                  </p>
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => onNavigate('booking', { eventType: banner.eventType })}
                      className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase font-medium text-[#DBC49C] hover:text-[#F7F3EC] transition-colors cursor-pointer"
                    >
                      <span>Plan This Event</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Curated list of celebrations */}
          <div className="border-t border-[#C8AD82]/20 pt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-5 sm:gap-x-6 gap-y-4 text-sm text-[#F7F3EC]/85 flex-1">
              {WEDDING_EVENTS.map((evt) => (
                <div key={evt.id} className="leading-snug">
                  <span className="text-[11px] text-[#C8AD82] tabular-nums mr-1.5">
                    {evt.index}.
                  </span>
                  <span>{evt.title}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onNavigate('weddings')}
              className="shrink-0 inline-flex items-center justify-center px-7 py-3.5 bg-[#C8AD82] text-[#2C2622] text-xs tracking-[0.14em] font-semibold uppercase hover:bg-[#DBC49C] transition-colors cursor-pointer whitespace-nowrap"
            >
              Explore Events
            </button>
          </div>
        </div>
      </section>

      {/* 05. HOTEL ROOMS & STAY */}
      <section className="bg-[#F7F3EC] py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.2em] uppercase text-[#C8AD82]">
                Hotel Rooms
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.15] text-[#2C2622]">
                Clean &amp; Comfortable Rooms for Guests
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('rooms')}
              className="inline-flex items-center gap-2 text-xs tracking-[0.14em] font-semibold uppercase text-[#2C2622] border-b border-[#C8AD82] pb-1.5 hover:text-[#5C4E43] transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              <span>See All Rooms</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ROOM_CATEGORIES.map((room, idx) => (
              <Reveal
                key={room.id}
                delayMs={idx * 80}
                className="flex flex-col bg-[#FFFFFF] border border-[#2C2622]/10 group"
              >
                <div className="overflow-hidden aspect-[4/3]">
                  <BrandImage
                    mediaKey={room.imageKey}
                    alt={room.imageAlt}
                    objectPosition={room.imagePosition}
                    className="w-full h-full"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-7 flex flex-col flex-1 justify-between">
                  <div>
                    <p className="text-xs text-[#C8AD82] tabular-nums">{room.index}. Room Type</p>
                    <h3 className="mt-2 font-display text-2xl text-[#2C2622]">{room.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#25201D]/75">
                      {room.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-5 border-t border-[#2C2622]/10 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('rooms')}
                      className="text-xs tracking-[0.12em] uppercase font-medium text-[#2C2622] hover:text-[#C8AD82] transition-colors cursor-pointer"
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('booking', {
                          eventType: 'Room Booking',
                          preferredVenue: room.title,
                        })
                      }
                      className="text-xs tracking-[0.12em] uppercase font-semibold text-[#5C4E43] hover:text-[#C8AD82] transition-colors cursor-pointer"
                    >
                      Book / Ask →
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-xs text-[#25201D]/60">
            Note: Room photos shown above are sample images. WhatsApp us on{' '}
            {CONTACT_INFO.whatsapp} or call {CONTACT_INFO.alternatePhone} for real room details,
            prices, and free dates.
          </p>
        </div>
      </section>

      {/* 06. FOOD & DINING / INTERACTIVE MENU SECTION */}
      <section id="dining-menu" className="bg-[#E8DFD2] py-20 lg:py-28 border-t border-[#2C2622]/8">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-center order-2 lg:order-1">
              <p className="text-xs tracking-[0.2em] uppercase text-[#8F7C6D]">
                Food, Catering &amp; Event Menu
              </p>
              <div className="w-12 h-px bg-[#C8AD82] my-5" />
              <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.15] text-[#2C2622]">
                Good Food for Every Function
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#25201D]/78">
                Tap any option below to see how food and catering work at {BRAND.fullName}. For the
                full menu list and rates, message us on WhatsApp.
              </p>

              {/* Interactive Menu Concept Tabs */}
              <div
                role="tablist"
                aria-label="Food and event menu categories"
                className="mt-7 flex flex-wrap gap-2"
              >
                {DINING_CONCEPTS.map((item, idx) => {
                  const active = activeDiningIdx === idx;
                  return (
                    <button
                      key={item.index}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveDiningIdx(idx)}
                      className={`px-3.5 py-2 text-xs tracking-[0.06em] font-medium transition-colors cursor-pointer min-h-[38px] ${
                        active
                          ? 'bg-[#2C2622] text-[#DBC49C]'
                          : 'bg-[#F7F3EC] text-[#5C4E43] hover:bg-[#FFFFFF] hover:text-[#2C2622]'
                      }`}
                    >
                      {item.title}
                    </button>
                  );
                })}
              </div>

              {/* Active Menu Panel */}
              <div
                role="tabpanel"
                className="mt-5 p-6 bg-[#FFFFFF] border border-[#8F7C6D]/25"
              >
                <p className="text-xs text-[#C8AD82] tabular-nums">
                  {DINING_CONCEPTS[activeDiningIdx].index}. Dining Option
                </p>
                <h3 className="mt-1.5 font-display text-2xl text-[#2C2622]">
                  {DINING_CONCEPTS[activeDiningIdx].title}
                </h3>
                <p className="mt-2.5 text-sm text-[#25201D]/78 leading-relaxed">
                  {DINING_CONCEPTS[activeDiningIdx].description}
                </p>
                <p className="mt-4 pt-3 border-t border-[#8F7C6D]/18 text-xs text-[#7A685A]">
                  Menu items, veg/non-veg options, and plate prices are shared directly on call or
                  WhatsApp (no fixed rates shown online).
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, '').length === 10 ? '91' : ''}${CONTACT_INFO.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
                    `${BRAND.fullName}\nMENU ENQUIRY\n\nSelected Category: ${DINING_CONCEPTS[activeDiningIdx].title}\nPlease share the food menu and catering rates.`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#C8AD82] text-[#241F1B] text-xs tracking-[0.12em] uppercase font-semibold hover:bg-[#DBC49C] transition-colors min-h-[44px]"
                >
                  <span>Get Menu on WhatsApp</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('booking', { eventType: 'Wedding' })}
                  className="inline-flex items-center justify-center px-5 py-3 border border-[#2C2622]/35 text-[#2C2622] text-xs tracking-[0.12em] uppercase font-medium hover:border-[#2C2622] transition-colors cursor-pointer min-h-[44px]"
                >
                  Book With Food
                </button>
              </div>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-6 order-1 lg:order-2">
              <div className="h-full min-h-[340px] lg:min-h-[540px] overflow-hidden group">
                <BrandImage
                  mediaKey="diningTable"
                  alt={`Candlelit banquet dining arrangement at ${BRAND.fullName} (demo imagery)`}
                  className="w-full h-full"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 07. FACILITIES & SERVICES PREVIEW */}
      <section className="bg-[#FFFFFF] py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.2em] uppercase text-[#C8AD82]">
                Facilities &amp; Services
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.15] text-[#2C2622]">
                Helpful Services for Your Event
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('facilities')}
              className="inline-flex items-center gap-2 text-xs tracking-[0.14em] font-semibold uppercase text-[#2C2622] border-b border-[#C8AD82] pb-1.5 hover:text-[#5C4E43] transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              <span>See All 15 Services</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#2C2622]/12">
            {KEY_HOTEL_FACILITIES.map((facility) => (
              <div
                key={facility.id}
                className="p-5 sm:p-7 border-r border-b border-[#2C2622]/12 hover:bg-[#F7F3EC] transition-colors duration-200"
              >
                <FacilityIcon name={facility.iconName} className="w-6 h-6 text-[#C8AD82]" />
                <h3 className="mt-5 font-display text-xl text-[#2C2622]">{facility.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#25201D]/72">
                  {facility.description}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-[#25201D]/60">
            All services listed above can be confirmed with our team when you book.
          </p>
        </div>
      </section>

      {/* 08. SIGNATURE GALLERY PREVIEW */}
      <section className="bg-[#F7F3EC] py-20 lg:py-28 border-t border-[#2C2622]/8">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#C8AD82]">
                Photo Gallery
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.15] text-[#2C2622]">
                Photos of Halls, Rooms &amp; Events
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-2 text-xs tracking-[0.14em] font-semibold uppercase text-[#2C2622] border-b border-[#C8AD82] pb-1.5 hover:text-[#5C4E43] transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              <span>See All Photos</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {previewGallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative aspect-[4/3] overflow-hidden bg-[#2C2622] text-left cursor-pointer"
                aria-label={`View ${item.title} in full screen`}
              >
                <BrandImage
                  mediaKey={item.imageKey}
                  alt={item.imageAlt}
                  objectPosition={item.imagePosition}
                  className="w-full h-full"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  overlayClassName="absolute inset-0 bg-gradient-to-t from-[#1B1714]/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute bottom-0 inset-x-0 p-5">
                  <p className="text-[11px] tracking-[0.14em] uppercase text-[#DBC49C]">
                    {item.category}
                  </p>
                  <p className="mt-1 font-display text-lg text-[#F7F3EC]">{item.title}</p>
                </div>
              </button>
            ))}
          </div>
          <p className="mt-6 text-xs text-[#25201D]/60">
            These are sample photos showing our style. Real photos of the hotel and hall will be
            added here when ready.
          </p>
        </div>
      </section>

      {/* 09. NEUTRAL TESTIMONIAL PLACEHOLDERS */}
      <section className="bg-[#FFFFFF] py-20 lg:py-24 border-t border-[#2C2622]/8">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C8AD82]">Guest Reviews</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.16] text-[#2C2622]">
              Space for Real Guest Reviews
            </h2>
            <p className="mt-3 text-sm text-[#25201D]/70">
              We do not show fake names, star ratings, or made-up reviews. Real reviews from our
              guests will be added here.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {TESTIMONIAL_PLACEHOLDERS.map((slot) => (
              <div
                key={slot.id}
                className="p-6 sm:p-8 bg-[#F7F3EC] border border-[#2C2622]/12 flex flex-col justify-between min-h-[200px]"
              >
                <div>
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#C8AD82]">
                    {slot.slotLabel}
                  </p>
                  <h3 className="mt-3 font-display text-xl text-[#2C2622] leading-snug">
                    {slot.heading}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#25201D]/70">{slot.note}</p>
                </div>
                <p className="mt-6 pt-4 border-t border-[#2C2622]/10 text-xs text-[#5C4E43]/70">
                  {BRAND.shortName} · Reviews Coming Soon
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. LOCATION & INTERACTIVE GOOGLE MAP */}
      <LocationMap variant="section" />

      {/* 11. BOOKING ENQUIRY BAND */}
      <section className="bg-[#2C2622] text-[#F7F3EC] py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 min-w-0">
              <LotusEmblem className="w-11 h-9 mb-5" color="#C8AD82" />
              <p className="text-xs tracking-[0.2em] uppercase text-[#DBC49C]">Booking</p>
              <div className="w-12 h-px bg-[#C8AD82] my-5" />
              <h2 className="font-display text-[clamp(1.85rem,3.3vw,2.9rem)] leading-[1.15] text-[#F7F3EC]">
                Book Your Function in 4 Easy Steps
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#E8DFD2]/85">
                {BOOKING_CTA_TEXT} Fill in your event details, check them once, and send your
                message straight to {BRAND.fullName} on WhatsApp.
              </p>
              <div className="mt-5 pt-5 border-t border-[#C8AD82]/22 text-xs text-[#DBC49C] leading-relaxed space-y-1.5 break-words">
                <p>
                  WhatsApp Booking:{' '}
                  <a
                    href={`https://wa.me/91${CONTACT_INFO.whatsapp.replace(/\D/g, '').slice(-10)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-[#F7F3EC] tabular-nums"
                  >
                    {CONTACT_INFO.whatsapp}
                  </a>{' '}
                  · Alternate:{' '}
                  <a
                    href={`tel:+91${CONTACT_INFO.alternatePhone.replace(/\D/g, '').slice(-10)}`}
                    className="underline underline-offset-4 hover:text-[#F7F3EC] tabular-nums"
                  >
                    {CONTACT_INFO.alternatePhone}
                  </a>
                </p>
                <p>
                  Email:{' '}
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="underline underline-offset-4 hover:text-[#F7F3EC] break-all"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </p>
                <p className="text-[#E8DFD2]/80">Address: {CONTACT_INFO.fullAddress}</p>
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0">
              <EnquiryForm tone="dark" idPrefix="home-bk" />
            </div>
          </div>
        </div>
      </section>

      <Lightbox
        items={previewGallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={setLightboxIndex}
      />
    </div>
  );
};
