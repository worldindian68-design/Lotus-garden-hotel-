import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { BRAND, QUERY_FAQS } from '../config/siteConfig';
import type { RouteId } from '../types';
import { InquiryForm } from '../components/InquiryForm';
import { PageHero } from '../components/PageHero';

interface QueriesPageProps {
  onNavigate: (route: RouteId) => void;
}

export const QueriesPage: React.FC<QueriesPageProps> = ({ onNavigate }) => {
  const [openFaq, setOpenFaq] = useState<string | null>(QUERY_FAQS[0].id);

  return (
    <div>
      <PageHero
        eyebrow="Queries"
        title="Ask a Question"
        description={`Have a question about rooms, banquet halls, food, or decoration at ${BRAND.fullName}? Read common answers or send your inquiry directly on WhatsApp.`}
        mediaKey="hotelLobby"
        mediaAlt={`Hotel lobby of ${BRAND.fullName} (sample photo)`}
      />

      <section className="bg-[#F7F3EC] py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Validated WhatsApp Inquiry Form */}
          <div className="lg:col-span-7 min-w-0">
            <InquiryForm
              idPrefix="query"
              heading="Write Your Inquiry"
              description="Fill in your name, 10-digit mobile number, email, subject, and message to send your inquiry straight to our official WhatsApp chat."
            />
          </div>

          {/* Right: Quick Answers & Booking Shortcut */}
          <div className="lg:col-span-5 space-y-6 min-w-0">
            <div className="bg-[#FFFFFF] border border-[#8F7C6D]/25 p-5 sm:p-7 lg:p-8">
              <p className="text-xs tracking-[0.18em] uppercase text-[#8F7C6D]">Quick Answers</p>
              <h2 className="mt-2 font-display text-2xl text-[#2C2622] mb-5">Common Questions</h2>
              <div className="divide-y divide-[#8F7C6D]/20">
                {QUERY_FAQS.map((faq) => {
                  const isOpen = openFaq === faq.id;
                  return (
                    <div key={faq.id} className="py-4">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                        aria-expanded={isOpen}
                        className="w-full flex items-start justify-between gap-3 text-left text-sm font-medium text-[#2C2622] hover:text-[#7A685A] transition-colors cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 mt-0.5 text-[#8F7C6D] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          strokeWidth={1.6}
                        />
                      </button>
                      {isOpen ? (
                        <p className="mt-2.5 text-sm leading-relaxed text-[#5C4E43]">
                          {faq.answer}
                        </p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#2C2622] text-[#F7F3EC] p-5 sm:p-7 lg:p-8 border border-[#C8AD82]/22">
              <h3 className="font-display text-2xl text-[#F7F3EC]">Want to Book a Date?</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#E8DFD2]/80">
                Go to our 4-step Booking page for Room Booking or Banquet Hall Booking and send
                your complete details on WhatsApp.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[#C8AD82] text-[#241F1B] text-xs tracking-[0.14em] uppercase font-semibold hover:bg-[#DBC49C] transition-colors cursor-pointer"
              >
                <span>Open Booking</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
