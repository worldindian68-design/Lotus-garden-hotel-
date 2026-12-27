import React, { useState } from 'react';
import { BRAND, GALLERY_CATEGORIES, GALLERY_ITEMS } from '../config/siteConfig';
import type { GalleryCategory } from '../types';
import { BrandImage } from '../components/BrandImage';
import { Lightbox } from '../components/Lightbox';
import { PageHero } from '../components/PageHero';

export const GalleryPage: React.FC = () => {
  const [category, setCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    category === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  return (
    <div>
      <PageHero
        eyebrow="Photo Gallery"
        title="Photos of Halls, Rooms & Events"
        description={`Browse sample photos of banquet halls, wedding stages, rooms, and dinner setups for ${BRAND.fullName}.`}
        mediaKey="gardenCourtyard"
        mediaAlt={`Evening garden courtyard of ${BRAND.fullName} (sample photo)`}
      />

      <section className="bg-[#F7F3EC] py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-10">
          {/* Category filter bar */}
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap items-center gap-2 mb-12 border-b border-[#2C2622]/12 pb-5"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 text-xs tracking-[0.08em] font-medium transition-colors cursor-pointer whitespace-nowrap min-h-[40px] ${
                    active
                      ? 'bg-[#2C2622] text-[#DBC49C]'
                      : 'text-[#25201D]/75 hover:text-[#2C2622] hover:bg-[#E8DFD2]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Editorial masonry-inspired grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group bg-[#FFFFFF] border border-[#2C2622]/10 overflow-hidden text-left cursor-pointer flex flex-col"
                aria-label={`Open ${item.title} in full screen viewer`}
              >
                <div className={`w-full overflow-hidden ${item.aspectClass}`}>
                  <BrandImage
                    mediaKey={item.imageKey}
                    alt={item.imageAlt}
                    objectPosition={item.imagePosition}
                    className="w-full h-full"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[11px] tracking-[0.14em] uppercase text-[#C8AD82]">
                    {item.category}
                  </p>
                  <h2 className="mt-1 font-display text-xl text-[#2C2622]">{item.title}</h2>
                  <p className="mt-1 text-xs text-[#25201D]/60">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>

          <p className="mt-10 text-xs text-[#25201D]/65 max-w-3xl">
            Note: These are sample photos showing our style and decoration ideas. Real photos of{' '}
            {BRAND.fullName} will be added here when ready.
          </p>
        </div>
      </section>

      <Lightbox
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={setLightboxIndex}
      />
    </div>
  );
};
