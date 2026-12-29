import React from 'react';
import { BRAND, CONTACT_INFO, PAYMENT_CONFIG } from '../config/siteConfig';
import type { EnquiryPrefill, RouteId } from '../types';
import { EnquiryForm } from '../components/EnquiryForm';
import { LotusLogo } from '../components/LotusLogo';
import { PageHero } from '../components/PageHero';

interface EnquirePageProps {
  prefill?: EnquiryPrefill;
  onNavigate?: (route: RouteId) => void;
}

export const EnquirePage: React.FC<EnquirePageProps> = ({ prefill, onNavigate }) => {
  const hasWhatsApp = CONTACT_INFO.whatsapp.replace(/\D/g, '').length >= 10;

  return (
    <div>
      <PageHero
        eyebrow="Booking"
        title="Book Your Room, Hall or Event"
        description={`Fill 4 easy steps and send your booking message straight to ${BRAND.fullName} on WhatsApp. Booking is confirmed only after our team calls or messages you.`}
        mediaKey="heroBanquet"
        mediaAlt={`Banquet hall booking at ${BRAND.fullName} (sample photo)`}
      />

      <section className="bg-[#F7F3EC] py-20 lg:py-24">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-4 space-y-6 min-w-0">
            <div className="p-5 sm:p-8 bg-[#2C2622] text-[#F7F3EC] flex flex-col items-start border border-[#C8AD82]/22 min-w-0 overflow-hidden">
              <LotusLogo variant="footer" tone="light" />
              <div className="w-12 h-px bg-[#C8AD82] my-6" />
              <h2 className="font-display text-2xl text-[#F7F3EC]">4 Easy Steps</h2>
              <ol className="mt-4 space-y-3 text-sm text-[#E8DFD2]/85">
                <li>
                  <span className="text-[#DBC49C] tabular-nums mr-2">01.</span>
                  Select room or banquet details
                </li>
                <li>
                  <span className="text-[#DBC49C] tabular-nums mr-2">02.</span>
                  Enter name, mobile &amp; email
                </li>
                <li>
                  <span className="text-[#DBC49C] tabular-nums mr-2">03.</span>
                  Review booking summary
                </li>
                <li>
                  <span className="text-[#DBC49C] tabular-nums mr-2">04.</span>
                  Confirm &amp; send via WhatsApp
                </li>
              </ol>

              <dl className="mt-6 pt-6 border-t border-[#C8AD82]/20 w-full space-y-2.5 text-xs text-[#E8DFD2]/78">
                <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
                  <dt className="text-[#DBC49C]">WhatsApp Booking</dt>
                  <dd className="text-right tabular-nums">
                    {hasWhatsApp ? `+91 ${CONTACT_INFO.whatsapp}` : 'Coming Soon'}
                  </dd>
                </div>
                <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
                  <dt className="text-[#DBC49C]">Alternate Contact</dt>
                  <dd className="text-right tabular-nums">
                    <a
                      href={`tel:+91${CONTACT_INFO.alternatePhone.replace(/\D/g, '').slice(-10)}`}
                      className="underline underline-offset-2 hover:text-[#F7F3EC]"
                    >
                      +91 {CONTACT_INFO.alternatePhone}
                    </a>
                  </dd>
                </div>
                <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
                  <dt className="text-[#DBC49C]">Price</dt>
                  <dd className="text-right">
                    {PAYMENT_CONFIG.verifiedPriceDisplay.trim() || 'Told after checking date'}
                  </dd>
                </div>
                <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
                  <dt className="text-[#DBC49C]">Confirmation</dt>
                  <dd className="text-right">Only after hotel confirms</dd>
                </div>
              </dl>

              {onNavigate ? (
                <button
                  type="button"
                  onClick={() => onNavigate('queries')}
                  className="mt-7 text-xs tracking-[0.12em] uppercase text-[#DBC49C] border-b border-[#C8AD82]/60 pb-1 hover:text-[#F7F3EC] transition-colors cursor-pointer"
                >
                  Just have a question? Open Queries →
                </button>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-8 bg-[#FFFFFF] border border-[#8F7C6D]/25 p-5 sm:p-7 lg:p-10 min-w-0">
            <EnquiryForm prefill={prefill} tone="light" idPrefix="page-bk" />
          </div>
        </div>
      </section>
    </div>
  );
};
