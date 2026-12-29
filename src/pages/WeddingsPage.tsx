import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND, PROMO_BANNERS, WEDDING_EVENTS } from '../config/siteConfig';
import type { EnquiryPrefill, RouteId } from '../types';
import { BrandImage } from '../components/BrandImage';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

interface WeddingsPageProps {
  onNavigate: (route: RouteId, prefill?: EnquiryPrefill) => void;
}

export const WeddingsPage: React.FC<WeddingsPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageHero
        eyebrow="Weddings & Events"
        title="Make Your Special Day Memorable"
        description={`Weddings, receptions, engagements, birthdays, and all family functions at ${BRAND.fullName}.`}
        mediaKey="receptionStage"
        mediaAlt={`Wedding reception stage at ${BRAND.fullName} (sample photo)`}
      />

      {/* 4 Branded Visual Banners */}
      <section className="bg-[#2C2622] text-[#F7F3EC] py-20 lg:py-24">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-xs tracking-[0.2em] uppercase text-[#DBC49C]">
              Popular Functions
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.8rem)] text-[#F7F3EC]">
              Celebrations at {BRAND.shortName}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                    imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
                    overlayClassName="absolute inset-0 bg-gradient-to-t from-[#1B1714]/92 via-[#2C2622]/52 to-[#1B1714]/24"
                  />
                </div>
                <div className="relative z-10 p-5 sm:p-7 lg:p-9 flex flex-col justify-end">
                  <p className="text-[11px] tracking-[0.24em] uppercase text-[#DBC49C]">
                    {BRAND.fullName}
                  </p>
                  <h3 className="mt-2 font-display text-2xl sm:text-[26px] text-[#F7F3EC]">
                    {banner.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#F7F3EC]/80 max-w-md leading-relaxed">
                    {banner.subtitle}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('booking', { eventType: banner.eventType })}
                    className="mt-5 inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase font-medium text-[#DBC49C] hover:text-[#F7F3EC] transition-colors cursor-pointer self-start"
                  >
                    <span>Plan This Event</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Complete list of 10 wedding & event formats */}
      <section className="bg-[#F7F3EC] py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-14">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C8AD82]">All Event Types</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.8rem)] text-[#2C2622]">
              Every Family Function Under One Roof
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#2C2622]/12 bg-[#FFFFFF]">
            {WEDDING_EVENTS.map((evt) => (
              <div
                key={evt.id}
                className="p-6 sm:p-8 lg:p-9 border-r border-b border-[#2C2622]/12 flex flex-col justify-between gap-5"
              >
                <div>
                  <p className="text-xs text-[#C8AD82]">
                    <span className="tabular-nums">{evt.index}.</span>{' '}
                    <span aria-hidden="true">·</span> {evt.category}
                  </p>
                  <h3 className="mt-2 font-display text-2xl text-[#2C2622]">{evt.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#25201D]/75">
                    {evt.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const idMap: Record<string, string> = {
                      'wedding-celebrations': 'Wedding',
                      'grand-receptions': 'Reception',
                      'engagement-ceremonies': 'Engagement',
                      'ring-ceremonies': 'Engagement',
                      'haldi-functions': 'Wedding',
                      'mehendi-functions': 'Wedding',
                      'anniversary-celebrations': 'Anniversary',
                      'birthday-parties': 'Birthday',
                      'family-gatherings': 'Family Function',
                      'pre-wedding-events': 'Wedding',
                    };
                    onNavigate('booking', { eventType: idMap[evt.id] || 'Other' });
                  }}
                  className="text-xs tracking-[0.14em] uppercase font-medium text-[#5C4E43] hover:text-[#C8AD82] transition-colors cursor-pointer self-start"
                >
                  Book / Ask for {evt.title} →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
