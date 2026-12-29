import React from 'react';
import { ArrowUpRight, Code2, ShieldCheck, Smartphone } from 'lucide-react';
import { BRAND, CONTACT_FALLBACKS, CONTACT_INFO, WEDDING_EVENTS } from '../config/siteConfig';
import type { RouteId } from '../types';
import { LotusLogo } from './LotusLogo';

interface FooterProps {
  onNavigate: (route: RouteId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const year = new Date().getFullYear();

  const phone = CONTACT_INFO.phone.trim();
  const alternatePhone = CONTACT_INFO.alternatePhone.trim();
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
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 pt-14 pb-12 lg:pt-20 lg:pb-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-10">
          {/* Hotel Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5 min-w-0">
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
          <div className="sm:col-span-2 lg:col-span-3 min-w-0">
            <h3 className="text-xs font-body tracking-[0.18em] uppercase text-[#DBC49C] mb-5">
              Contact Details
            </h3>
            <dl className="space-y-3 text-sm min-w-0">
              <div>
                <dt className="text-[11px] tracking-[0.12em] uppercase text-[#B5A495]">
                  Business Name
                </dt>
                <dd className="text-[#F7F3EC]/92">{CONTACT_FALLBACKS.businessName}</dd>
              </div>
              <div>
                <dt className="text-[11px] tracking-[0.12em] uppercase text-[#B5A495]">
                  Contact Number
                </dt>
                <dd className="text-[#F7F3EC]/82 flex flex-col gap-0.5 mt-0.5">
                  {phone ? (
                    <a
                      href={`tel:+91${phone.replace(/\D/g, '').slice(-10)}`}
                      className="hover:text-[#DBC49C] transition-colors tabular-nums"
                    >
                      {phone} <span className="text-[11px] text-[#B5A495]">(Primary)</span>
                    </a>
                  ) : (
                    CONTACT_FALLBACKS.phone
                  )}
                  {alternatePhone ? (
                    <a
                      href={`tel:+91${alternatePhone.replace(/\D/g, '').slice(-10)}`}
                      className="hover:text-[#DBC49C] transition-colors tabular-nums"
                    >
                      {alternatePhone}{' '}
                      <span className="text-[11px] text-[#B5A495]">(Alternate)</span>
                    </a>
                  ) : null}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] tracking-[0.12em] uppercase text-[#B5A495]">
                  WhatsApp Booking
                </dt>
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
                <dd className="text-[#F7F3EC]/82 leading-relaxed">
                  {address || CONTACT_FALLBACKS.fullAddress}
                </dd>
                <dd className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1">
                  <a
                    href={CONTACT_INFO.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#DBC49C] hover:text-[#F7F3EC] underline underline-offset-4 transition-colors"
                  >
                    <span>Get Directions</span>
                    <ArrowUpRight className="w-3 h-3" strokeWidth={1.6} />
                  </a>
                  <a
                    href={CONTACT_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#B5A495] hover:text-[#DBC49C] underline underline-offset-4 transition-colors"
                  >
                    <span>Open Map</span>
                    <ArrowUpRight className="w-3 h-3" strokeWidth={1.6} />
                  </a>
                </dd>
              </div>
              <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#B5A495]">
                {instagram ? (
                  <a
                    href={instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${BRAND.shortName} on Instagram (${CONTACT_INFO.instagramHandle})`}
                    className="inline-flex items-center gap-2 text-[#F7F3EC]/90 hover:text-[#DBC49C] transition-colors group"
                  >
                    <span className="w-[18px] h-[18px] rounded-[5px] bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)] text-white inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="w-3 h-3"
                      >
                        <rect x="2.5" y="2.5" width="19" height="19" rx="5.2" />
                        <circle cx="12" cy="12" r="4.3" />
                        <circle cx="17.5" cy="6.5" r="1.15" fill="currentColor" stroke="none" />
                      </svg>
                    </span>
                    <span className="font-medium tracking-[0.02em] underline underline-offset-4 decoration-[#C8AD82]/45 group-hover:decoration-[#DBC49C]">
                      {CONTACT_INFO.instagramHandle}
                    </span>
                  </a>
                ) : (
                  <span>Instagram: {CONTACT_FALLBACKS.instagram}</span>
                )}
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

      {/* SECONDARY: Absolute Bottom Developer Credit (Separate from Hotel Branding) */}
      <div className="bg-[#060911] border-t border-slate-700/40 px-4 sm:px-8 lg:px-10 py-6">
        <div className="max-w-[780px] mx-auto rounded-xl border border-slate-500/30 bg-gradient-to-b from-[#0A1120] to-[#070B14] px-4 sm:px-7 py-5 relative overflow-hidden">
          {/* Subtle circular decorative line */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 w-28 h-28 rounded-full border border-sky-400/18"
          />

          <div className="relative flex flex-col items-center text-center gap-3">
            <div className="flex flex-col items-center gap-1">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-px bg-sky-400/45" aria-hidden="true" />
                <span
                  className="w-2 h-2 rounded-full border border-sky-300/70"
                  aria-hidden="true"
                />
                <span className="w-6 h-px bg-sky-400/45" aria-hidden="true" />
              </div>
              <p className="text-[13px] sm:text-[15px] font-semibold tracking-[0.1em] sm:tracking-[0.14em] text-slate-100 mt-1">
                PRX TECHNOLOGIES PVT. LTD.
              </p>
              <p className="text-[11.5px] italic tracking-[0.06em] text-sky-300/85">
                Building the Digital Future
              </p>
            </div>

            <div className="w-full pt-3 border-t border-slate-600/30 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-7 text-xs text-slate-300">
              <span className="inline-flex items-center gap-2">
                <Code2 className="w-3.5 h-3.5 text-sky-400 shrink-0" strokeWidth={1.8} />
                <span>
                  <span className="text-slate-400 font-medium">Website Developer:</span>{' '}
                  <span className="text-slate-100 font-medium">Prem Raj</span>
                </span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Smartphone className="w-3.5 h-3.5 text-sky-400 shrink-0" strokeWidth={1.8} />
                <span>
                  <span className="text-slate-400 font-medium">App Partner:</span>{' '}
                  <span className="text-slate-100 font-medium">Aman Roy</span>
                </span>
              </span>
            </div>

            <p className="text-[11px] tracking-[0.08em] text-slate-400 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
              <span>Certified Web Developer</span>
              <span className="text-sky-400/60" aria-hidden="true">•</span>
              <span>Trusted Digital Solution</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
