import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  CreditCard,
  MessageCircle,
} from 'lucide-react';
import {
  BRAND,
  CATERING_OPTIONS,
  CONTACT_INFO,
  DECORATION_OPTIONS,
  ENQUIRY_EVENT_OPTIONS,
  ENQUIRY_VENUE_OPTIONS,
  EVENT_TIME_OPTIONS,
  PAYMENT_CONFIG,
} from '../config/siteConfig';
import type { EnquiryPrefill } from '../types';

interface EnquiryFormProps {
  prefill?: EnquiryPrefill;
  tone?: 'light' | 'dark';
}

interface BookingFormState {
  // Step 1: Event details
  eventType: string;
  bookingDate: string;
  eventTime: string;
  guestCount: string;
  preferredHall: string;
  decorationRequirements: string;
  cateringRequirements: string;
  additionalMessage: string;
  // Step 2: Customer information
  customerName: string;
  contactNumber: string;
  email: string;
}

interface FormErrors {
  eventType?: string;
  bookingDate?: string;
  eventTime?: string;
  guestCount?: string;
  preferredHall?: string;
  customerName?: string;
  contactNumber?: string;
  email?: string;
}

const BOOKING_STEPS = [
  { num: 1, title: 'Event Details' },
  { num: 2, title: 'Your Details' },
  { num: 3, title: 'Check Details' },
  { num: 4, title: 'Send on WhatsApp' },
];

function getCleanWhatsAppDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({ prefill, tone = 'light' }) => {
  const [step, setStep] = useState<number>(1);
  const [copiedBooking, setCopiedBooking] = useState(false);
  const [copiedPayment, setCopiedPayment] = useState(false);
  const [whatsAppAttempted, setWhatsAppAttempted] = useState(false);

  const [form, setForm] = useState<BookingFormState>({
    eventType: prefill?.eventType || ENQUIRY_EVENT_OPTIONS[0],
    bookingDate: '',
    eventTime: EVENT_TIME_OPTIONS[2],
    guestCount: '',
    preferredHall: prefill?.preferredVenue || ENQUIRY_VENUE_OPTIONS[0],
    decorationRequirements: DECORATION_OPTIONS[0],
    cateringRequirements: CATERING_OPTIONS[0],
    additionalMessage: '',
    customerName: '',
    contactNumber: '',
    email: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (prefill?.eventType || prefill?.preferredVenue) {
      setForm((prev) => ({
        ...prev,
        eventType: prefill.eventType || prev.eventType,
        preferredHall: prefill.preferredVenue || prev.preferredHall,
      }));
    }
  }, [prefill?.eventType, prefill?.preferredVenue]);

  const hotelWaDigits = useMemo(() => getCleanWhatsAppDigits(CONTACT_INFO.whatsapp), []);
  const hasOfficialWhatsApp = hotelWaDigits.length >= 10;

  // Exact required WhatsApp message format
  const bookingWhatsAppMessage = useMemo(() => {
    return [
      BRAND.fullName,
      'NEW BOOKING ENQUIRY',
      '',
      `Customer Name: ${form.customerName.trim() || '-'}`,
      `Contact Number: ${form.contactNumber.trim() || '-'}`,
      `Email: ${form.email.trim() || '-'}`,
      `Event Type: ${form.eventType || '-'}`,
      `Booking Date: ${form.bookingDate || '-'}`,
      `Event Time: ${form.eventTime || '-'}`,
      `Guest Count: ${form.guestCount.trim() || '-'}`,
      `Preferred Hall: ${form.preferredHall || '-'}`,
      `Decoration Requirements: ${form.decorationRequirements || '-'}`,
      `Catering Requirements: ${form.cateringRequirements || '-'}`,
      `Additional Message: ${form.additionalMessage.trim() || 'None'}`,
    ].join('\n');
  }, [form]);

  const paymentWhatsAppMessage = useMemo(() => {
    return [
      BRAND.fullName,
      'PAYMENT & ADVANCE ENQUIRY',
      '',
      `Customer Name: ${form.customerName.trim() || '-'}`,
      `Contact Number: ${form.contactNumber.trim() || '-'}`,
      `Event Type: ${form.eventType || '-'}`,
      `Booking Date: ${form.bookingDate || '-'}`,
      `Guest Count: ${form.guestCount.trim() || '-'}`,
      `Preferred Hall: ${form.preferredHall || '-'}`,
      '',
      'Please share the booking price and advance payment details.',
    ].join('\n');
  }, [form]);

  const bookingWhatsAppUrl = hasOfficialWhatsApp
    ? `https://wa.me/${hotelWaDigits}?text=${encodeURIComponent(bookingWhatsAppMessage)}`
    : '';

  const paymentWhatsAppUrl = hasOfficialWhatsApp
    ? `https://wa.me/${hotelWaDigits}?text=${encodeURIComponent(paymentWhatsAppMessage)}`
    : '';

  const validateStep = (targetStep: number): FormErrors => {
    const next: FormErrors = {};
    if (targetStep === 1) {
      if (!form.eventType) next.eventType = 'Please choose an event type.';
      if (!form.bookingDate) next.bookingDate = 'Please choose a date.';
      if (!form.eventTime) next.eventTime = 'Please choose a time.';
      if (!form.guestCount.trim() || Number(form.guestCount) <= 0) {
        next.guestCount = 'Please enter how many guests will come.';
      }
      if (!form.preferredHall) next.preferredHall = 'Please choose a hall or room.';
    }
    if (targetStep === 2) {
      if (!form.customerName.trim() || form.customerName.trim().length < 2) {
        next.customerName = 'Please write your full name.';
      }
      const digits = form.contactNumber.replace(/\D/g, '');
      if (digits.length < 7 || digits.length > 15) {
        next.contactNumber = 'Please enter a valid mobile or phone number.';
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        next.email = 'Please enter a valid email address.';
      }
    }
    return next;
  };

  const handleNext = () => {
    if (step === 1 || step === 2) {
      const validation = validateStep(step);
      setErrors(validation);
      if (Object.keys(validation).length > 0) return;
    }
    setErrors({});
    setStep((s) => Math.min(4, s + 1));
  };

  const handleBack = () => {
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
  };

  const handleCopyText = async (text: string, type: 'booking' | 'payment') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'booking') {
        setCopiedBooking(true);
        window.setTimeout(() => setCopiedBooking(false), 2200);
      } else {
        setCopiedPayment(true);
        window.setTimeout(() => setCopiedPayment(false), 2200);
      }
    } catch {
      // Clipboard may be restricted in some environments; text remains visible for manual copy.
    }
  };

  const handleReset = () => {
    setErrors({});
    setStep(1);
    setWhatsAppAttempted(false);
    setForm({
      eventType: prefill?.eventType || ENQUIRY_EVENT_OPTIONS[0],
      bookingDate: '',
      eventTime: EVENT_TIME_OPTIONS[2],
      guestCount: '',
      preferredHall: prefill?.preferredVenue || ENQUIRY_VENUE_OPTIONS[0],
      decorationRequirements: DECORATION_OPTIONS[0],
      cateringRequirements: CATERING_OPTIONS[0],
      additionalMessage: '',
      customerName: '',
      contactNumber: '',
      email: '',
    });
  };

  const isDark = tone === 'dark';
  const labelClass = isDark
    ? 'block text-xs tracking-[0.12em] uppercase text-[#DBC49C] mb-2'
    : 'block text-xs tracking-[0.12em] uppercase text-[#5C4E43] mb-2 font-medium';
  const inputClass = isDark
    ? 'w-full bg-[#241F1B] border border-[#C8AD82]/35 px-4 py-3 text-sm text-[#F7F3EC] placeholder:text-[#B5A495]/65 focus:border-[#DBC49C] focus:outline-none transition-colors'
    : 'w-full bg-[#FFFFFF] border border-[#8F7C6D]/35 px-4 py-3 text-sm text-[#25201D] placeholder:text-[#8F7C6D]/65 focus:border-[#2C2622] focus:outline-none transition-colors';
  const errorClass = isDark ? 'mt-1.5 text-xs text-[#F2B8A2]' : 'mt-1.5 text-xs text-[#8C2F23]';
  const surfaceBox = isDark
    ? 'bg-[#241F1B] border border-[#C8AD82]/25 text-[#E8DFD2]'
    : 'bg-[#F7F3EC] border border-[#8F7C6D]/25 text-[#25201D]';

  const summaryRows: Array<[string, string]> = [
    ['Customer Name', form.customerName.trim() || '—'],
    ['Contact Number', form.contactNumber.trim() || '—'],
    ['Email', form.email.trim() || '—'],
    ['Event Type', form.eventType],
    ['Booking Date', form.bookingDate || '—'],
    ['Event Time', form.eventTime],
    ['Guest Count', form.guestCount.trim() || '—'],
    ['Preferred Hall', form.preferredHall],
    ['Decoration Requirements', form.decorationRequirements],
    ['Catering Requirements', form.cateringRequirements],
    ['Additional Message', form.additionalMessage.trim() || 'None'],
  ];

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (step < 4) handleNext();
      }}
      noValidate
      className="space-y-7"
    >
      {/* 4-Step Progress Indicator */}
      <div
        className={`pb-6 border-b ${isDark ? 'border-[#C8AD82]/22' : 'border-[#8F7C6D]/22'}`}
        aria-label="Booking progress"
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {BOOKING_STEPS.map((item) => {
            const isActive = step === item.num;
            const isDone = step > item.num;
            return (
              <button
                key={item.num}
                type="button"
                onClick={() => {
                  if (item.num < step) {
                    setErrors({});
                    setStep(item.num);
                  }
                }}
                className={`text-left transition-colors ${
                  item.num < step ? 'cursor-pointer' : 'cursor-default'
                }`}
              >
                <div
                  className={`h-1 mb-2.5 transition-colors ${
                    isDone || isActive
                      ? 'bg-[#C8AD82]'
                      : isDark
                        ? 'bg-[#F7F3EC]/15'
                        : 'bg-[#8F7C6D]/22'
                  }`}
                />
                <div className="flex items-center gap-2">
                  <span
                    className={`w-5 h-5 text-[11px] font-semibold tabular-nums inline-flex items-center justify-center shrink-0 ${
                      isDone
                        ? 'bg-[#C8AD82] text-[#241F1B]'
                        : isActive
                          ? isDark
                            ? 'border border-[#DBC49C] text-[#DBC49C]'
                            : 'border border-[#2C2622] text-[#2C2622]'
                          : isDark
                            ? 'border border-[#F7F3EC]/25 text-[#F7F3EC]/50'
                            : 'border border-[#8F7C6D]/40 text-[#8F7C6D]'
                    }`}
                  >
                    {isDone ? <Check className="w-3 h-3" strokeWidth={2.4} /> : item.num}
                  </span>
                  <span
                    className={`text-[11px] sm:text-xs font-medium leading-tight ${
                      isActive
                        ? isDark
                          ? 'text-[#F7F3EC]'
                          : 'text-[#2C2622]'
                        : isDone
                          ? 'text-[#C8AD82]'
                          : isDark
                            ? 'text-[#F7F3EC]/50'
                            : 'text-[#8F7C6D]'
                    }`}
                  >
                    {item.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* STEP 1: SELECT EVENT DETAILS */}
      {step === 1 ? (
        <div className="space-y-6">
          <p className={`text-sm ${isDark ? 'text-[#E8DFD2]/85' : 'text-[#5C4E43]'}`}>
            Step 1 of 4 — Choose your event date, time, hall or room, food, and decoration.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="bk-event-type" className={labelClass}>
                Event Type *
              </label>
              <select
                id="bk-event-type"
                value={form.eventType}
                onChange={(e) => setForm((p) => ({ ...p, eventType: e.target.value }))}
                className={inputClass}
              >
                {ENQUIRY_EVENT_OPTIONS.map((option) => (
                  <option key={option} value={option} className="text-[#25201D] bg-white">
                    {option}
                  </option>
                ))}
              </select>
              {errors.eventType ? <p className={errorClass}>{errors.eventType}</p> : null}
            </div>

            <div>
              <label htmlFor="bk-preferred-hall" className={labelClass}>
                Preferred Banquet Hall / Room *
              </label>
              <select
                id="bk-preferred-hall"
                value={form.preferredHall}
                onChange={(e) => setForm((p) => ({ ...p, preferredHall: e.target.value }))}
                className={inputClass}
              >
                {ENQUIRY_VENUE_OPTIONS.map((option) => (
                  <option key={option} value={option} className="text-[#25201D] bg-white">
                    {option}
                  </option>
                ))}
              </select>
              {errors.preferredHall ? <p className={errorClass}>{errors.preferredHall}</p> : null}
            </div>

            <div>
              <label htmlFor="bk-date" className={labelClass}>
                Booking Date *
              </label>
              <input
                id="bk-date"
                type="date"
                value={form.bookingDate}
                onChange={(e) => setForm((p) => ({ ...p, bookingDate: e.target.value }))}
                aria-invalid={Boolean(errors.bookingDate)}
                className={`${inputClass} tabular-nums`}
              />
              {errors.bookingDate ? <p className={errorClass}>{errors.bookingDate}</p> : null}
            </div>

            <div>
              <label htmlFor="bk-time" className={labelClass}>
                Event Time *
              </label>
              <select
                id="bk-time"
                value={form.eventTime}
                onChange={(e) => setForm((p) => ({ ...p, eventTime: e.target.value }))}
                className={inputClass}
              >
                {EVENT_TIME_OPTIONS.map((option) => (
                  <option key={option} value={option} className="text-[#25201D] bg-white">
                    {option}
                  </option>
                ))}
              </select>
              {errors.eventTime ? <p className={errorClass}>{errors.eventTime}</p> : null}
            </div>

            <div>
              <label htmlFor="bk-guests" className={labelClass}>
                Number of Guests *
              </label>
              <input
                id="bk-guests"
                type="number"
                min={1}
                placeholder="e.g. 150"
                value={form.guestCount}
                onChange={(e) => setForm((p) => ({ ...p, guestCount: e.target.value }))}
                aria-invalid={Boolean(errors.guestCount)}
                className={`${inputClass} tabular-nums`}
              />
              {errors.guestCount ? <p className={errorClass}>{errors.guestCount}</p> : null}
            </div>

            <div>
              <label htmlFor="bk-decoration" className={labelClass}>
                Decoration Requirements
              </label>
              <select
                id="bk-decoration"
                value={form.decorationRequirements}
                onChange={(e) => setForm((p) => ({ ...p, decorationRequirements: e.target.value }))}
                className={inputClass}
              >
                {DECORATION_OPTIONS.map((option) => (
                  <option key={option} value={option} className="text-[#25201D] bg-white">
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="bk-catering" className={labelClass}>
                Catering Requirements
              </label>
              <select
                id="bk-catering"
                value={form.cateringRequirements}
                onChange={(e) => setForm((p) => ({ ...p, cateringRequirements: e.target.value }))}
                className={inputClass}
              >
                {CATERING_OPTIONS.map((option) => (
                  <option key={option} value={option} className="text-[#25201D] bg-white">
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="bk-message" className={labelClass}>
                Additional Message
              </label>
              <textarea
                id="bk-message"
                rows={3}
                placeholder="Write any special request like stage design, extra rooms, or timing."
                value={form.additionalMessage}
                onChange={(e) => setForm((p) => ({ ...p, additionalMessage: e.target.value }))}
                className={`${inputClass} resize-y`}
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* STEP 2: ENTER CUSTOMER INFORMATION */}
      {step === 2 ? (
        <div className="space-y-6">
          <p className={`text-sm ${isDark ? 'text-[#E8DFD2]/85' : 'text-[#5C4E43]'}`}>
            Step 2 of 4 — Fill in your name, phone number, and email so our team can call or message
            you back.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <label htmlFor="bk-customer-name" className={labelClass}>
                Customer Full Name *
              </label>
              <input
                id="bk-customer-name"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                value={form.customerName}
                onChange={(e) => setForm((p) => ({ ...p, customerName: e.target.value }))}
                aria-invalid={Boolean(errors.customerName)}
                className={inputClass}
              />
              {errors.customerName ? <p className={errorClass}>{errors.customerName}</p> : null}
            </div>

            <div>
              <label htmlFor="bk-contact-number" className={labelClass}>
                Contact Number *
              </label>
              <input
                id="bk-contact-number"
                type="tel"
                autoComplete="tel"
                placeholder="Enter mobile or phone number"
                value={form.contactNumber}
                onChange={(e) => setForm((p) => ({ ...p, contactNumber: e.target.value }))}
                aria-invalid={Boolean(errors.contactNumber)}
                className={inputClass}
              />
              {errors.contactNumber ? <p className={errorClass}>{errors.contactNumber}</p> : null}
            </div>

            <div>
              <label htmlFor="bk-email" className={labelClass}>
                Email Address *
              </label>
              <input
                id="bk-email"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                aria-invalid={Boolean(errors.email)}
                className={inputClass}
              />
              {errors.email ? <p className={errorClass}>{errors.email}</p> : null}
            </div>
          </div>
        </div>
      ) : null}

      {/* STEP 3: REVIEW COMPLETE BOOKING DETAILS */}
      {step === 3 ? (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className={`text-sm ${isDark ? 'text-[#E8DFD2]/85' : 'text-[#5C4E43]'}`}>
              Step 3 of 4 — Please check all your details carefully before opening WhatsApp.
            </p>
            <div className="flex items-center gap-4 text-xs">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-[#C8AD82] hover:underline cursor-pointer"
              >
                Change Event
              </button>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="text-[#C8AD82] hover:underline cursor-pointer"
              >
                Change Name/Phone
              </button>
            </div>
          </div>

          <dl className={`divide-y ${isDark ? 'divide-[#C8AD82]/18' : 'divide-[#8F7C6D]/20'} ${surfaceBox}`}>
            {summaryRows.map(([label, val]) => (
              <div
                key={label}
                className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
              >
                <dt className={`text-xs uppercase tracking-[0.08em] ${isDark ? 'text-[#DBC49C]' : 'text-[#7A685A]'}`}>
                  {label}
                </dt>
                <dd className="sm:text-right break-words max-w-md">{val}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}

      {/* STEP 4: SEND BOOKING ENQUIRY TO WHATSAPP + PAYMENT DETAILS */}
      {step === 4 ? (
        <div className="space-y-6">
          <p className={`text-sm ${isDark ? 'text-[#E8DFD2]/85' : 'text-[#5C4E43]'}`}>
            Step 4 of 4 — Your WhatsApp message is ready. Tap the green/gold button below, check the
            message in WhatsApp, and press Send.
          </p>

          {/* Important verification disclaimer */}
          <div
            className={`p-4 flex items-start gap-3 text-xs leading-relaxed border ${
              isDark
                ? 'bg-[#241F1B] border-[#C8AD82]/40 text-[#E8DFD2]'
                : 'bg-[#F7F3EC] border-[#C8AD82]/60 text-[#2C2622]'
            }`}
          >
            <AlertCircle className="w-4 h-4 text-[#C8AD82] shrink-0 mt-0.5" strokeWidth={1.7} />
            <p>
              <strong>Note:</strong> Just opening WhatsApp does not confirm your booking. Your
              booking is confirmed <strong>only after {BRAND.fullName} calls or messages you</strong>.
            </p>
          </div>

          {/* Formatted Message Preview */}
          <div className={`p-5 ${surfaceBox}`}>
            <div className="flex items-center justify-between gap-3 mb-3">
              <p className={`text-xs tracking-[0.14em] uppercase font-medium ${isDark ? 'text-[#DBC49C]' : 'text-[#5C4E43]'}`}>
                Prepared WhatsApp Message
              </p>
              <button
                type="button"
                onClick={() => handleCopyText(bookingWhatsAppMessage, 'booking')}
                className={`inline-flex items-center gap-1.5 text-xs cursor-pointer ${
                  isDark ? 'text-[#DBC49C] hover:text-[#F7F3EC]' : 'text-[#5C4E43] hover:text-[#2C2622]'
                }`}
              >
                <Copy className="w-3.5 h-3.5" strokeWidth={1.6} />
                <span>{copiedBooking ? 'Copied' : 'Copy Text'}</span>
              </button>
            </div>
            <pre
              className={`whitespace-pre-wrap font-body text-xs sm:text-[13px] leading-relaxed ${
                isDark ? 'text-[#F7F3EC]/90' : 'text-[#25201D]/88'
              }`}
            >
              {bookingWhatsAppMessage}
            </pre>
          </div>

          {/* Primary WhatsApp CTA or Coming Soon state */}
          {hasOfficialWhatsApp ? (
            <div className="space-y-3">
              <a
                href={bookingWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setWhatsAppAttempted(true)}
                className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#C8AD82] text-[#241F1B] text-xs tracking-[0.14em] uppercase font-semibold hover:bg-[#DBC49C] transition-colors min-h-[50px] text-center"
              >
                <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                <span>Send Booking Details to WhatsApp</span>
              </a>
              {whatsAppAttempted ? (
                <p className={`text-xs ${isDark ? 'text-[#DBC49C]' : 'text-[#5C4E43]'}`}>
                  WhatsApp is open with your message ready. Please press Send inside WhatsApp. Our
                  team will contact you to confirm.
                </p>
              ) : null}
            </div>
          ) : (
            <div className="space-y-3">
              <button
                type="button"
                disabled
                className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#C8AD82]/45 text-[#241F1B]/75 text-xs tracking-[0.14em] uppercase font-semibold cursor-not-allowed min-h-[50px] text-center"
              >
                <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                <span>Send Booking Details to WhatsApp</span>
              </button>
              <p className={`text-xs font-medium ${isDark ? 'text-[#DBC49C]' : 'text-[#7A685A]'}`}>
                WhatsApp Contact Coming Soon — Once the official WhatsApp number is added in{' '}
                <code className="text-current">CONTACT_INFO.whatsapp</code>, this button will open
                WhatsApp directly with your formatted booking message. Use &ldquo;Copy Text&rdquo;
                above to preview or share it manually.
              </p>
            </div>
          )}

          {/* Configurable PAYMENT DETAILS Section */}
          <div
            className={`p-6 border space-y-4 ${
              isDark ? 'bg-[#211C19] border-[#C8AD82]/28' : 'bg-[#FFFFFF] border-[#8F7C6D]/30'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <CreditCard className="w-4 h-4 text-[#C8AD82]" strokeWidth={1.6} />
              <h3 className={`font-display text-xl ${isDark ? 'text-[#F7F3EC]' : 'text-[#2C2622]'}`}>
                Payment Details
              </h3>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <dt className={`text-[11px] uppercase tracking-[0.12em] ${isDark ? 'text-[#B5A495]' : 'text-[#7A685A]'}`}>
                  Booking Price
                </dt>
                <dd className="mt-1">
                  {PAYMENT_CONFIG.verifiedPriceDisplay.trim() ||
                    'Told after checking your event details'}
                </dd>
              </div>
              <div>
                <dt className={`text-[11px] uppercase tracking-[0.12em] ${isDark ? 'text-[#B5A495]' : 'text-[#7A685A]'}`}>
                  Advance Payment
                </dt>
                <dd className="mt-1">
                  {PAYMENT_CONFIG.advancePaymentRequirement.trim() ||
                    'Confirmed directly with the hotel team'}
                </dd>
              </div>
            </dl>

            <p className={`text-xs leading-relaxed ${isDark ? 'text-[#E8DFD2]/75' : 'text-[#5C4E43]'}`}>
              {PAYMENT_CONFIG.paymentNote} This website does not ask for UPI, QR code, bank details,
              or card payments online.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {hasOfficialWhatsApp ? (
                <a
                  href={paymentWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 px-5 py-3 text-xs tracking-[0.12em] uppercase font-medium border transition-colors min-h-[42px] ${
                    isDark
                      ? 'border-[#DBC49C]/65 text-[#DBC49C] hover:bg-[#3D352F]'
                      : 'border-[#2C2622]/45 text-[#2C2622] hover:bg-[#F7F3EC]'
                  }`}
                >
                  <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.6} />
                  <span>Payment Enquiry on WhatsApp</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className={`inline-flex items-center justify-center gap-2 px-5 py-3 text-xs tracking-[0.12em] uppercase font-medium border cursor-not-allowed opacity-70 min-h-[42px] ${
                    isDark
                      ? 'border-[#C8AD82]/40 text-[#DBC49C]'
                      : 'border-[#8F7C6D]/45 text-[#5C4E43]'
                  }`}
                >
                  <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.6} />
                  <span>Payment Enquiry on WhatsApp</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => handleCopyText(paymentWhatsAppMessage, 'payment')}
                className={`text-xs underline underline-offset-4 cursor-pointer ${
                  isDark ? 'text-[#B5A495] hover:text-[#DBC49C]' : 'text-[#7A685A] hover:text-[#2C2622]'
                }`}
              >
                {copiedPayment ? 'Payment Enquiry Copied' : 'Copy Payment Enquiry'}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className={`text-xs tracking-[0.12em] uppercase underline underline-offset-4 cursor-pointer ${
              isDark ? 'text-[#B5A495] hover:text-[#DBC49C]' : 'text-[#7A685A] hover:text-[#2C2622]'
            }`}
          >
            Start a New Booking Enquiry
          </button>
        </div>
      ) : null}

      {/* Navigation Buttons (Steps 1–3) */}
      {step < 4 ? (
        <div
          className={`pt-5 border-t flex flex-wrap items-center justify-between gap-4 ${
            isDark ? 'border-[#C8AD82]/20' : 'border-[#8F7C6D]/22'
          }`}
        >
          <div>
            {step > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className={`inline-flex items-center gap-2 px-5 py-3 text-xs tracking-[0.12em] uppercase font-medium border transition-colors cursor-pointer min-h-[44px] ${
                  isDark
                    ? 'border-[#C8AD82]/40 text-[#F7F3EC] hover:border-[#DBC49C] hover:text-[#DBC49C]'
                    : 'border-[#8F7C6D]/45 text-[#2C2622] hover:border-[#2C2622]'
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.6} />
                <span>Back</span>
              </button>
            ) : (
              <span className={`text-xs ${isDark ? 'text-[#B5A495]' : 'text-[#8F7C6D]'}`}>
                Booking confirmed only after hotel confirmation
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#C8AD82] text-[#241F1B] text-xs tracking-[0.14em] font-semibold uppercase hover:bg-[#DBC49C] transition-colors cursor-pointer min-h-[44px]"
          >
            <span>
              {step === 1
                ? 'Next: Your Details'
                : step === 2
                  ? 'Next: Check Details'
                  : 'Next: Open WhatsApp'}
            </span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
          </button>
        </div>
      ) : (
        <div
          className={`pt-4 border-t flex items-center justify-start ${
            isDark ? 'border-[#C8AD82]/20' : 'border-[#8F7C6D]/22'
          }`}
        >
          <button
            type="button"
            onClick={handleBack}
            className={`inline-flex items-center gap-2 px-5 py-3 text-xs tracking-[0.12em] uppercase font-medium border transition-colors cursor-pointer min-h-[44px] ${
              isDark
                ? 'border-[#C8AD82]/40 text-[#F7F3EC] hover:border-[#DBC49C] hover:text-[#DBC49C]'
                : 'border-[#8F7C6D]/45 text-[#2C2622] hover:border-[#2C2622]'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.6} />
            <span>Back to Check Details</span>
          </button>
        </div>
      )}
    </form>
  );
};
