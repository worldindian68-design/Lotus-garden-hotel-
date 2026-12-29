import React, { useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { BRAND, VENUE_CATEGORIES } from '../config/siteConfig';
import type { EnquiryPrefill, RouteId, VenueCategory } from '../types';
import { BrandImage } from '../components/BrandImage';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

interface BanquetHallsPageProps {
  onNavigate: (route: RouteId, prefill?: EnquiryPrefill) => void;
}

export const BanquetHallsPage: React.FC<BanquetHallsPageProps> = ({ onNavigate }) => {
  const [selectedVenue, setSelectedVenue] = useState<VenueCategory | null>(null);

  return (
    <div>
      <PageHero
        eyebrow="Banquet Halls"
        title="Halls for Weddings, Parties & Functions"
        description={`See our indoor halls and event spaces at ${BRAND.fullName}. Seating and decoration are planned as per your guest count.`}
        mediaKey="heroBanquet"
        mediaAlt={`Grand banquet hall at ${BRAND.fullName} (sample photo)`}
      />

      <section className="bg-[#F7F3EC] py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-10 space-y-10">
          {VENUE_CATEGORIES.map((venue, idx) => (
            <Reveal
              key={venue.id}
              className="bg-[#FFFFFF] border border-[#2C2622]/10 grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div
                className={`lg:col-span-6 overflow-hidden min-h-[290px] lg:min-h-[400px] ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <BrandImage
                  mediaKey={venue.imageKey}
                  alt={venue.imageAlt}
                  objectPosition={venue.imagePosition}
                  className="w-full h-full"
                  imgClassName="transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>

              <div
                className={`lg:col-span-6 p-6 sm:p-8 lg:p-11 flex flex-col justify-between min-w-0 ${
                  idx % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <div>
                  <p className="text-xs tracking-[0.14em] uppercase text-[#C8AD82]">
                    <span className="tabular-nums">{venue.index}.</span>{' '}
                    <span aria-hidden="true">·</span> {venue.subtitle}
                  </p>
                  <h2 className="mt-2 font-display text-3xl text-[#2C2622]">{venue.title}</h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#25201D]/78">
                    {venue.description}
                  </p>
                  <p className="mt-5 text-xs text-[#5C4E43]">
                    Capacity: <span className="font-medium">{venue.capacityLabel}</span> ·{' '}
                    {venue.configurationNote}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#2C2622]/10 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedVenue(venue)}
                    className="inline-flex items-center justify-center px-6 py-3 border border-[#2C2622]/30 text-[#2C2622] text-xs tracking-[0.14em] uppercase font-medium hover:border-[#C8AD82] hover:text-[#5C4E43] transition-colors cursor-pointer"
                  >
                    View Details
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('booking', {
                        eventType: venue.enquiryEventType,
                        preferredVenue: venue.title,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#C8AD82] text-[#2C2622] text-xs tracking-[0.14em] uppercase font-semibold hover:bg-[#DBC49C] transition-colors cursor-pointer"
                  >
                    <span>Book / Ask</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Venue Detail Modal */}
      {selectedVenue ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedVenue.title} details`}
          className="fixed inset-0 z-50 bg-[#1B1714]/82 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedVenue(null)}
        >
          <div
            className="bg-[#FFFFFF] max-w-2xl w-full max-h-[90svh] overflow-y-auto overscroll-contain border border-[#C8AD82]/40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9]">
              <BrandImage
                mediaKey={selectedVenue.imageKey}
                alt={selectedVenue.imageAlt}
                className="w-full h-full"
              />
              <button
                type="button"
                onClick={() => setSelectedVenue(null)}
                aria-label="Close venue details"
                className="absolute top-4 right-4 w-10 h-10 bg-[#2C2622]/90 text-[#F7F3EC] border border-[#C8AD82]/40 inline-flex items-center justify-center hover:text-[#DBC49C] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </div>

            <div className="p-5 sm:p-7 lg:p-9">
              <p className="text-xs tracking-[0.14em] uppercase text-[#C8AD82]">
                {BRAND.shortName} · {selectedVenue.subtitle}
              </p>
              <h3 className="mt-2 font-display text-3xl text-[#2C2622]">{selectedVenue.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#25201D]/78">
                {selectedVenue.description}
              </p>

              <div className="mt-6 pt-5 border-t border-[#2C2622]/12">
                <p className="text-xs tracking-[0.14em] uppercase text-[#5C4E43] mb-3">
                  What You Can Arrange
                </p>
                <ul className="space-y-2.5 text-sm text-[#25201D]/80">
                  {selectedVenue.configurableFeatures.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[#C8AD82] shrink-0 mt-0.5"
                        strokeWidth={1.6}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#2C2622]/12">
                <span className="text-xs text-[#25201D]/60">
                  Capacity: {selectedVenue.capacityLabel}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const venue = selectedVenue;
                    setSelectedVenue(null);
                    onNavigate('booking', {
                      eventType: venue.enquiryEventType,
                      preferredVenue: venue.title,
                    });
                  }}
                  className="px-6 py-3 bg-[#C8AD82] text-[#2C2622] text-xs tracking-[0.14em] uppercase font-semibold hover:bg-[#DBC49C] transition-colors cursor-pointer"
                >
                  Book / Ask About This Hall
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
