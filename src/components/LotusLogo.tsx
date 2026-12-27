import React, { useState } from 'react';
import { BRAND } from '../config/siteConfig';

interface LotusEmblemProps {
  className?: string;
  color?: string;
}

/**
 * Minimal lotus crest mark for subtle accents (page headers, fallback states).
 */
export const LotusEmblem: React.FC<LotusEmblemProps> = ({
  className = 'w-10 h-8',
  color = '#C9A462',
}) => (
  <svg
    viewBox="0 0 72 52"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M36 5C42 14.5 44 24.5 36 37C28 24.5 30 14.5 36 5Z"
      stroke={color}
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M36 16V33" stroke={color} strokeWidth="0.9" strokeOpacity="0.65" strokeLinecap="round" />
    <path
      d="M36 37C25.5 33 18.5 23.5 16.5 12.5C25.5 15 31.5 23.5 36 37Z"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M36 37C46.5 33 53.5 23.5 55.5 12.5C46.5 15 40.5 23.5 36 37Z"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M33.5 38C21 38 11 32 6 23.5C15 22.8 24 27 33.5 38Z"
      stroke={color}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M38.5 38C51 38 61 32 66 23.5C57 22.8 48 27 38.5 38Z"
      stroke={color}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16 43.5C22.5 45.8 29.2 46.5 36 46.5C42.8 46.5 49.5 45.8 56 43.5"
      stroke={color}
      strokeWidth="1.35"
      strokeLinecap="round"
    />
    <path d="M36 48.2L37.8 50L36 51.8L34.2 50L36 48.2Z" fill={color} />
  </svg>
);

interface LotusLogoProps {
  variant?: 'horizontal' | 'stacked' | 'compact' | 'footer' | 'hero';
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Official LOTUS GARDEN HOTEL & BANQUET HALL logo lockup rendering the supplied
 * high-resolution transparent PNG artwork across the opening hero, header,
 * side navigation, About identity showcase, Booking panel, and footer.
 */
export const LotusLogo: React.FC<LotusLogoProps> = ({
  variant = 'horizontal',
  tone = 'light',
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const sizeClass =
    variant === 'hero'
      ? 'w-[300px] sm:w-[460px] md:w-[560px] lg:w-[630px] h-auto'
      : variant === 'stacked'
        ? 'w-[270px] sm:w-[360px] h-auto'
        : variant === 'footer'
          ? 'w-[225px] sm:w-[255px] h-auto'
          : variant === 'compact'
            ? 'w-[168px] sm:w-[190px] h-auto'
            : 'h-10 sm:h-11 md:h-12 w-auto max-w-[205px]';

  const shadowClass =
    variant === 'hero'
      ? 'drop-shadow-[0_14px_36px_rgba(14,10,8,0.72)]'
      : tone === 'light'
        ? 'drop-shadow-[0_2px_10px_rgba(12,9,7,0.55)]'
        : 'drop-shadow-[0_3px_10px_rgba(44,38,34,0.16)]';

  if (imgFailed) {
    return (
      <span
        className={`inline-flex flex-col items-center text-center select-none ${className}`}
      >
        <LotusEmblem className="w-10 h-8 mb-1.5" color={tone === 'light' ? '#DBC49C' : '#2C2622'} />
        <span
          className={`font-display text-lg tracking-[0.14em] leading-none font-medium ${
            tone === 'light' ? 'text-[#F7F3EC]' : 'text-[#2C2622]'
          }`}
        >
          {BRAND.shortName}
        </span>
        <span
          className={`mt-1 text-[9px] tracking-[0.22em] font-medium ${
            tone === 'light' ? 'text-[#DBC49C]' : 'text-[#7A685A]'
          }`}
        >
          {BRAND.descriptor}
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center justify-center shrink-0 select-none ${className}`}>
      <img
        src={BRAND.logoSrc}
        alt={BRAND.fullName}
        width={2161}
        height={728}
        decoding="async"
        loading={variant === 'hero' || variant === 'horizontal' ? 'eager' : 'lazy'}
        onError={() => setImgFailed(true)}
        className={`object-contain ${sizeClass} ${shadowClass}`}
      />
    </span>
  );
};
