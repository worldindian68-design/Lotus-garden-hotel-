import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND, DINING_CONCEPTS, FACILITIES, KEY_HOTEL_FACILITIES } from '../config/siteConfig';
import type { EnquiryPrefill, FacilityItem, RouteId } from '../types';
import { FacilityIcon } from '../components/FacilityIcon';
import { PageHero } from '../components/PageHero';

interface FacilitiesPageProps {
  onNavigate: (route: RouteId, prefill?: EnquiryPrefill) => void;
}

const GROUPS: Array<'All' | FacilityItem['group']> = [
  'All',
  'Venue & Events',
  'Hospitality & Comfort',
  'Media & Coordination',
];

export const FacilitiesPage: React.FC<FacilitiesPageProps> = ({ onNavigate }) => {
  const [activeGroup, setActiveGroup] = useState<'All' | FacilityItem['group']>('All');

  const filtered =
    activeGroup === 'All'
      ? FACILITIES
      : FACILITIES.filter((item) => item.group === activeGroup);

  return (
    <div>
      <PageHero
        eyebrow="Facilities & Services"
        title="All Services Available for Your Event"
        description={`See the hall, food, room, decoration, and event services we can arrange at ${BRAND.fullName}.`}
        mediaKey="diningTable"
        mediaAlt={`Dining table setup at ${BRAND.fullName} (sample photo)`}
      />

      <section className="bg-[#FFFFFF] py-20 lg:py-24 border-b border-[#2C2622]/8">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C8AD82]">Hotel Facilities</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.6rem)] text-[#2C2622]">
              Essential Comforts for Every Guest
            </h2>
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
        </div>
      </section>

      <section className="bg-[#F7F3EC] py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-8">
            <p className="text-xs tracking-[0.2em] uppercase text-[#8F7C6D]">
              More Event &amp; Venue Services
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,2.8vw,2.4rem)] text-[#2C2622]">
              Decoration, Media &amp; Event Planning
            </h2>
          </div>
          {/* Interactive group filter tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-12 border-b border-[#2C2622]/12 pb-5">
            {GROUPS.map((group) => {
              const active = activeGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setActiveGroup(group)}
                  className={`px-4 py-2 text-xs tracking-[0.1em] uppercase font-medium transition-colors cursor-pointer whitespace-nowrap min-h-[40px] ${
                    active
                      ? 'bg-[#2C2622] text-[#DBC49C]'
                      : 'bg-transparent text-[#25201D]/75 hover:text-[#2C2622] hover:bg-[#E8DFD2]'
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#2C2622]/12 bg-[#FFFFFF]">
            {filtered.map((facility) => (
              <div
                key={facility.id}
                className="p-6 sm:p-8 border-r border-b border-[#2C2622]/12 flex flex-col justify-between gap-4 hover:bg-[#F7F3EC]/65 transition-colors"
              >
                <div>
                  <FacilityIcon name={facility.iconName} className="w-6 h-6 text-[#C8AD82]" />
                  <h2 className="mt-5 font-display text-2xl text-[#2C2622]">{facility.title}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#25201D]/75">
                    {facility.description}
                  </p>
                </div>
                <p className="text-[11px] tracking-[0.12em] uppercase text-[#5C4E43]/70 pt-3 border-t border-[#2C2622]/8">
                  {facility.group} · Confirmed on call
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-[#25201D]/60">
            All services above are confirmed directly with {BRAND.fullName} when you book.
          </p>
        </div>
      </section>

      {/* Dining highlight band */}
      <section className="bg-[#2C2622] text-[#F7F3EC] py-20 lg:py-24">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.2em] uppercase text-[#DBC49C]">Food &amp; Dining</p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.7rem)] text-[#F7F3EC]">
                Good Food for Every Function
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('booking')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#C8AD82] text-[#2C2622] text-xs tracking-[0.14em] uppercase font-semibold hover:bg-[#DBC49C] transition-colors cursor-pointer self-start md:self-auto"
            >
              <span>Ask About Food &amp; Menu</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 sm:gap-6">
            {DINING_CONCEPTS.map((item) => (
              <div
                key={item.index}
                className="p-6 bg-[#5C4E43]/55 border border-[#C8AD82]/20 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-[#C8AD82] tabular-nums">{item.index}.</p>
                  <h3 className="mt-2 font-display text-lg text-[#F7F3EC]">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#F7F3EC]/75">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
