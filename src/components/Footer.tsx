import React from 'react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { BRAND, CONTACT_FALLBACKS, CONTACT_INFO, WEDDING_EVENTS } from '../config/siteConfig';
import type { RouteId } from '../types';
import { LotusLogo } from './LotusLogo';

interface FooterProps {
  onNavigate: (route: RouteId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const year = new Date().getFullYear();

  const phone = CONTACT_INFO.phone.trim();
  const whatsapp = CONTACT_INFO.whatsapp.trim();
  const email = CONTACT_INFO.email.trim();
  const address = CONTACT_INFO.fullAddress.trim();
  const instagram = CONTACT_INFO.instagram.trim();
  const facebook = CONTACT_INFO.facebook.trim();
  const waDigits = whatsapp.replace(/\D/g, '');
  const waHref = `https://wa.me/${waDigits.length === 10 ? '91' : ''}${waDigits}`;

  return (
    <footer className="bg-[#211C19] text-[#F7F3EC] border-t border-[#C8AD82]/22">
      {/* PRIMARY: Hotel Branding, Navigation, Security & Legal */}
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-10 pt-16 pb-12 lg:pt-20 lg:pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Hotel Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-left cursor-pointer focus-visible:outline-1 focus-visible:outline-offset-4"
            >
              <LotusLogo variant="footer" tone="light" />
            </button>
            <p className="text-sm leading-relaxed text-[#E8DFD2]/78 max-w-sm">
              Clean hotel rooms, spacious banquet halls, and friendly service for weddings, parties,
              and family functions at {BRAND.fullName}.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="inline-flex items-center gap-1.5 text-xs tracking-[0.12em] font-medium uppercase text-[#DBC49C] hover:text-[#F7F3EC] transition-colors cursor-pointer"
              >
                <span>Book Now</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('queries')}
                className="inline-flex items-center gap-1.5 text-xs tracking-[0.12em] font-medium uppercase text-[#B5A495] hover:text-[#DBC49C] transition-colors cursor-pointer"
              >
                <span>Ask a Question</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
              </button>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-body tracking-[0.18em] uppercase text-[#DBC49C] mb-5">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F7F3EC]/80">
              {(
                [
                  ['home', 'Home'],
                  ['about', 'About'],
                  ['rooms', 'Rooms'],
                  ['banquet-halls', 'Banquet'],
                  ['weddings', 'Events'],
                  ['facilities', 'Facilities'],
                  ['gallery', 'Gallery'],
                  ['booking', 'Booking'],
                  ['queries', 'Queries'],
                  ['contact', 'Contact'],
                ] as Array<[RouteId, string]>
              ).map(([route, label]) => (
                <li key={route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(route)}
                    className="hover:text-[#DBC49C] transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Celebrations & Safety Column */}
          <div className="lg:col-span-3 space-y-8">
            <div>
              <h3 className="text-xs font-body tracking-[0.18em] uppercase text-[#DBC49C] mb-4">
                Celebrations
              </h3>
              <ul className="space-y-2.5 text-sm text-[#F7F3EC]/80">
                {WEDDING_EVENTS.slice(0, 4).map((evt) => (
                  <li key={evt.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate('weddings')}
                      className="hover:text-[#DBC49C] transition-colors cursor-pointer text-left"
                    >
                      {evt.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-body tracking-[0.18em] uppercase text-[#DBC49C] mb-3 flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C8AD82]" strokeWidth={1.6} />
                <span>Security &amp; Safety</span>
              </h3>
              <ul className="space-y-2 text-xs text-[#E8DFD2]/75">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('security-safety')}
                    className="hover:text-[#DBC49C] transition-colors cursor-pointer text-left"
                  >
                    Safety &amp; Security Info
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('security-safety')}
                    className="hover:text-[#DBC49C] transition-colors cursor-pointer text-left"
                  >
                    CCTV Notice (if applicable)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('security-safety')}
                    className="hover:text-[#DBC49C] transition-colors cursor-pointer text-left"
                  >
                    Guest Safety &amp; Privacy
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-body tracking-[0.18em] uppercase text-[#DBC49C] mb-5">
              Contact Details
            </h3>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-[11px] tracking-[0.12em] uppercase text-[#B5A495]">
                  Business Name
                </dt>
                <dd className="text-[#F7F3EC]/92">{CONTACT_FALLBACKS.businessName}</dd>
              </div>
              <div>
                <dt className="text-[11px] tracking-[0.12em] uppercase text-[#B5A495]">Phone</dt>
                <dd className="text-[#F7F3EC]/82">
                  {phone ? (
                    <a
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="hover:text-[#DBC49C] transition-colors tabular-nums"
                    >
                      {phone}
                    </a>
                  ) : (
                    CONTACT_FALLBACKS.phone
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] tracking-[0.12em] uppercase text-[#B5A495]">WhatsApp</dt>
                <dd className="text-[#F7F3EC]/82">
                  {whatsapp ? (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#DBC49C] transition-colors tabular-nums"
                    >
                      {whatsapp}
                    </a>
                  ) : (
                    CONTACT_FALLBACKS.whatsapp
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] tracking-[0.12em] uppercase text-[#B5A495]">Email</dt>
                <dd className="text-[#F7F3EC]/82 break-all">
                  {email ? (
                    <a
                      href={`mailto:${email}`}
                      className="hover:text-[#DBC49C] transition-colors"
                    >
                      {email}
                    </a>
                  ) : (
                    CONTACT_FALLBACKS.email
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] tracking-[0.12em] uppercase text-[#B5A495]">Address</dt>
                <dd className="text-[#F7F3EC]/82">{address || CONTACT_FALLBACKS.fullAddress}</dd>
              </div>
              <div className="pt-1 flex flex-wrap items-center gap-3 text-xs text-[#B5A495]">
                <span>Instagram: {instagram || CONTACT_FALLBACKS.instagram}</span>
                <span aria-hidden="true">·</span>
                <span>Facebook: {facebook || CONTACT_FALLBACKS.facebook}</span>
              </div>
            </dl>
          </div>
        </div>

        {/* Policies & Copyright Row */}
        <div className="mt-14 pt-7 border-t border-[#C8AD82]/18 flex flex-col lg:flex-row lg:items-center justify-between gap-5 text-xs text-[#E8DFD2]/70">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
            {(
              [
                ['privacy', 'Privacy Policy'],
                ['terms', 'Terms & Conditions'],
                ['booking-policy', 'Booking Policy'],
                ['cancellation-policy', 'Cancellation Policy'],
                ['disclaimer', 'Disclaimer'],
                ['security-safety', 'Security & Safety'],
              ] as Array<[RouteId, string]>
            ).map(([route, label]) => (
              <button
                key={route}
                type="button"
                onClick={() => onNavigate(route)}
                className="hover:text-[#DBC49C] transition-colors cursor-pointer whitespace-nowrap"
              >
                {label}
              </button>
            ))}
          </div>

          <p className="text-[#B5A495] whitespace-normal lg:text-right">
            © {year} {BRAND.copyrightNote}
          </p>
        </div>
      </div>

      {/* SECONDARY: Absolute Bottom Developer Branding & Final Slogan */}
      <div className="bg-[#181411] border-t border-[#C8AD82]/18">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-10 py-9 text-center flex flex-col items-center gap-2.5">
          <p className="text-[11px] tracking-[0.16em] uppercase text-[#B5A495]">
            Designed &amp; Developed by PREM RAJ PBT LTD.
          </p>

          <p className="font-display text-lg sm:text-xl tracking-[0.16em] text-[#DBC49C] font-medium">
            PREM RAJ PBT LTD.
          </p>

          <p className="text-xs tracking-[0.12em] uppercase text-[#E8DFD2]/75">
            Professional Website Developers
          </p>

          <p className="text-[11px] sm:text-xs leading-relaxed text-[#B5A495]/90 max-w-2xl">
            Website Design <span className="mx-1.5 text-[#C8AD82]/55">|</span> Web Development{' '}
            <span className="mx-1.5 text-[#C8AD82]/55">|</span> UI/UX Design{' '}
            <span className="mx-1.5 text-[#C8AD82]/55">|</span> Mobile-Responsive Solutions{' '}
            <span className="mx-1.5 text-[#C8AD82]/55">|</span> Digital Experiences
          </p>

          <div className="w-12 h-px bg-[#C8AD82]/45 my-2" aria-hidden="true" />

          <p className="font-display italic text-[15px] sm:text-base tracking-[0.04em] text-[#C8AD82]">
            &ldquo;Crafting Digital Excellence. Building the Future.&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
};
