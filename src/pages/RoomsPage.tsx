import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { BRAND, CONTACT_INFO, ROOM_CATEGORIES } from '../config/siteConfig';
import type { EnquiryPrefill, RouteId } from '../types';
import { BrandImage } from '../components/BrandImage';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

interface RoomsPageProps {
  onNavigate: (route: RouteId, prefill?: EnquiryPrefill) => void;
}

export const RoomsPage: React.FC<RoomsPageProps> = ({ onNavigate }) => {
  const [expandedId, setExpandedId] = useState<string | null>(ROOM_CATEGORIES[0].id);

  return (
    <div>
      <PageHero
        eyebrow="Hotel Rooms"
        title="Clean & Comfortable Rooms for Guests"
        description={`Choose from three room types for your family, wedding guests, or stay at ${BRAND.fullName}.`}
        mediaKey="luxurySuite"
        mediaAlt={`Luxury hotel room at ${BRAND.fullName} (sample photo)`}
      />

      <section className="bg-[#F7F3EC] py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-10 space-y-14">
          {ROOM_CATEGORIES.map((room, idx) => {
            const isExpanded = expandedId === room.id;
            const reverse = idx % 2 === 1;
            return (
              <Reveal
                key={room.id}
                className="bg-[#FFFFFF] border border-[#2C2622]/10 grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div
                  className={`lg:col-span-6 overflow-hidden min-h-[300px] lg:min-h-[420px] ${
                    reverse ? 'lg:order-2' : ''
                  }`}
                >
                  <BrandImage
                    mediaKey={room.imageKey}
                    alt={room.imageAlt}
                    objectPosition={room.imagePosition}
                    className="w-full h-full"
                    imgClassName="transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>

                <div
                  className={`lg:col-span-6 p-6 sm:p-8 lg:p-11 flex flex-col justify-between min-w-0 ${
                    reverse ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    <p className="text-xs tracking-[0.16em] uppercase text-[#C8AD82]">
                      <span className="tabular-nums">{room.index}.</span> Room Type
                    </p>
                    <h2 className="mt-2 font-display text-3xl text-[#2C2622]">{room.title}</h2>
                    <p className="mt-4 text-[15px] leading-relaxed text-[#25201D]/78">
                      {room.description}
                    </p>

                    <div className="mt-6 pt-5 border-t border-[#2C2622]/10">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : room.id)}
                        className="text-xs tracking-[0.14em] uppercase font-medium text-[#5C4E43] hover:text-[#C8AD82] transition-colors cursor-pointer"
                      >
                        {isExpanded ? 'Hide Room Details −' : 'View Room Details +'}
                      </button>

                      {isExpanded ? (
                        <ul className="mt-4 space-y-2.5 text-sm text-[#25201D]/78">
                          {room.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <Check
                                className="w-4 h-4 text-[#C8AD82] shrink-0 mt-0.5"
                                strokeWidth={1.6}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#2C2622]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#25201D]/60 max-w-xs">{room.availabilityNote}</p>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('booking', {
                          eventType: 'Room Booking',
                          preferredVenue: room.title,
                        })
                      }
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#C8AD82] text-[#2C2622] text-xs tracking-[0.14em] uppercase font-semibold hover:bg-[#DBC49C] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Book / Ask for Room</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}

          <p className="text-xs text-[#25201D]/60 text-center max-w-2xl mx-auto">
            These are sample room photos for {BRAND.fullName}. WhatsApp us on{' '}
            {CONTACT_INFO.whatsapp} or call {CONTACT_INFO.alternatePhone} for real room photos,
            rates, and free dates.
          </p>
        </div>
      </section>
    </div>
  );
};
