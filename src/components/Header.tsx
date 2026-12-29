import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, PRIMARY_NAV } from '../config/siteConfig';
import type { RouteId } from '../types';
import { LotusHorizontalLockup } from './LotusLogo';

interface HeaderProps {
  currentRoute: RouteId;
  isMenuOpen: boolean;
  onNavigate: (route: RouteId) => void;
  onToggleMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  isMenuOpen,
  onNavigate,
  onToggleMobileMenu,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const isHome = currentRoute === 'home';
  const effectiveRoute: RouteId = currentRoute === 'enquire' ? 'booking' : currentRoute;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const solidHeader = !isHome || scrolled || isMenuOpen;

  return (
    <header
      className={`fixed top-0 right-0 left-0 lg:left-[238px] z-30 transition-colors duration-300 ${
        solidHeader
          ? 'bg-[#2C2622]/98 backdrop-blur-sm border-b border-[#C8AD82]/22'
          : 'bg-gradient-to-b from-[#1B1714]/78 via-[#1B1714]/38 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-2.5 min-[380px]:px-3.5 sm:px-6 lg:px-8 h-[64px] sm:h-[68px] lg:h-[74px] flex items-center justify-between gap-1.5 min-[380px]:gap-2 sm:gap-4 min-w-0">
        {/* Left: Menu button (mobile/tablet) + Brand Logo */}
        <div className="flex items-center gap-1.5 min-[380px]:gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center gap-1.5 px-2 min-[380px]:px-2.5 h-9 min-[380px]:h-10 text-[#F7F3EC] border border-[#C8AD82]/40 hover:border-[#DBC49C] hover:text-[#DBC49C] transition-colors cursor-pointer shrink-0"
          >
            {isMenuOpen ? (
              <X className="w-4 h-4 shrink-0" strokeWidth={1.7} />
            ) : (
              <Menu className="w-4 h-4 shrink-0" strokeWidth={1.7} />
            )}
            <span className="hidden min-[440px]:inline text-[11px] tracking-[0.12em] uppercase font-medium">
              Menu
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="lg:hidden cursor-pointer focus-visible:outline-1 focus-visible:outline-offset-4 min-w-0"
            aria-label={`${BRAND.fullName} — Home`}
          >
            <LotusHorizontalLockup size="header-mobile" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hidden lg:inline-flex cursor-pointer focus-visible:outline-1 focus-visible:outline-offset-4 shrink-0"
            aria-label={`${BRAND.fullName} — Home`}
          >
            <LotusHorizontalLockup size="header-desktop" />
          </button>
        </div>

        {/* Center: Clean single-line quick navigation links on desktop */}
        <nav aria-label="Quick navigation" className="hidden xl:flex items-center gap-4 2xl:gap-6 min-w-0">
          {PRIMARY_NAV.slice(0, 5).map((item) => {
            const active = effectiveRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                data-active={active}
                aria-current={active ? 'page' : undefined}
                className={`nav-link-underline text-[12.5px] 2xl:text-[13px] tracking-[0.04em] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active ? 'text-[#DBC49C] font-medium' : 'text-[#F7F3EC]/88 hover:text-[#DBC49C]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Queries & Booking CTAs */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('queries')}
            className={`hidden sm:inline-flex items-center justify-center px-3 lg:px-3.5 py-2 border text-[11px] tracking-[0.12em] uppercase font-medium whitespace-nowrap transition-colors cursor-pointer min-h-[38px] ${
              effectiveRoute === 'queries'
                ? 'border-[#DBC49C] text-[#DBC49C] bg-[#3D352F]/70'
                : 'border-[#C8AD82]/45 text-[#F7F3EC] hover:border-[#DBC49C] hover:text-[#DBC49C]'
            }`}
          >
            Queries
          </button>
          <button
            type="button"
            onClick={() => onNavigate('booking')}
            className={`inline-flex items-center justify-center px-2.5 min-[380px]:px-3.5 sm:px-5 py-2 text-[10.5px] min-[380px]:text-[11px] tracking-[0.1em] min-[380px]:tracking-[0.12em] uppercase font-semibold whitespace-nowrap transition-colors cursor-pointer min-h-[36px] min-[380px]:min-h-[38px] ${
              effectiveRoute === 'booking'
                ? 'bg-[#DBC49C] text-[#241F1B]'
                : 'bg-[#C8AD82] text-[#241F1B] hover:bg-[#DBC49C]'
            }`}
          >
            Booking
          </button>
        </div>
      </div>
    </header>
  );
};
