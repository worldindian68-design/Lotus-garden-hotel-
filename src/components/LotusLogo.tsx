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
 * Refined curved champagne-gold decorative underline flourish beneath the brand name.
 */
const GoldenFlourish: React.FC<{
  tone: 'light' | 'dark';
  heightClass?: string;
  className?: string;
}> = ({ tone, heightClass = 'h-[6px]', className = '' }) => {
  const strokeColor = tone === 'light' ? '#D4B47C' : '#9E7B42';
  const accentColor = tone === 'light' ? '#ECD7AC' : '#B59050';
  return (
    <svg
      viewBox="0 0 180 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`w-full ${heightClass} overflow-visible ${className}`}
      preserveAspectRatio="none"
    >
      <path
        d="M2 3.5C38 8.5 64 8.5 85 5"
        stroke={strokeColor}
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <path
        d="M178 3.5C142 8.5 116 8.5 95 5"
        stroke={strokeColor}
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <path d="M90 2.1L93.2 5L90 7.9L86.8 5L90 2.1Z" fill={accentColor} />
    </svg>
  );
};

interface LotusHorizontalLockupProps {
  size?: 'header-mobile' | 'header-desktop' | 'hero' | 'compact' | 'footer' | 'showcase';
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Official LOTUS GARDEN HOTEL & BANQUET HALL horizontal brand lockup.
 * Preserves the exact original red/burgundy lotus blossom cropped from the
 * uploaded logo inside a small cream/champagne square emblem with a thin
 * polished metallic-gold border, paired with champagne-gold serif typography
 * and a delicate curved golden underline flourish.
 */
export const LotusHorizontalLockup: React.FC<LotusHorizontalLockupProps> = ({
  size = 'header-desktop',
  tone = 'light',
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const iconClass =
    size === 'hero'
      ? 'w-[54px] h-[54px] sm:w-[64px] sm:h-[64px] md:w-[74px] md:h-[74px] lg:w-[82px] lg:h-[82px]'
      : size === 'showcase'
        ? 'w-12 h-12 sm:w-14 sm:h-14'
        : size === 'footer'
          ? 'w-10 h-10 sm:w-11 sm:h-11'
          : size === 'header-mobile'
            ? 'w-8 h-8 sm:w-9 sm:h-9'
            : size === 'compact'
              ? 'w-9 h-9'
              : 'w-9 h-9 md:w-10 md:h-10';

  const gapClass =
    size === 'hero'
      ? 'gap-3.5 sm:gap-4 md:gap-[18px] lg:gap-5'
      : size === 'showcase'
        ? 'gap-3 sm:gap-3.5'
        : size === 'footer'
          ? 'gap-3'
          : 'gap-2 sm:gap-2.5';

  const titleClass =
    size === 'hero'
      ? 'text-[22px] sm:text-[28px] md:text-[34px] lg:text-[39px] tracking-[0.12em] sm:tracking-[0.14em]'
      : size === 'showcase'
        ? 'text-[21px] sm:text-[25px] tracking-[0.14em]'
        : size === 'footer'
          ? 'text-[17px] sm:text-[19px] tracking-[0.13em]'
          : size === 'header-mobile'
            ? 'text-[13px] min-[400px]:text-[14px] sm:text-[15px] tracking-[0.11em]'
            : size === 'compact'
              ? 'text-[13.5px] tracking-[0.11em]'
              : 'text-[15px] md:text-[17px] tracking-[0.13em]';

  const subtitleClass =
    size === 'hero'
      ? 'mt-1.5 sm:mt-2 text-[9.5px] sm:text-[11.5px] md:text-[13px] lg:text-[14.5px] tracking-[0.18em] sm:tracking-[0.21em]'
      : size === 'showcase'
        ? 'mt-1.5 text-[10px] sm:text-[11px] tracking-[0.2em]'
        : size === 'footer'
          ? 'mt-1 text-[8.5px] sm:text-[9px] tracking-[0.18em]'
          : size === 'header-mobile'
            ? 'mt-0.5 text-[6.5px] min-[400px]:text-[7px] sm:text-[7.5px] tracking-[0.14em]'
            : size === 'compact'
              ? 'mt-0.5 text-[6.8px] tracking-[0.14em]'
              : 'mt-1 text-[8px] md:text-[8.5px] tracking-[0.18em]';

  const flourishMargin =
    size === 'hero'
      ? 'mt-1.5 sm:mt-2'
      : size === 'header-mobile' || size === 'compact'
        ? 'mt-0.5'
        : 'mt-1';

  const flourishHeight =
    size === 'hero' ? 'h-[8px] sm:h-[9px] md:h-[10px]' : 'h-[6px]';

  const mainGoldGradient =
    tone === 'light'
      ? 'bg-gradient-to-b from-[#F1DEB3] via-[#D6B171] to-[#AF8644] bg-clip-text text-transparent'
      : 'bg-gradient-to-b from-[#8C6B35] via-[#B1894A] to-[#745526] bg-clip-text text-transparent';

  const subGoldColor = tone === 'light' ? 'text-[#DFC086]' : 'text-[#8F6E39]';

  const emblemBorderClass =
    tone === 'light'
      ? 'border border-[#D8B67A] ring-1 ring-[#F2E0BA]/40 bg-[#FEE7C7] shadow-[0_6px_18px_rgba(12,9,7,0.52)]'
      : 'border border-[#C29B59] ring-1 ring-[#D8B67A]/35 bg-[#FEE7C7] shadow-[0_3px_10px_rgba(44,38,34,0.16)]';

  return (
    <span className={`inline-flex items-center ${gapClass} shrink-0 select-none ${className}`}>
      <span
        className={`${iconClass} aspect-square shrink-0 overflow-hidden rounded-[2px] ${emblemBorderClass} flex items-center justify-center p-[1px]`}
      >
        {imgFailed ? (
          <LotusEmblem className="w-[82%] h-[82%]" color="#8E1621" />
        ) : (
          <img
            src="/assets/aistudio/lotus_icon_square.png"
            alt="LOTUS GARDEN emblem"
            width={512}
            height={512}
            decoding="async"
            loading="eager"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-contain rounded-[1px]"
          />
        )}
      </span>
      <span className="flex flex-col items-start text-left leading-none">
        <span
          className={`font-display font-medium uppercase whitespace-nowrap ${mainGoldGradient} ${titleClass} ${
            tone === 'light'
              ? '[filter:drop-shadow(0_1px_4px_rgba(12,9,7,0.55))]'
              : ''
          }`}
        >
          {BRAND.shortName}
        </span>
        <span
          className={`font-display font-medium uppercase whitespace-nowrap ${subGoldColor} ${subtitleClass} ${
            tone === 'light' ? 'drop-shadow-[0_1px_4px_rgba(12,9,7,0.55)]' : ''
          }`}
        >
          {BRAND.descriptor}
        </span>
        <GoldenFlourish tone={tone} heightClass={flourishHeight} className={flourishMargin} />
      </span>
    </span>
  );
};

/**
 * Unified logo component delegating every site-wide logo placement
 * (SidebarNav, Footer, AboutPage, EnquirePage, etc.) to the exact same
 * horizontal red-lotus emblem + champagne-gold serif lockup.
 */
export const LotusLogo: React.FC<LotusLogoProps> = ({
  variant = 'horizontal',
  tone = 'light',
  className = '',
}) => {
  const mappedSize: LotusHorizontalLockupProps['size'] =
    variant === 'hero'
      ? 'hero'
      : variant === 'stacked'
        ? 'showcase'
        : variant === 'footer'
          ? 'footer'
          : variant === 'compact'
            ? 'compact'
            : 'header-desktop';

  return <LotusHorizontalLockup size={mappedSize} tone={tone} className={className} />;
};
