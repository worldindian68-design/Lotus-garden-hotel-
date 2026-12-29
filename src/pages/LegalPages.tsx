import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { BRAND, CONTACT_INFO } from '../config/siteConfig';
import { PageHero } from '../components/PageHero';

export const PrivacyPolicyPage: React.FC = () => (
  <div>
    <PageHero
      eyebrow="Legal"
      title="Privacy Policy"
      description={`Simple privacy information for visitors of ${BRAND.fullName}.`}
    />
    <section className="bg-[#F7F3EC] py-20 lg:py-24">
      <div className="max-w-[820px] mx-auto px-6 sm:px-8 space-y-8 text-[#25201D]/82 text-[15px] leading-[1.8]">
        <div>
          <h2 className="font-display text-2xl text-[#2C2622] mb-3">1. How This Website Works</h2>
          <p>
            This website shows details about {BRAND.fullName}. Anything you type in the forms stays
            in your own browser — we do not save your details on any online server.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-[#2C2622] mb-3">2. Keeping Your Details Safe</h2>
          <p>
            When you send a booking message to us on WhatsApp or call us, we only use your name,
            phone number, email, and event details to help with your booking and answer your
            questions.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-[#2C2622] mb-3">3. Contact Us</h2>
          <p className="break-words">
            For any privacy question, WhatsApp {BRAND.fullName} on {CONTACT_INFO.whatsapp}, call{' '}
            {CONTACT_INFO.alternatePhone}, or email {CONTACT_INFO.email}.
          </p>
        </div>
      </div>
    </section>
  </div>
);

export const TermsPage: React.FC = () => (
  <div>
    <PageHero
      eyebrow="Legal"
      title="Terms & Conditions"
      description={`Simple rules for using the ${BRAND.fullName} website.`}
    />
    <section className="bg-[#F7F3EC] py-20 lg:py-24">
      <div className="max-w-[820px] mx-auto px-6 sm:px-8 space-y-8 text-[#25201D]/82 text-[15px] leading-[1.8]">
        <div>
          <h2 className="font-display text-2xl text-[#2C2622] mb-3">1. Sample Photos &amp; Info</h2>
          <p>
            The photos and service lists shown here give an idea of {BRAND.fullName}. Final hall
            size, prices, free dates, food menu, and decoration are confirmed directly when you
            talk to our team.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-[#2C2622] mb-3">2. No Automatic Booking</h2>
          <p>
            Filling out a form or opening WhatsApp does not automatically book your date or take any
            online payment.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-[#2C2622] mb-3">3. Brand Name &amp; Logo</h2>
          <p>
            The name {BRAND.fullName}, the logo, and all website content belong to this hotel and
            banquet hall.
          </p>
        </div>
      </div>
    </section>
  </div>
);

export const BookingPolicyPage: React.FC = () => (
  <div>
    <PageHero
      eyebrow="Policy"
      title="Booking Policy"
      description={`Easy rules for booking rooms and halls at ${BRAND.fullName}.`}
    />
    <section className="bg-[#F7F3EC] py-20 lg:py-24">
      <div className="max-w-[820px] mx-auto px-6 sm:px-8 space-y-8 text-[#25201D]/82 text-[15px] leading-[1.8]">
        <div>
          <h2 className="font-display text-2xl text-[#2C2622] mb-3">1. Call or Message First</h2>
          <p>
            All room bookings, wedding halls, and party bookings depend on whether the date is free
            and must be confirmed directly by {BRAND.fullName}.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-[#2C2622] mb-3">2. Share Correct Details</h2>
          <p>
            Please enter the right date, guest count, and hall or room choice so we can arrange
            seating, food, and decoration properly for your function.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-[#2C2622] mb-3">3. Payment Details</h2>
          <p>
            This website does not take any online payment. Total price, advance amount, and check-in
            or event timings are shared directly on WhatsApp ({CONTACT_INFO.whatsapp}) or call (
            {CONTACT_INFO.alternatePhone}).
          </p>
        </div>
      </div>
    </section>
  </div>
);

export const CancellationPolicyPage: React.FC = () => (
  <div>
    <PageHero
      eyebrow="Policy"
      title="Cancellation Policy"
      description={`Simple rules for cancelling or changing a date at ${BRAND.fullName}.`}
    />
    <section className="bg-[#F7F3EC] py-20 lg:py-24">
      <div className="max-w-[820px] mx-auto px-6 sm:px-8 space-y-8 text-[#25201D]/82 text-[15px] leading-[1.8]">
        <div>
          <h2 className="font-display text-2xl text-[#2C2622] mb-3">1. Cancellation Rules</h2>
          <p>
            Exact rules for cancelling a booking or refunding an advance amount are shared clearly
            when you confirm your booking with {BRAND.fullName}.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-[#2C2622] mb-3">2. No Online Fees</h2>
          <p>
            Because this website does not take online payments, there is no fee for sending or
            changing a booking enquiry here.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-[#2C2622] mb-3">3. Changing Your Date</h2>
          <p>
            If you need to change your event date or room count, please WhatsApp us on{' '}
            {CONTACT_INFO.whatsapp} or call {CONTACT_INFO.alternatePhone}. Date changes depend on
            free dates.
          </p>
        </div>
      </div>
    </section>
  </div>
);

export const DisclaimerPage: React.FC = () => (
  <div>
    <PageHero
      eyebrow="Legal"
      title="Disclaimer"
      description={`Important information for visitors of ${BRAND.fullName}.`}
    />
    <section className="bg-[#F7F3EC] py-20 lg:py-24">
      <div className="max-w-[820px] mx-auto px-6 sm:px-8 space-y-8 text-[#25201D]/82 text-[15px] leading-[1.8]">
        <div>
          <h2 className="font-display text-2xl text-[#2C2622] mb-3">1. Sample Photos</h2>
          <p>
            Photos shown on this website are sample images to show our style until real photos of
            the property are uploaded. Actual hall layout, lighting, and decoration may look
            different.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-[#2C2622] mb-3">2. Honest Information Only</h2>
          <p>
            We do not add fake prices, fake reviews, star ratings, or government certificates on
            this website. All final details are confirmed directly by {BRAND.fullName}.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-[#2C2622] mb-3">3. Maps &amp; Social Links</h2>
          <p className="break-words">
            WhatsApp Booking ({CONTACT_INFO.whatsapp}), Alternate Contact (
            {CONTACT_INFO.alternatePhone}), email ({CONTACT_INFO.email}), address (
            {CONTACT_INFO.fullAddress}), and interactive Google Maps directions are active. Map
            views use Google Maps Platform and are subject to Google Maps End User Terms. Social
            media links are marked Coming Soon until shared.
          </p>
        </div>
      </div>
    </section>
  </div>
);

export const SecuritySafetyPage: React.FC = () => (
  <div>
    <PageHero
      eyebrow="Security & Safety"
      title="Security, Surveillance & Guest Safety"
      description={`Simple safety, camera notice, and privacy details for ${BRAND.fullName}.`}
    />
    <section className="bg-[#F7F3EC] py-20 lg:py-24">
      <div className="max-w-[920px] mx-auto px-6 sm:px-8 space-y-8">
        <div className="p-6 bg-[#FFFFFF] border border-[#C8AD82]/40 flex items-start gap-4">
          <ShieldCheck className="w-6 h-6 text-[#8F7C6D] shrink-0 mt-0.5" strokeWidth={1.6} />
          <p className="text-sm leading-relaxed text-[#5C4E43]">
            Please Note: This page shares general safety and privacy info. It does not claim any
            government approval or certificate unless officially shared by {BRAND.fullName}.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              index: '01',
              title: 'Security & Safety Info',
              copy: 'Entry checks and staff help during weddings and parties keep guests comfortable. Exact security arrangements will be shared when the hotel opens.',
            },
            {
              index: '02',
              title: 'CCTV Camera Notice (if applicable)',
              copy: 'Where CCTV cameras are placed in common areas like the gate, lobby, hallways, or parking, a sign will inform guests. There are no cameras inside private guest rooms.',
            },
            {
              index: '03',
              title: 'Guest Safety',
              copy: 'Clear walking paths, neat seating, and helpful staff make functions safe and easy for elders, kids, and families.',
            },
            {
              index: '04',
              title: 'Privacy & Data Safety',
              copy: 'This website does not store form details online. Your phone number and message are used only when you contact us directly for your booking.',
            },
          ].map((item) => (
            <div
              key={item.index}
              className="p-7 sm:p-8 bg-[#FFFFFF] border border-[#8F7C6D]/25 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs text-[#C8AD82] tabular-nums">{item.index}.</p>
                <h2 className="mt-2 font-display text-2xl text-[#2C2622]">{item.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#25201D]/78">{item.copy}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);
