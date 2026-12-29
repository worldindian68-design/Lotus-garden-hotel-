import React, { useEffect } from 'react';
import {
  BedDouble,
  Building2,
  CalendarCheck2,
  HeartHandshake,
  HelpCircle,
  Home,
  Images,
  Info,
  MessageCircle,
  PhoneCall,
  X,
} from 'lucide-react';
import { BRAND, CONTACT_INFO, SIDE_NAV_ITEMS } from '../config/siteConfig';
import type { RouteId } from '../types';
import { LotusLogo } from './LotusLogo';

interface SidebarNavProps {
  currentRoute: RouteId;
  open: boolean;
  onClose: () => void;
  onNavigate: (route: RouteId) => void;
}

const SIDE_ICON_MAP = {
  Home,
  Info,
  BedDouble,
  Building2,
  HeartHandshake,
  Images,
  CalendarCheck2,
  MessageSquareQuestion: HelpCircle,
  PhoneCall,
} as const;

export const SidebarNav: React.FC<SidebarNavProps> = ({
  currentRoute,
  open,
  onClose,
  onNavigate,
}) => {
  const effectiveRoute: RouteId = currentRoute === 'enquire' ? 'booking' : currentRoute;
  const waDigits = CONTACT_INFO.whatsapp.replace(/\D/g, '');
  const hasWhatsApp = waDigits.length >= 10;
  const waHref = hasWhatsApp
    ? `https://wa.me/${waDigits.length === 10 ? '91' : ''}${waDigits}?text=${encodeURIComponent(
        `${BRAND.fullName}\nHello, I want to ask about booking, hall, or room details.`,
      )}`
    : '';

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handleSelect = (route: RouteId) => {
    onClose();
    onNavigate(route);
  };

  // Split items cleanly so the official logo sits prominently in the middle of the vertical sidebar
  const topLinks = SIDE_NAV_ITEMS.slice(0, 4); // Home, About, Rooms, Banquet
  const bottomLinks = SIDE_NAV_ITEMS.slice(4); // Events, Gallery, Booking, Queries, Contact

  const renderNavItem = (item: (typeof SIDE_NAV_ITEMS)[number], mobile = false) => {
    const Icon = SIDE_ICON_MAP[item.icon];
    const active = effectiveRoute === item.id;
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => handleSelect(item.id)}
        aria-current={active ? 'page' : undefined}
        className={`w-full flex items-center justify-between gap-3 px-3.5 transition-colors duration-200 cursor-pointer text-left ${
          mobile ? 'py-2.5 text-[15px] min-h-[44px]' : 'py-2 text-[13.5px] min-h-[38px]'
        } ${
          active
            ? 'bg-[#3D352F] text-[#DBC49C] font-medium'
            : 'text-[#F7F3EC]/85 hover:bg-[#322B26] hover:text-[#DBC49C]'
        }`}
      >
        <span className="flex items-center gap-3 min-w-0">
          <Icon
            className={`${mobile ? 'w-[18px] h-[18px]' : 'w-4 h-4'} shrink-0 ${
              active ? 'text-[#C8AD82]' : 'text-[#B5A495]'
            }`}
            strokeWidth={1.6}
            aria-hidden="true"
          />
          <span className="truncate">{item.label}</span>
        </span>
        {active ? (
          <span className="text-[10px] text-[#C8AD82] shrink-0" aria-hidden="true">
            •
          </span>
        ) : null}
      </button>
    );
  };

  return (
    <>
      {/* Vertical Desktop Sidebar Rail with Official Logo Centered in the Middle */}
      <aside
        aria-label="Vertical side navigation"
        className="hidden lg:flex fixed top-0 left-0 bottom-0 z-40 w-[238px] bg-[#241F1B] border-r border-[#C8AD82]/22 flex-col justify-between py-4 px-3 text-[#F7F3EC] overflow-y-auto overscroll-contain overflow-x-hidden"
      >
        {/* Top Navigation Group */}
        <nav aria-label="Primary side navigation" className="space-y-1">
          {topLinks.map((item) => renderNavItem(item))}
        </nav>

        {/* Official Brand Logo Prominently Centered in the Middle */}
        <div className="my-3 py-4 px-1 border-y border-[#C8AD82]/25 flex flex-col items-center justify-center text-center shrink-0 max-w-full overflow-hidden">
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="w-full max-w-full flex flex-col items-center justify-center cursor-pointer focus-visible:outline-1 focus-visible:outline-offset-4"
            aria-label={`${BRAND.fullName} — Home`}
          >
            <LotusLogo variant="compact" tone="light" />
          </button>
          <p className="mt-2 text-[9px] tracking-[0.2em] uppercase text-[#C8AD82]/85">
            Opening Soon
          </p>
        </div>

        {/* Bottom Navigation Group */}
        <div className="space-y-3">
          <nav aria-label="Secondary side navigation" className="space-y-1">
            {bottomLinks.map((item) => renderNavItem(item))}
          </nav>

          {hasWhatsApp ? (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 bg-[#C8AD82] text-[#241F1B] text-[11px] tracking-[0.12em] uppercase font-semibold hover:bg-[#DBC49C] transition-colors min-h-[38px]"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.7} />
              <span>WhatsApp</span>
            </a>
          ) : null}

          <div className="pt-3 border-t border-[#C8AD82]/18 px-1.5 flex items-center justify-between text-[11px] text-[#B5A495]">
            <button
              type="button"
              onClick={() => handleSelect('facilities')}
              className={`hover:text-[#DBC49C] transition-colors cursor-pointer ${
                effectiveRoute === 'facilities' ? 'text-[#DBC49C] font-medium' : ''
              }`}
            >
              Facilities
            </button>
            <button
              type="button"
              onClick={() => handleSelect('privacy')}
              className={`hover:text-[#DBC49C] transition-colors cursor-pointer ${
                effectiveRoute === 'privacy' ? 'text-[#DBC49C] font-medium' : ''
              }`}
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => handleSelect('terms')}
              className={`hover:text-[#DBC49C] transition-colors cursor-pointer ${
                effectiveRoute === 'terms' ? 'text-[#DBC49C] font-medium' : ''
              }`}
            >
              Terms
            </button>
          </div>
        </div>
      </aside>

      {/* Responsive Mobile & Tablet Drawer (<lg) */}
      <div
        id="mobile-navigation-drawer"
        role={open ? 'dialog' : undefined}
        aria-modal={open ? true : undefined}
        aria-label="Website navigation menu"
        aria-hidden={!open}
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-250 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#1B1714]/78 backdrop-blur-sm"
          onClick={onClose}
        />
        <aside
          aria-label="Mobile side navigation"
          className={`absolute top-0 left-0 bottom-0 w-[min(310px,86vw)] bg-[#241F1B] border-r border-[#C8AD82]/25 flex flex-col justify-between py-5 px-4 overflow-y-auto overscroll-contain transition-transform duration-250 ease-out text-[#F7F3EC] ${
            open ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-3.5 mb-3 border-b border-[#C8AD82]/20">
              <span className="text-[11px] tracking-[0.18em] uppercase text-[#DBC49C] font-medium">
                Menu
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="w-10 h-10 inline-flex items-center justify-center border border-[#C8AD82]/35 text-[#F7F3EC] hover:text-[#DBC49C] cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.7} />
              </button>
            </div>

            <nav aria-label="Mobile top navigation" className="space-y-1">
              {topLinks.map((item) => renderNavItem(item, true))}
            </nav>

            <div className="my-3.5 py-4 border-y border-[#C8AD82]/22 flex flex-col items-center justify-center">
              <button
                type="button"
                onClick={() => handleSelect('home')}
                className="cursor-pointer"
                aria-label={`${BRAND.fullName} — Home`}
              >
                <LotusLogo variant="compact" tone="light" />
              </button>
              <p className="mt-2 text-[9px] tracking-[0.2em] uppercase text-[#C8AD82]/85">
                Opening Soon
              </p>
            </div>

            <nav aria-label="Mobile bottom navigation" className="space-y-1">
              {bottomLinks.map((item) => renderNavItem(item, true))}
            </nav>
          </div>

          <div className="mt-5 space-y-3">
            {hasWhatsApp ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#C8AD82] text-[#241F1B] text-xs tracking-[0.12em] uppercase font-semibold hover:bg-[#DBC49C] transition-colors min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.7} />
                <span>WhatsApp Booking</span>
              </a>
            ) : null}

            <div className="pt-3.5 border-t border-[#C8AD82]/20 flex items-center justify-center gap-4 text-xs text-[#B5A495]">
              <button
                type="button"
                onClick={() => handleSelect('facilities')}
                className={`hover:text-[#DBC49C] cursor-pointer ${
                  effectiveRoute === 'facilities' ? 'text-[#DBC49C] font-medium' : ''
                }`}
              >
                Facilities
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => handleSelect('privacy')}
                className={`hover:text-[#DBC49C] cursor-pointer ${
                  effectiveRoute === 'privacy' ? 'text-[#DBC49C] font-medium' : ''
                }`}
              >
                Privacy
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => handleSelect('terms')}
                className={`hover:text-[#DBC49C] cursor-pointer ${
                  effectiveRoute === 'terms' ? 'text-[#DBC49C] font-medium' : ''
                }`}
              >
                Terms
              </button>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
};
