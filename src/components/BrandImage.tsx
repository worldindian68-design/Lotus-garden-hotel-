import React, { useState } from 'react';
import { BRAND, BRAND_MEDIA } from '../config/siteConfig';
import type { MediaKey } from '../types';
import { LotusEmblem } from './LotusLogo';

interface BrandImageProps {
  mediaKey: MediaKey;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  priority?: boolean;
  overlayClassName?: string;
}

/**
 * Resilient image component enforcing unified warm dusty taupe, beige & champagne grading
 * with a clean styled fallback container so zero broken images ever appear.
 */
export const BrandImage: React.FC<BrandImageProps> = ({
  mediaKey,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'center center',
  priority = false,
  overlayClassName,
}) => {
  const [failed, setFailed] = useState(false);
  const asset = BRAND_MEDIA[mediaKey];

  return (
    <div className={`relative overflow-hidden bg-[#2C2622] ${className}`}>
      {!failed ? (
        <img
          src={asset.src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setFailed(true)}
          style={{ objectPosition }}
          className={`w-full h-full object-cover photo-graded ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center px-6 text-center bg-gradient-to-br from-[#2C2622] via-[#3D352F] to-[#211C19]">
          <LotusEmblem className="w-12 h-9 mb-3 opacity-85" color="#C8AD82" />
          <p className="font-display text-sm tracking-[0.16em] text-[#F7F3EC]">{BRAND.shortName}</p>
          <p className="mt-1 text-[10px] tracking-[0.2em] text-[#DBC49C]">{BRAND.descriptor}</p>
        </div>
      )}
      {overlayClassName ? <div className={overlayClassName} aria-hidden="true" /> : null}
    </div>
  );
};
