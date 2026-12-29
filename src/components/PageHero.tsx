import React from 'react';
import { BRAND } from '../config/siteConfig';
import type { MediaKey } from '../types';
import { BrandImage } from './BrandImage';
import { LotusEmblem } from './LotusLogo';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  mediaKey?: MediaKey;
  mediaAlt?: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  description,
  mediaKey,
  mediaAlt = BRAND.fullName,
}) => {
  return (
    <section className="relative bg-[#2C2622] text-[#F7F3EC] pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-24 overflow-hidden">
      {mediaKey ? (
        <div className="absolute inset-0">
          <BrandImage
            mediaKey={mediaKey}
            alt={mediaAlt}
            priority
            className="w-full h-full"
            overlayClassName="absolute inset-0 bg-gradient-to-b from-[#1F1A17]/82 via-[#2C2622]/74 to-[#2C2622]/94"
          />
        </div>
      ) : (
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#3D352F]/65 via-[#2C2622] to-[#211C19]"
          aria-hidden="true"
        />
      )}

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 text-center">
        <div className="flex flex-col items-center">
          <LotusEmblem className="w-11 h-8 mb-4 sm:mb-5 opacity-95" color="#DBC49C" />
          <p className="text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#DBC49C]">
            {eyebrow}
          </p>
          <div className="w-12 h-px bg-[#C8AD82]/75 my-4 sm:my-5 animate-gold-line" />
          <h1 className="font-display text-[clamp(1.75rem,3.8vw,3.35rem)] leading-[1.14] font-medium max-w-3xl text-[#F7F3EC] break-words">
            {title}
          </h1>
          <p className="mt-4 sm:mt-5 text-[14.5px] sm:text-base leading-relaxed text-[#E8DFD2]/85 max-w-2xl">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};
