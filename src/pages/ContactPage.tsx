import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BOOKING_CTA_TEXT, BRAND, CONTACT_FALLBACKS, CONTACT_INFO } from '../config/siteConfig';
import type { RouteId } from '../types';
import { InquiryForm } from '../components/InquiryForm';
import { LocationMap } from '../components/LocationMap';
import { PageHero } from '../components/PageHero';

interface ContactPageProps {
  onNavigate: (route: RouteId) => void;
}

const CONTACT_FIELDS: Array<{
  label: string;
  key: keyof typeof CONTACT_INFO;
  fallback: string;
}> = [
  { label: 'WhatsApp Booking', key: 'whatsapp', fallback: CONTACT_FALLBACKS.whatsapp },
  { label: 'Primary Contact', key: 'phone', fallback: CONTACT_FALLBACKS.phone },
  { label: 'Alternate Contact', key: 'alternatePhone', fallback: CONTACT_FALLBACKS.alternatePhone },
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
          <div className="lg:col-span-7 min-w-0">
            <p className="text-xs tracking-[0.2em] uppercase text-[#8F7C6D]">
              How to Reach Us
            </p>
            <h2 className="mt-3 font-display text-3xl text-[#2C2622]">Phone, WhatsApp &amp; Address</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C4E43] max-w-xl">
              {BOOKING_CTA_TEXT} Tap the phone number, WhatsApp, email, or map link below to reach
              us. Social media links will be added soon.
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
                    className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-6 min-w-0"
                  >
                    <dt className="text-xs tracking-[0.14em] uppercase text-[#5C4E43] font-medium shrink-0">
                      {field.label}
                    </dt>
                    <dd className={`text-sm sm:text-right min-w-0 ${field.key === 'email' ? 'break-all' : 'break-words'}`}>
                      {value.length > 0 ? (
                        field.key === 'phone' || field.key === 'alternatePhone' ? (
                          <a
                            href={`tel:+91${value.replace(/\D/g, '').slice(-10)}`}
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
                            {value}{' '}
                            <span className="text-xs font-normal text-[#7A685A]">
                              (Booking &amp; Confirmation)
                            </span>
                          </a>
                        ) : field.key === 'email' ? (
                          <a
                            href={`mailto:${value}`}
                            className="text-[#2C2622] font-medium hover:text-[#8F7C6D] transition-colors"
                          >
                            {value}
                          </a>
                        ) : field.key === 'googleMapsUrl' ? (
                          <span className="inline-flex flex-wrap items-center sm:justify-end gap-x-4 gap-y-1">
                            <a
                              href={value}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#2C2622] font-medium underline underline-offset-4 hover:text-[#8F7C6D] transition-colors"
                            >
                              Open in Google Maps
                            </a>
                            <a
                              href={CONTACT_INFO.googleMapsDirectionsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#5C4E43] font-medium underline underline-offset-4 hover:text-[#2C2622] transition-colors"
                            >
                              Get Directions
                            </a>
                          </span>
                        ) : field.key === 'instagram' ? (
                          <a
                            href={value}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit ${BRAND.shortName} on Instagram (${CONTACT_INFO.instagramHandle})`}
                            className="inline-flex items-center gap-2 text-[#2C2622] font-medium hover:text-[#8F7C6D] transition-colors group"
                          >
                            <span className="w-[19px] h-[19px] rounded-[5px] bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)] text-white inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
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
                            <span className="underline underline-offset-4 decoration-[#8F7C6D]/45 group-hover:decoration-[#2C2622]">
                              {CONTACT_INFO.instagramHandle}
                            </span>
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
          <div className="lg:col-span-5 flex flex-col gap-6 min-w-0">
            <div className="bg-[#2C2622] text-[#F7F3EC] p-6 sm:p-9 border border-[#C8AD82]/25 min-h-[240px] flex flex-col justify-between">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#DBC49C]">Opening Soon</p>
                <h3 className="mt-2 font-display text-2xl text-[#F7F3EC]">{BRAND.fullName}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#E8DFD2]/80">
                  {BOOKING_CTA_TEXT} Call or message us on WhatsApp anytime to ask about hall
                  booking, room rates, food menu, or decoration.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#C8AD82]/20 text-xs text-[#DBC49C] space-y-1.5">
                <p>
                  WhatsApp Booking:{' '}
                  <a
                    href={`https://wa.me/91${CONTACT_INFO.whatsapp.replace(/\D/g, '').slice(-10)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-[#F7F3EC] tabular-nums"
                  >
                    {CONTACT_INFO.whatsapp}
                  </a>
                </p>
                <p>
                  Alternate Contact:{' '}
                  <a
                    href={`tel:+91${CONTACT_INFO.alternatePhone.replace(/\D/g, '').slice(-10)}`}
                    className="underline underline-offset-4 hover:text-[#F7F3EC] tabular-nums"
                  >
                    {CONTACT_INFO.alternatePhone}
                  </a>
                </p>
                <p className="text-[#E8DFD2]/80 leading-relaxed">{CONTACT_INFO.fullAddress}</p>
              </div>
            </div>

            <div className="bg-[#FFFFFF] p-6 sm:p-9 border border-[#8F7C6D]/25 space-y-4">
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

      <section className="bg-[#FFFFFF] py-20 lg:py-24 border-t border-[#2C2622]/8">
        <div className="max-w-[920px] mx-auto px-6 sm:px-8 lg:px-10">
          <InquiryForm
            idPrefix="contact"
            heading="General Inquiry"
            description="Send your question about rooms, banquet halls, rates, or availability straight to our official WhatsApp chat."
          />
        </div>
      </section>

      <section className="bg-[#F7F3EC] py-20 lg:py-24 border-t border-[#2C2622]/8">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-10">
          <LocationMap variant="embedded" />
        </div>
      </section>
    </div>
  );
};
