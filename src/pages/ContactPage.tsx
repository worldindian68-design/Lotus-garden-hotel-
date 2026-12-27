import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND, CONTACT_FALLBACKS, CONTACT_INFO } from '../config/siteConfig';
import type { RouteId } from '../types';
import { PageHero } from '../components/PageHero';

interface ContactPageProps {
  onNavigate: (route: RouteId) => void;
}

const CONTACT_FIELDS: Array<{
  label: string;
  key: keyof typeof CONTACT_INFO;
  fallback: string;
}> = [
  { label: 'Phone', key: 'phone', fallback: CONTACT_FALLBACKS.phone },
  { label: 'WhatsApp', key: 'whatsapp', fallback: CONTACT_FALLBACKS.whatsapp },
  { label: 'Email', key: 'email', fallback: CONTACT_FALLBACKS.email },
  { label: 'Address', key: 'fullAddress', fallback: CONTACT_FALLBACKS.fullAddress },
  { label: 'Google Maps', key: 'googleMapsUrl', fallback: CONTACT_FALLBACKS.googleMapsUrl },
  { label: 'Instagram', key: 'instagram', fallback: CONTACT_FALLBACKS.instagram },
  { label: 'Facebook', key: 'facebook', fallback: CONTACT_FALLBACKS.facebook },
];

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageHero
        eyebrow="Contact"
        title={`Contact ${BRAND.shortName}`}
        description={`Call, WhatsApp, or email ${BRAND.fullName} directly using the details below, or book your event in 4 easy steps.`}
      />

      <section className="bg-[#F7F3EC] py-20 lg:py-28">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact directory */}
          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.2em] uppercase text-[#8F7C6D]">
              How to Reach Us
            </p>
            <h2 className="mt-3 font-display text-3xl text-[#2C2622]">Phone, WhatsApp &amp; Address</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C4E43] max-w-xl">
              Tap the phone number, WhatsApp, or email below to contact us. Google Map and social
              media links will be added soon.
            </p>

            <dl className="mt-8 border-t border-[#8F7C6D]/25 divide-y divide-[#8F7C6D]/22 bg-[#FFFFFF] border-x border-b">
              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <dt className="text-xs tracking-[0.14em] uppercase text-[#5C4E43] font-medium">
                  Business Name
                </dt>
                <dd className="text-sm text-[#2C2622] font-medium">
                  {CONTACT_FALLBACKS.businessName}
                </dd>
              </div>

              {CONTACT_FIELDS.map((field) => {
                const value = CONTACT_INFO[field.key].trim();
                const waDigits = value.replace(/\D/g, '');
                return (
                  <div
                    key={field.key}
                    className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <dt className="text-xs tracking-[0.14em] uppercase text-[#5C4E43] font-medium">
                      {field.label}
                    </dt>
                    <dd className="text-sm break-all">
                      {value.length > 0 ? (
                        field.key === 'phone' ? (
                          <a
                            href={`tel:${value.replace(/\s+/g, '')}`}
                            className="text-[#2C2622] font-medium tabular-nums hover:text-[#8F7C6D] transition-colors"
                          >
                            {value}
                          </a>
                        ) : field.key === 'whatsapp' ? (
                          <a
                            href={`https://wa.me/${waDigits.length === 10 ? '91' : ''}${waDigits}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#2C2622] font-medium tabular-nums hover:text-[#8F7C6D] transition-colors"
                          >
                            {value}
                          </a>
                        ) : field.key === 'email' ? (
                          <a
                            href={`mailto:${value}`}
                            className="text-[#2C2622] font-medium hover:text-[#8F7C6D] transition-colors"
                          >
                            {value}
                          </a>
                        ) : (
                          <span className="text-[#2C2622] font-medium">{value}</span>
                        )
                      ) : (
                        <span className="text-[#5C4E43]">{field.fallback}</span>
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>

          {/* Right cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[#2C2622] text-[#F7F3EC] p-9 border border-[#C8AD82]/25 min-h-[240px] flex flex-col justify-between">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#DBC49C]">Opening Soon</p>
                <h3 className="mt-2 font-display text-2xl text-[#F7F3EC]">{BRAND.fullName}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#E8DFD2]/80">
                  Call or message us on WhatsApp anytime to ask about hall booking, room rates,
                  food menu, or decoration. Map link coming soon.
                </p>
              </div>
              <p className="mt-6 pt-4 border-t border-[#C8AD82]/20 text-xs text-[#DBC49C]">
                Phone / WhatsApp:{' '}
                <a
                  href="tel:8434725406"
                  className="underline underline-offset-4 hover:text-[#F7F3EC] tabular-nums"
                >
                  8434725406
                </a>{' '}
                · Jaganpura Nath
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-9 border border-[#8F7C6D]/25 space-y-4">
              <h3 className="font-display text-2xl text-[#2C2622]">Book or Ask Online</h3>
              <p className="text-sm leading-relaxed text-[#5C4E43]">
                Fill our easy 4-step form to send your booking details on WhatsApp, or write a
                simple question on the Queries page.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('booking')}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#C8AD82] text-[#241F1B] text-xs tracking-[0.14em] uppercase font-semibold hover:bg-[#DBC49C] transition-colors cursor-pointer"
                >
                  <span>Open Booking</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('queries')}
                  className="inline-flex items-center gap-2 px-6 py-3 border border-[#8F7C6D]/45 text-[#2C2622] text-xs tracking-[0.14em] uppercase font-medium hover:border-[#2C2622] transition-colors cursor-pointer"
                >
                  <span>Open Queries</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
