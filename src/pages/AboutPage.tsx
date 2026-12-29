import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND, CONTACT_INFO, WELCOME_PARAGRAPHS } from '../config/siteConfig';
import type { EnquiryPrefill, RouteId } from '../types';
import { BrandImage } from '../components/BrandImage';
import { LotusLogo } from '../components/LotusLogo';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

interface AboutPageProps {
  onNavigate: (route: RouteId, prefill?: EnquiryPrefill) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageHero
        eyebrow="About Us"
        title="A Warm Place for Every Celebration"
        description={`Clean hotel rooms, spacious banquet halls, and friendly service at ${BRAND.fullName}.`}
        mediaKey="hotelLobby"
        mediaAlt={`Lobby of ${BRAND.fullName} (sample photo)`}
      />

      {/* Editorial split */}
      <section className="bg-[#F7F3EC] py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <Reveal className="lg:col-span-6">
            <div className="h-full min-h-[340px] lg:min-h-[480px] overflow-hidden">
              <BrandImage
                mediaKey="gardenCourtyard"
                alt={`Courtyard garden pavilion at ${BRAND.fullName} (demo imagery)`}
                className="w-full h-full"
              />
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C8AD82]">About Us</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.8rem)] leading-[1.16] text-[#2C2622]">
              Welcome to {BRAND.shortName}
            </h2>
            <div className="mt-5 space-y-4 text-[15px] leading-[1.8] text-[#25201D]/80">
              {WELCOME_PARAGRAPHS.map((paragraph, idx) => (
                <p key={idx} className={idx === WELCOME_PARAGRAPHS.length - 1 ? 'font-medium text-[#2C2622]' : ''}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#2C2622]/12 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="font-display text-lg text-[#2C2622]">Spacious Halls</h3>
                <p className="mt-1.5 text-sm text-[#25201D]/70 leading-relaxed">
                  Clean indoor halls and garden space arranged according to your function.
                </p>
              </div>
              <div>
                <h3 className="font-display text-lg text-[#2C2622]">Comfortable Rooms</h3>
                <p className="mt-1.5 text-sm text-[#25201D]/70 leading-relaxed">
                  Peaceful AC &amp; non-AC rooms for families, business travelers, and guests.
                </p>
              </div>
              <div className="sm:col-span-2 pt-2">
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#8F7C6D] font-medium">
                  Our Location
                </p>
                <p className="mt-1 text-sm text-[#2C2622] leading-relaxed">
                  {CONTACT_INFO.fullAddress}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Hospitality Pillars */}
      <section className="bg-[#FFFFFF] py-20 lg:py-24 border-t border-[#2C2622]/8">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C8AD82]">
              Why Choose Us
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.6rem)] text-[#2C2622]">
              Warm Welcome, Easy Planning &amp; Clear Information
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                idx: '01',
                title: 'Neat & Clean Look',
                copy: 'Soft lighting, warm colours, and clean halls so every wedding and family party looks nice.',
              },
              {
                idx: '02',
                title: 'Flexible Setup',
                copy: 'Seating, stage, flower decoration, food, and room stays are arranged as per your need.',
              },
              {
                idx: '03',
                title: 'Honest Details',
                copy: 'We do not show fake prices, fake ratings, or wrong promises. Ask us directly for exact details.',
              },
            ].map((item) => (
              <div key={item.idx} className="p-8 bg-[#F7F3EC] border border-[#2C2622]/10">
                <p className="text-xs text-[#C8AD82] tabular-nums">{item.idx}.</p>
                <h3 className="mt-3 font-display text-2xl text-[#2C2622]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#25201D]/75">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Identity & Logo Variants Showcase */}
      <section className="bg-[#E8DFD2] py-20 lg:py-24 border-t border-[#2C2622]/8">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C8AD82]">Our Logo &amp; Colours</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.6rem)] text-[#2C2622]">
              Official Logo &amp; Brand Colours
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div className="p-6 sm:p-10 lg:p-12 bg-[#2C2622] flex flex-col items-center justify-center text-center min-h-[200px] sm:min-h-[240px] min-w-0 overflow-hidden">
              <LotusLogo variant="stacked" tone="light" />
              <p className="mt-5 sm:mt-6 text-[11px] tracking-[0.16em] uppercase text-[#DBC49C]/75">
                Primary Stacked Emblem · Architectural Umber
              </p>
            </div>
            <div className="p-6 sm:p-10 lg:p-12 bg-[#F7F3EC] border border-[#2C2622]/12 flex flex-col items-center justify-center text-center min-h-[200px] sm:min-h-[240px] min-w-0 overflow-hidden">
              <LotusLogo variant="stacked" tone="dark" />
              <p className="mt-5 sm:mt-6 text-[11px] tracking-[0.16em] uppercase text-[#5C4E43]/75">
                Alternate Stacked Emblem · Ivory Ground
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {[
              { name: 'Dark Architectural Umber', hex: '#2C2622', lightText: true },
              { name: 'Dusty Taupe', hex: '#8F7C6D', lightText: true },
              { name: 'Champagne', hex: '#C8AD82', lightText: false },
              { name: 'Warm Ivory', hex: '#F7F3EC', lightText: false },
              { name: 'Warm Beige', hex: '#E8DFD2', lightText: false },
            ].map((swatch) => (
              <div
                key={swatch.hex}
                style={{ backgroundColor: swatch.hex }}
                className={`p-5 min-h-[112px] flex flex-col justify-end border border-[#2C2622]/12 ${
                  swatch.lightText ? 'text-[#F7F3EC]' : 'text-[#2C2622]'
                }`}
              >
                <p className="text-xs font-medium">{swatch.name}</p>
                <p className="text-[11px] opacity-80 tabular-nums mt-0.5">{swatch.hex}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('banquet-halls')}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#2C2622] text-[#F7F3EC] text-xs tracking-[0.14em] uppercase font-medium hover:bg-[#5C4E43] transition-colors cursor-pointer"
            >
              <span>See Banquet Halls</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('booking')}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#C8AD82] text-[#2C2622] text-xs tracking-[0.14em] uppercase font-semibold hover:bg-[#DBC49C] transition-colors cursor-pointer"
            >
              <span>Book Your Event</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
