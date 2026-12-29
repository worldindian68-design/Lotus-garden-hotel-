import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Building2,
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
import {
  EMAIL_ERROR_MESSAGE,
  MOBILE_ERROR_MESSAGE,
  buildWhatsAppUrl,
  calculateNights,
  formatDisplayDate,
  formatDisplayTime,
  formatOfficialWhatsAppDisplay,
  getOfficialWhatsAppNumber,
  getTodayISO,
  isoToIndianDate,
  isValidDateString,
  isValidEmail,
  isValidIndianMobile,
  isValidTimeString,
  parseIndianDateWithError,
  parseTimeWithError,
} from '../utils/validation';
import { IndianDateInput, IndianTimeInput } from './DateTimeInputs';

interface EnquiryFormProps {
  prefill?: EnquiryPrefill;
  tone?: 'light' | 'dark';
  idPrefix?: string;
}

type BookingType = 'room' | 'banquet';

interface BookingFormState {
  bookingType: BookingType;
  // Room booking fields (canonical ISO/HH:MM + raw user text for exact validation)
  checkInDate: string;
  checkInDateText: string;
  checkOutDate: string;
  checkOutDateText: string;
  checkInTime: string;
  checkInTimeText: string;
  roomCount: string;
  preferredRoom: string;
  // Banquet hall booking fields
  eventType: string;
  eventDate: string;
  eventDateText: string;
  eventTime: string;
  exactStartTime: string;
  exactStartTimeText: string;
  preferredHall: string;
  decorationRequirements: string;
  cateringRequirements: string;
  // Shared Step 1 fields
  guestCount: string;
  additionalMessage: string;
  // Step 2: Customer information
  customerName: string;
  contactNumber: string;
  email: string;
}

interface FormErrors {
  checkInDate?: string;
  checkOutDate?: string;
  checkInTime?: string;
  roomCount?: string;
  preferredRoom?: string;
  eventType?: string;
  eventDate?: string;
  eventTime?: string;
  exactStartTime?: string;
  preferredHall?: string;
  guestCount?: string;
  customerName?: string;
  contactNumber?: string;
  email?: string;
}

const BOOKING_STEPS = [
  { num: 1, title: 'Booking Details' },
  { num: 2, title: 'Your Details' },
  { num: 3, title: 'Review Summary' },
  { num: 4, title: 'Confirm & Send' },
];

const ROOM_OPTIONS = ENQUIRY_VENUE_OPTIONS.filter(
  (opt) => opt.includes('Room') || opt.includes('Suite') || opt === 'To be discussed',
);
const BANQUET_HALL_OPTIONS = ENQUIRY_VENUE_OPTIONS.filter(
  (opt) => !opt.includes('Room') && !opt.includes('Suite'),
);
const BANQUET_EVENT_OPTIONS = ENQUIRY_EVENT_OPTIONS.filter((opt) => opt !== 'Room Booking');

function detectBookingType(prefill?: EnquiryPrefill): BookingType {
  if (prefill?.eventType === 'Room Booking') return 'room';
  if (
    prefill?.preferredVenue &&
    (prefill.preferredVenue.includes('Room') || prefill.preferredVenue.includes('Suite'))
  ) {
    return 'room';
  }
  return 'banquet';
}

function createCleanFormState(prefill?: EnquiryPrefill): BookingFormState {
  const hasPrefillRoom = Boolean(
    prefill?.preferredVenue && ROOM_OPTIONS.includes(prefill.preferredVenue),
  );
  const hasPrefillHall = Boolean(
    prefill?.preferredVenue && BANQUET_HALL_OPTIONS.includes(prefill.preferredVenue),
  );
  const hasPrefillEvent = Boolean(
    prefill?.eventType && BANQUET_EVENT_OPTIONS.includes(prefill.eventType),
  );

  return {
    bookingType: detectBookingType(prefill),
    checkInDate: '',
    checkInDateText: '',
    checkOutDate: '',
    checkOutDateText: '',
    checkInTime: '',
    checkInTimeText: '',
    roomCount: '',
    preferredRoom: hasPrefillRoom ? prefill!.preferredVenue! : '',
    eventType: hasPrefillEvent ? prefill!.eventType! : '',
    eventDate: '',
    eventDateText: '',
    eventTime: '',
    exactStartTime: '',
    exactStartTimeText: '',
    preferredHall: hasPrefillHall ? prefill!.preferredVenue! : '',
    decorationRequirements: '',
    cateringRequirements: '',
    guestCount: '',
    additionalMessage: '',
    customerName: '',
    contactNumber: '',
    email: '',
  };
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  prefill,
  tone = 'light',
  idPrefix = 'bk',
}) => {
  const formTopRef = useRef<HTMLFormElement | null>(null);
  const cooldownRef = useRef<number | null>(null);
  const lastPrefillSigRef = useRef<string>('');

  const [step, setStep] = useState<number>(1);
  const [copiedBooking, setCopiedBooking] = useState(false);
  const [copiedPayment, setCopiedPayment] = useState(false);
  const [whatsAppAttempted, setWhatsAppAttempted] = useState(false);
  const [coolingDown, setCoolingDown] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  // Today's date strictly in India Standard Time (Asia/Kolkata)
  const todayISO = useMemo(() => getTodayISO(), []);

  const [form, setForm] = useState<BookingFormState>(() => {
    lastPrefillSigRef.current = `${prefill?.eventType ?? ''}|${prefill?.preferredVenue ?? ''}`;
    return createCleanFormState(prefill);
  });

  // Apply prefill only when a genuinely new prefill arrives; never overwrite manual edits or resets.
  useEffect(() => {
    const nextSig = `${prefill?.eventType ?? ''}|${prefill?.preferredVenue ?? ''}`;
    if (nextSig === '|' || nextSig === lastPrefillSigRef.current) return;
    lastPrefillSigRef.current = nextSig;

    setStep(1);
    setErrors({});
    setWhatsAppAttempted(false);
    setForm(createCleanFormState(prefill));
  }, [prefill?.eventType, prefill?.preferredVenue]);

  useEffect(() => {
    return () => {
      if (cooldownRef.current) window.clearTimeout(cooldownRef.current);
    };
  }, []);

  const hotelWaDigits = useMemo(() => getOfficialWhatsAppNumber(), []);
  const waDisplay = useMemo(() => formatOfficialWhatsAppDisplay(), []);
  const hasOfficialWhatsApp = hotelWaDigits.length >= 10;

  const isRoomBooking = form.bookingType === 'room';
  const nights = useMemo(
    () => (isRoomBooking ? calculateNights(form.checkInDate, form.checkOutDate) : 0),
    [isRoomBooking, form.checkInDate, form.checkOutDate],
  );

  /**
   * SINGLE SOURCE OF TRUTH
   * Both the Step 3 Booking Summary and Step 4 WhatsApp Message render directly
   * from this exact array, guaranteeing 100% identical data and zero mismatches.
   */
  const bookingFields = useMemo<Array<[string, string]>>(() => {
    const exactMobile = form.contactNumber.trim();
    const specialRequests = form.additionalMessage.trim() || 'None';

    if (isRoomBooking) {
      const checkInDisplay = form.checkInDate ? isoToIndianDate(form.checkInDate) : '—';
      const checkOutDisplay = form.checkOutDate
        ? `${isoToIndianDate(form.checkOutDate)}${
            nights > 0 ? ` (${nights} ${nights === 1 ? 'night' : 'nights'})` : ''
          }`
        : '—';
      const checkInTimeDisplay = form.checkInTime
        ? `${formatDisplayTime(form.checkInTime)} (IST)`
        : 'Not specified';

      return [
        ['Customer Name', form.customerName.trim() || '—'],
        ['Mobile Number', exactMobile || '—'],
        ['Email Address', form.email.trim() || '—'],
        ['Booking Type', 'Room Booking'],
        ['Preferred Room Type', form.preferredRoom || '—'],
        ['Check-in Date', checkInDisplay],
        ['Check-out Date', checkOutDisplay],
        ['Preferred Check-in Time', checkInTimeDisplay],
        ['Number of Rooms', form.roomCount.trim() || '—'],
        ['Number of Guests', form.guestCount.trim() || '—'],
        ['Special Requests', specialRequests],
      ];
    }

    const eventDateDisplay = form.eventDate ? isoToIndianDate(form.eventDate) : '—';
    const eventTimeDisplay = form.eventTime || '—';
    const exactTimeDisplay = form.exactStartTime
      ? `${formatDisplayTime(form.exactStartTime)} (IST)`
      : 'Not specified';

    return [
      ['Customer Name', form.customerName.trim() || '—'],
      ['Mobile Number', exactMobile || '—'],
      ['Email Address', form.email.trim() || '—'],
      ['Booking Type', 'Banquet Hall Booking'],
      ['Event Type', form.eventType || '—'],
      ['Preferred Banquet Hall', form.preferredHall || '—'],
      ['Event Date', eventDateDisplay],
      ['Event Time Slot', eventTimeDisplay],
      ['Exact Start Time', exactTimeDisplay],
      ['Number of Guests', form.guestCount.trim() || '—'],
      ['Decoration Requirements', form.decorationRequirements || 'Not specified'],
      ['Catering Requirements', form.cateringRequirements || 'Not specified'],
      ['Special Requests', specialRequests],
    ];
  }, [form, isRoomBooking, nights]);

  const bookingWhatsAppMessage = useMemo(() => {
    const header = isRoomBooking
      ? 'NEW ROOM BOOKING ENQUIRY'
      : 'NEW BANQUET HALL BOOKING ENQUIRY';

    return [
      BRAND.fullName,
      header,
      '',
      ...bookingFields.map(([label, value]) => `${label}: ${value}`),
      '',
      'Note: Request sent via website. Final confirmation is subject to hotel approval.',
    ].join('\n');
  }, [bookingFields, isRoomBooking]);

  const paymentWhatsAppMessage = useMemo(() => {
    const datesSummary = isRoomBooking
      ? `Check-in: ${isoToIndianDate(form.checkInDate) || '-'} | Check-out: ${isoToIndianDate(form.checkOutDate) || '-'}`
      : isoToIndianDate(form.eventDate) || '-';
    return [
      BRAND.fullName,
      'PAYMENT & ADVANCE ENQUIRY',
      '',
      `Customer Name: ${form.customerName.trim() || '-'}`,
      `Mobile Number: ${form.contactNumber.trim() || '-'}`,
      `Booking Type: ${isRoomBooking ? 'Room Booking' : 'Banquet Hall Booking'}`,
      `Booking Dates: ${datesSummary}`,
      `Number of Guests: ${form.guestCount.trim() || '-'}`,
      isRoomBooking
        ? `Number of Rooms: ${form.roomCount.trim() || '-'}`
        : `Preferred Hall: ${form.preferredHall || '-'}`,
      '',
      'Please share the booking price and advance payment details.',
    ].join('\n');
  }, [form, isRoomBooking]);

  const bookingWhatsAppUrl = hasOfficialWhatsApp ? buildWhatsAppUrl(bookingWhatsAppMessage) : '';
  const paymentWhatsAppUrl = hasOfficialWhatsApp ? buildWhatsAppUrl(paymentWhatsAppMessage) : '';

  const validateStep1 = (): FormErrors => {
    const next: FormErrors = {};
    const rawGuests = form.guestCount.trim();
    const guests = Number(rawGuests);
    if (!rawGuests || !/^\d+$/.test(rawGuests) || guests < 1 || guests > 5000) {
      next.guestCount = 'Please enter a valid number of guests (1 or more).';
    }

    if (isRoomBooking) {
      if (!form.preferredRoom) {
        next.preferredRoom = 'Please choose a room type.';
      }

      const checkInParsed = parseIndianDateWithError(form.checkInDateText);
      if (checkInParsed.error || !checkInParsed.iso) {
        next.checkInDate = checkInParsed.error || 'Please enter a valid check-in date (DD/MM/YYYY).';
      } else if (checkInParsed.iso < todayISO) {
        next.checkInDate = `Check-in date cannot be before today (${isoToIndianDate(todayISO)}).`;
      }

      const checkOutParsed = parseIndianDateWithError(form.checkOutDateText);
      if (checkOutParsed.error || !checkOutParsed.iso) {
        next.checkOutDate =
          checkOutParsed.error || 'Please enter a valid check-out date (DD/MM/YYYY).';
      } else if (checkInParsed.iso && checkOutParsed.iso <= checkInParsed.iso) {
        next.checkOutDate = 'Check-out date must be later than the check-in date.';
      }

      if (form.checkInTimeText.trim()) {
        const checkInTimeParsed = parseTimeWithError(form.checkInTimeText);
        if (checkInTimeParsed.error || !checkInTimeParsed.hhmm) {
          next.checkInTime =
            checkInTimeParsed.error || 'Please enter a valid time (e.g., 12:30 PM).';
        }
      }

      const rawRooms = form.roomCount.trim();
      const rooms = Number(rawRooms);
      if (!rawRooms || !/^\d+$/.test(rawRooms) || rooms < 1 || rooms > 50) {
        next.roomCount = 'Please enter a valid number of rooms (1 to 50).';
      }
    } else {
      if (!form.eventType) {
        next.eventType = 'Please choose an event type.';
      }
      if (!form.preferredHall) {
        next.preferredHall = 'Please choose a banquet hall.';
      }

      const eventDateParsed = parseIndianDateWithError(form.eventDateText);
      if (eventDateParsed.error || !eventDateParsed.iso) {
        next.eventDate = eventDateParsed.error || 'Please enter a valid event date (DD/MM/YYYY).';
      } else if (eventDateParsed.iso < todayISO) {
        next.eventDate = `Event date cannot be before today (${isoToIndianDate(todayISO)}).`;
      }

      if (!form.eventTime) {
        next.eventTime = 'Please select an event time slot.';
      }

      if (form.exactStartTimeText.trim()) {
        const startTimeParsed = parseTimeWithError(form.exactStartTimeText);
        if (startTimeParsed.error || !startTimeParsed.hhmm) {
          next.exactStartTime =
            startTimeParsed.error || 'Please enter a valid start time (e.g., 06:30 PM).';
        }
      }
    }

    return next;
  };

  const validateStep2 = (): FormErrors => {
    const next: FormErrors = {};
    if (form.customerName.trim().length < 2) {
      next.customerName = 'Please enter your full name.';
    }
    if (!isValidIndianMobile(form.contactNumber)) {
      next.contactNumber = MOBILE_ERROR_MESSAGE;
    }
    if (!isValidEmail(form.email)) {
      next.email = EMAIL_ERROR_MESSAGE;
    }
    return next;
  };

  const clearError = (field: keyof FormErrors) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const scrollToFormTop = () => {
    formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const handleNext = () => {
    if (step === 1) {
      const validation = validateStep1();
      setErrors(validation);
      if (Object.keys(validation).length > 0) {
        scrollToFormTop();
        return;
      }
    } else if (step === 2) {
      const validation = validateStep2();
      setErrors(validation);
      if (Object.keys(validation).length > 0) {
        scrollToFormTop();
        return;
      }
    } else if (step === 3) {
      // Re-validate everything against the exact current state before unlocking final WhatsApp step
      const step1Errors = validateStep1();
      if (Object.keys(step1Errors).length > 0) {
        setErrors(step1Errors);
        setStep(1);
        scrollToFormTop();
        return;
      }
      const step2Errors = validateStep2();
      if (Object.keys(step2Errors).length > 0) {
        setErrors(step2Errors);
        setStep(2);
        scrollToFormTop();
        return;
      }
    }

    setErrors({});
    setStep((s) => Math.min(4, s + 1));
    scrollToFormTop();
  };

  const handleBack = () => {
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
    scrollToFormTop();
  };

  const handleBookingTypeChange = (nextType: BookingType) => {
    setErrors({});
    setWhatsAppAttempted(false);
    setForm((prev) => ({ ...prev, bookingType: nextType }));
  };

  const handleConfirmWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const step1Errors = validateStep1();
    if (Object.keys(step1Errors).length > 0) {
      e.preventDefault();
      setErrors(step1Errors);
      setStep(1);
      scrollToFormTop();
      return;
    }
    const step2Errors = validateStep2();
    if (Object.keys(step2Errors).length > 0) {
      e.preventDefault();
      setErrors(step2Errors);
      setStep(2);
      scrollToFormTop();
      return;
    }
    if (!hasOfficialWhatsApp || !bookingWhatsAppUrl || coolingDown) {
      e.preventDefault();
      return;
    }

    setWhatsAppAttempted(true);
    setCoolingDown(true);
    if (cooldownRef.current) window.clearTimeout(cooldownRef.current);
    cooldownRef.current = window.setTimeout(() => {
      setCoolingDown(false);
    }, 3000);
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
      // Clipboard may be restricted; text remains visible for manual copy.
    }
  };

  const handleReset = () => {
    setErrors({});
    setStep(1);
    setWhatsAppAttempted(false);
    setCoolingDown(false);
    if (cooldownRef.current) window.clearTimeout(cooldownRef.current);
    // Completely blank fresh state — zero stale values from any previous booking
    setForm(createCleanFormState());
    scrollToFormTop();
  };

  const isDark = tone === 'dark';
  const labelClass = isDark
    ? 'block text-xs tracking-[0.12em] uppercase text-[#DBC49C] mb-2'
    : 'block text-xs tracking-[0.12em] uppercase text-[#5C4E43] mb-2 font-medium';
  const baseInputClass = isDark
    ? 'w-full bg-[#241F1B] border px-4 py-3 text-sm text-[#F7F3EC] placeholder:text-[#B5A495]/65 focus:outline-none transition-colors'
    : 'w-full bg-[#FFFFFF] border px-4 py-3 text-sm text-[#25201D] placeholder:text-[#8F7C6D]/65 focus:outline-none transition-colors';
  const getInputClass = (hasError?: string) =>
    `${baseInputClass} ${
      hasError
        ? isDark
          ? 'border-[#F2B8A2] focus:border-[#F2B8A2]'
          : 'border-[#8C2F23] focus:border-[#8C2F23]'
        : isDark
          ? 'border-[#C8AD82]/35 focus:border-[#DBC49C]'
          : 'border-[#8F7C6D]/35 focus:border-[#2C2622]'
    }`;
  const errorClass = isDark
    ? 'mt-1.5 text-xs text-[#F2B8A2] font-medium'
    : 'mt-1.5 text-xs text-[#8C2F23] font-medium';
  const helperClass = isDark
    ? 'mt-1 text-[11px] text-[#E8DFD2]/65'
    : 'mt-1 text-[11px] text-[#7A685A]';
  const surfaceBox = isDark
    ? 'bg-[#241F1B] border border-[#C8AD82]/25 text-[#E8DFD2]'
    : 'bg-[#F7F3EC] border border-[#8F7C6D]/25 text-[#25201D]';

  const errorCount = Object.keys(errors).length;

  return (
    <form
      ref={formTopRef}
      onSubmit={(e) => {
        e.preventDefault();
        if (step < 4) handleNext();
      }}
      noValidate
      className="space-y-7 scroll-mt-24"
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
                aria-current={isActive ? 'step' : undefined}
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

      {/* Inline Validation Alert Banner */}
      {errorCount > 0 && (
        <div
          role="alert"
          className={`p-4 border flex items-start gap-3 text-sm ${
            isDark
              ? 'bg-[#3A221F] border-[#F2B8A2]/60 text-[#FBE4DC]'
              : 'bg-[#FDF3F1] border-[#C98E8A] text-[#6E231B]'
          }`}
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.8} />
          <p>
            Please fix the highlighted {errorCount === 1 ? 'field' : `${errorCount} fields`} below
            before continuing.
          </p>
        </div>
      )}

      {/* STEP 1: BOOKING TYPE & RELEVANT DETAILS */}
      {step === 1 ? (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className={`text-sm ${isDark ? 'text-[#E8DFD2]/85' : 'text-[#5C4E43]'}`}>
              Step 1 of 4 — Select Room Booking or Banquet Hall Booking and enter your exact
              dates.
            </p>
            <span className={`text-[11px] ${isDark ? 'text-[#DBC49C]/80' : 'text-[#7A685A]'}`}>
              Dates follow IST ({isoToIndianDate(todayISO)})
            </span>
          </div>

          {/* Booking Type Switch */}
          <div>
            <p className={labelClass}>
              Booking Type <span className={isDark ? 'text-[#F2B8A2]' : 'text-[#8C2F23]'}>*</span>
            </p>
            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              role="radiogroup"
              aria-label="Booking type"
            >
              {(
                [
                  { id: 'room', label: 'Room Booking', sub: 'AC / Non-AC guest stay', Icon: BedDouble },
                  {
                    id: 'banquet',
                    label: 'Banquet Hall Booking',
                    sub: 'Weddings, parties & events',
                    Icon: Building2,
                  },
                ] as const
              ).map(({ id, label, sub, Icon }) => {
                const selected = form.bookingType === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => handleBookingTypeChange(id)}
                    className={`p-4 border text-left flex items-center gap-3.5 transition-colors cursor-pointer ${
                      selected
                        ? isDark
                          ? 'bg-[#C8AD82]/18 border-[#C8AD82] text-[#F7F3EC]'
                          : 'bg-[#2C2622] border-[#2C2622] text-[#F7F3EC]'
                        : isDark
                          ? 'bg-[#241F1B] border-[#C8AD82]/30 text-[#E8DFD2]/80 hover:border-[#C8AD82]/70'
                          : 'bg-[#F7F3EC] border-[#8F7C6D]/30 text-[#2C2622] hover:border-[#2C2622]'
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 shrink-0 ${selected ? 'text-[#DBC49C]' : 'text-[#C8AD82]'}`}
                      strokeWidth={1.6}
                    />
                    <span>
                      <span className="block text-sm font-medium leading-snug">{label}</span>
                      <span
                        className={`block text-xs mt-0.5 ${
                          selected
                            ? 'text-[#E8DFD2]/80'
                            : isDark
                              ? 'text-[#B5A495]'
                              : 'text-[#5C4E43]'
                        }`}
                      >
                        {sub}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {isRoomBooking ? (
            /* ROOM BOOKING FIELDS */
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <label htmlFor={`${idPrefix}-room-type`} className={labelClass}>
                  Preferred Room Type{' '}
                  <span className={isDark ? 'text-[#F2B8A2]' : 'text-[#8C2F23]'}>*</span>
                </label>
                <select
                  id={`${idPrefix}-room-type`}
                  value={form.preferredRoom}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, preferredRoom: e.target.value }));
                    clearError('preferredRoom');
                  }}
                  aria-invalid={Boolean(errors.preferredRoom)}
                  className={getInputClass(errors.preferredRoom)}
                >
                  <option value="" className="text-[#5C4E43] bg-white">
                    -- Select Room Type --
                  </option>
                  {ROOM_OPTIONS.map((option) => (
                    <option key={option} value={option} className="text-[#25201D] bg-white">
                      {option}
                    </option>
                  ))}
                </select>
                {errors.preferredRoom ? <p className={errorClass}>{errors.preferredRoom}</p> : null}
              </div>

              <div>
                <label htmlFor={`${idPrefix}-check-in`} className={labelClass}>
                  Check-in Date{' '}
                  <span className={isDark ? 'text-[#F2B8A2]' : 'text-[#8C2F23]'}>*</span>
                </label>
                <IndianDateInput
                  id={`${idPrefix}-check-in`}
                  minIso={todayISO}
                  valueText={form.checkInDateText}
                  valueIso={form.checkInDate}
                  required
                  hasError={Boolean(errors.checkInDate)}
                  isDark={isDark}
                  onChange={(nextIso, nextText) => {
                    // Never auto-clear or overwrite checkOutDate; validate it explicitly instead.
                    setForm((p) => ({
                      ...p,
                      checkInDate: nextIso,
                      checkInDateText: nextText,
                    }));
                    clearError('checkInDate');
                  }}
                />
                {form.checkInDate && isValidDateString(form.checkInDate) && !errors.checkInDate ? (
                  <p className={helperClass}>
                    Selected: {isoToIndianDate(form.checkInDate)} ({formatDisplayDate(form.checkInDate)})
                  </p>
                ) : !errors.checkInDate ? (
                  <p className={helperClass}>Format: DD/MM/YYYY or tap calendar icon.</p>
                ) : null}
                {errors.checkInDate ? <p className={errorClass}>{errors.checkInDate}</p> : null}
              </div>

              <div>
                <label htmlFor={`${idPrefix}-check-out`} className={labelClass}>
                  Check-out Date{' '}
                  <span className={isDark ? 'text-[#F2B8A2]' : 'text-[#8C2F23]'}>*</span>
                </label>
                <IndianDateInput
                  id={`${idPrefix}-check-out`}
                  minIso={form.checkInDate || todayISO}
                  valueText={form.checkOutDateText}
                  valueIso={form.checkOutDate}
                  required
                  hasError={Boolean(errors.checkOutDate)}
                  isDark={isDark}
                  onChange={(nextIso, nextText) => {
                    setForm((p) => ({
                      ...p,
                      checkOutDate: nextIso,
                      checkOutDateText: nextText,
                    }));
                    clearError('checkOutDate');
                  }}
                />
                {form.checkOutDate &&
                isValidDateString(form.checkOutDate) &&
                !errors.checkOutDate ? (
                  <p className={helperClass}>
                    Selected: {isoToIndianDate(form.checkOutDate)} ({formatDisplayDate(form.checkOutDate)})
                    {nights > 0 ? ` · ${nights} ${nights === 1 ? 'night' : 'nights'}` : ''}
                  </p>
                ) : !errors.checkOutDate ? (
                  <p className={helperClass}>Format: DD/MM/YYYY or tap calendar icon.</p>
                ) : null}
                {errors.checkOutDate ? <p className={errorClass}>{errors.checkOutDate}</p> : null}
              </div>

              <div>
                <label htmlFor={`${idPrefix}-room-count`} className={labelClass}>
                  Number of Rooms{' '}
                  <span className={isDark ? 'text-[#F2B8A2]' : 'text-[#8C2F23]'}>*</span>
                </label>
                <input
                  id={`${idPrefix}-room-count`}
                  type="number"
                  min={1}
                  max={50}
                  step={1}
                  inputMode="numeric"
                  placeholder="e.g. 2"
                  value={form.roomCount}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, roomCount: e.target.value }));
                    clearError('roomCount');
                  }}
                  aria-invalid={Boolean(errors.roomCount)}
                  className={`${getInputClass(errors.roomCount)} tabular-nums`}
                />
                {errors.roomCount ? <p className={errorClass}>{errors.roomCount}</p> : null}
              </div>

              <div>
                <label htmlFor={`${idPrefix}-guests`} className={labelClass}>
                  Number of Guests{' '}
                  <span className={isDark ? 'text-[#F2B8A2]' : 'text-[#8C2F23]'}>*</span>
                </label>
                <input
                  id={`${idPrefix}-guests`}
                  type="number"
                  min={1}
                  max={500}
                  step={1}
                  inputMode="numeric"
                  placeholder="e.g. 4"
                  value={form.guestCount}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, guestCount: e.target.value }));
                    clearError('guestCount');
                  }}
                  aria-invalid={Boolean(errors.guestCount)}
                  className={`${getInputClass(errors.guestCount)} tabular-nums`}
                />
                {errors.guestCount ? <p className={errorClass}>{errors.guestCount}</p> : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor={`${idPrefix}-check-in-time`} className={labelClass}>
                  Preferred Check-in Time (Optional)
                </label>
                <IndianTimeInput
                  id={`${idPrefix}-check-in-time`}
                  valueText={form.checkInTimeText}
                  valueHhmm={form.checkInTime}
                  hasError={Boolean(errors.checkInTime)}
                  isDark={isDark}
                  onChange={(nextHhmm, nextText) => {
                    setForm((p) => ({
                      ...p,
                      checkInTime: nextHhmm,
                      checkInTimeText: nextText,
                    }));
                    clearError('checkInTime');
                  }}
                />
                {form.checkInTime && isValidTimeString(form.checkInTime) && !errors.checkInTime ? (
                  <p className={helperClass}>
                    Selected: {formatDisplayTime(form.checkInTime)} (IST)
                  </p>
                ) : !errors.checkInTime ? (
                  <p className={helperClass}>
                    Optional — type HH:MM AM/PM (e.g., 12:30 PM) or tap the clock icon.
                  </p>
                ) : null}
                {errors.checkInTime ? <p className={errorClass}>{errors.checkInTime}</p> : null}
              </div>
            </div>
          ) : (
            /* BANQUET HALL BOOKING FIELDS */
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor={`${idPrefix}-event-type`} className={labelClass}>
                  Event Type{' '}
                  <span className={isDark ? 'text-[#F2B8A2]' : 'text-[#8C2F23]'}>*</span>
                </label>
                <select
                  id={`${idPrefix}-event-type`}
                  value={form.eventType}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, eventType: e.target.value }));
                    clearError('eventType');
                  }}
                  aria-invalid={Boolean(errors.eventType)}
                  className={getInputClass(errors.eventType)}
                >
                  <option value="" className="text-[#5C4E43] bg-white">
                    -- Select Event Type --
                  </option>
                  {BANQUET_EVENT_OPTIONS.map((option) => (
                    <option key={option} value={option} className="text-[#25201D] bg-white">
                      {option}
                    </option>
                  ))}
                </select>
                {errors.eventType ? <p className={errorClass}>{errors.eventType}</p> : null}
              </div>

              <div>
                <label htmlFor={`${idPrefix}-preferred-hall`} className={labelClass}>
                  Preferred Banquet Hall{' '}
                  <span className={isDark ? 'text-[#F2B8A2]' : 'text-[#8C2F23]'}>*</span>
                </label>
                <select
                  id={`${idPrefix}-preferred-hall`}
                  value={form.preferredHall}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, preferredHall: e.target.value }));
                    clearError('preferredHall');
                  }}
                  aria-invalid={Boolean(errors.preferredHall)}
                  className={getInputClass(errors.preferredHall)}
                >
                  <option value="" className="text-[#5C4E43] bg-white">
                    -- Select Banquet Hall --
                  </option>
                  {BANQUET_HALL_OPTIONS.map((option) => (
                    <option key={option} value={option} className="text-[#25201D] bg-white">
                      {option}
                    </option>
                  ))}
                </select>
                {errors.preferredHall ? <p className={errorClass}>{errors.preferredHall}</p> : null}
              </div>

              <div>
                <label htmlFor={`${idPrefix}-event-date`} className={labelClass}>
                  Event Date{' '}
                  <span className={isDark ? 'text-[#F2B8A2]' : 'text-[#8C2F23]'}>*</span>
                </label>
                <IndianDateInput
                  id={`${idPrefix}-event-date`}
                  minIso={todayISO}
                  valueText={form.eventDateText}
                  valueIso={form.eventDate}
                  required
                  hasError={Boolean(errors.eventDate)}
                  isDark={isDark}
                  onChange={(nextIso, nextText) => {
                    setForm((p) => ({
                      ...p,
                      eventDate: nextIso,
                      eventDateText: nextText,
                    }));
                    clearError('eventDate');
                  }}
                />
                {form.eventDate && isValidDateString(form.eventDate) && !errors.eventDate ? (
                  <p className={helperClass}>
                    Selected: {isoToIndianDate(form.eventDate)} ({formatDisplayDate(form.eventDate)})
                  </p>
                ) : !errors.eventDate ? (
                  <p className={helperClass}>Format: DD/MM/YYYY or tap calendar icon.</p>
                ) : null}
                {errors.eventDate ? <p className={errorClass}>{errors.eventDate}</p> : null}
              </div>

              <div>
                <label htmlFor={`${idPrefix}-time`} className={labelClass}>
                  Event Time Slot{' '}
                  <span className={isDark ? 'text-[#F2B8A2]' : 'text-[#8C2F23]'}>*</span>
                </label>
                <select
                  id={`${idPrefix}-time`}
                  value={form.eventTime}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, eventTime: e.target.value }));
                    clearError('eventTime');
                  }}
                  aria-invalid={Boolean(errors.eventTime)}
                  className={getInputClass(errors.eventTime)}
                >
                  <option value="" className="text-[#5C4E43] bg-white">
                    -- Select Event Time --
                  </option>
                  {EVENT_TIME_OPTIONS.map((option) => (
                    <option key={option} value={option} className="text-[#25201D] bg-white">
                      {option}
                    </option>
                  ))}
                </select>
                {errors.eventTime ? <p className={errorClass}>{errors.eventTime}</p> : null}
              </div>

              <div>
                <label htmlFor={`${idPrefix}-exact-time`} className={labelClass}>
                  Exact Start Time (Optional)
                </label>
                <IndianTimeInput
                  id={`${idPrefix}-exact-time`}
                  valueText={form.exactStartTimeText}
                  valueHhmm={form.exactStartTime}
                  hasError={Boolean(errors.exactStartTime)}
                  isDark={isDark}
                  onChange={(nextHhmm, nextText) => {
                    setForm((p) => ({
                      ...p,
                      exactStartTime: nextHhmm,
                      exactStartTimeText: nextText,
                    }));
                    clearError('exactStartTime');
                  }}
                />
                {form.exactStartTime &&
                isValidTimeString(form.exactStartTime) &&
                !errors.exactStartTime ? (
                  <p className={helperClass}>
                    Selected: {formatDisplayTime(form.exactStartTime)} (IST)
                  </p>
                ) : !errors.exactStartTime ? (
                  <p className={helperClass}>
                    Optional — type HH:MM AM/PM (e.g., 06:30 PM) or tap the clock icon.
                  </p>
                ) : null}
                {errors.exactStartTime ? (
                  <p className={errorClass}>{errors.exactStartTime}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor={`${idPrefix}-guests`} className={labelClass}>
                  Number of Guests{' '}
                  <span className={isDark ? 'text-[#F2B8A2]' : 'text-[#8C2F23]'}>*</span>
                </label>
                <input
                  id={`${idPrefix}-guests`}
                  type="number"
                  min={1}
                  max={5000}
                  step={1}
                  inputMode="numeric"
                  placeholder="e.g. 150"
                  value={form.guestCount}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, guestCount: e.target.value }));
                    clearError('guestCount');
                  }}
                  aria-invalid={Boolean(errors.guestCount)}
                  className={`${getInputClass(errors.guestCount)} tabular-nums`}
                />
                {errors.guestCount ? <p className={errorClass}>{errors.guestCount}</p> : null}
              </div>

              <div>
                <label htmlFor={`${idPrefix}-decoration`} className={labelClass}>
                  Decoration Requirements (Optional)
                </label>
                <select
                  id={`${idPrefix}-decoration`}
                  value={form.decorationRequirements}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, decorationRequirements: e.target.value }))
                  }
                  className={getInputClass()}
                >
                  <option value="" className="text-[#5C4E43] bg-white">
                    Not specified / Will discuss
                  </option>
                  {DECORATION_OPTIONS.map((option) => (
                    <option key={option} value={option} className="text-[#25201D] bg-white">
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor={`${idPrefix}-catering`} className={labelClass}>
                  Catering Requirements (Optional)
                </label>
                <select
                  id={`${idPrefix}-catering`}
                  value={form.cateringRequirements}
                  onChange={(e) => setForm((p) => ({ ...p, cateringRequirements: e.target.value }))}
                  className={getInputClass()}
                >
                  <option value="" className="text-[#5C4E43] bg-white">
                    Not specified / Will discuss
                  </option>
                  {CATERING_OPTIONS.map((option) => (
                    <option key={option} value={option} className="text-[#25201D] bg-white">
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Shared Special Requests */}
          <div>
            <label htmlFor={`${idPrefix}-message`} className={labelClass}>
              Additional Requirements / Special Requests
            </label>
            <textarea
              id={`${idPrefix}-message`}
              rows={3}
              placeholder={
                isRoomBooking
                  ? 'e.g. AC or Non-AC room preference, early check-in, extra bed.'
                  : 'e.g. Stage design, extra rooms for family, parking needs, or timing.'
              }
              value={form.additionalMessage}
              onChange={(e) => setForm((p) => ({ ...p, additionalMessage: e.target.value }))}
              className={`${getInputClass()} resize-y`}
            />
          </div>
        </div>
      ) : null}

      {/* STEP 2: ENTER CUSTOMER INFORMATION */}
      {step === 2 ? (
        <div className="space-y-6">
          <p className={`text-sm ${isDark ? 'text-[#E8DFD2]/85' : 'text-[#5C4E43]'}`}>
            Step 2 of 4 — Enter your exact full name, 10-digit mobile number, and email address.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <label htmlFor={`${idPrefix}-customer-name`} className={labelClass}>
                Customer Full Name{' '}
                <span className={isDark ? 'text-[#F2B8A2]' : 'text-[#8C2F23]'}>*</span>
              </label>
              <input
                id={`${idPrefix}-customer-name`}
                type="text"
                autoComplete="name"
                required
                placeholder="Enter your full name"
                value={form.customerName}
                onChange={(e) => {
                  setForm((p) => ({ ...p, customerName: e.target.value }));
                  clearError('customerName');
                }}
                aria-invalid={Boolean(errors.customerName)}
                aria-describedby={errors.customerName ? `${idPrefix}-name-err` : undefined}
                className={getInputClass(errors.customerName)}
              />
              {errors.customerName ? (
                <p id={`${idPrefix}-name-err`} className={errorClass}>
                  {errors.customerName}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor={`${idPrefix}-contact-number`} className={labelClass}>
                Mobile Number{' '}
                <span className={isDark ? 'text-[#F2B8A2]' : 'text-[#8C2F23]'}>*</span>
              </label>
              <input
                id={`${idPrefix}-contact-number`}
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                required
                placeholder="10-digit mobile number"
                value={form.contactNumber}
                onChange={(e) => {
                  setForm((p) => ({ ...p, contactNumber: e.target.value }));
                  clearError('contactNumber');
                }}
                aria-invalid={Boolean(errors.contactNumber)}
                aria-describedby={`${idPrefix}-mobile-help${
                  errors.contactNumber ? ` ${idPrefix}-mobile-err` : ''
                }`}
                className={`${getInputClass(errors.contactNumber)} tabular-nums`}
              />
              <p id={`${idPrefix}-mobile-help`} className={helperClass}>
                Enter exactly 10 digits (Indian mobile number, without +91).
              </p>
              {errors.contactNumber ? (
                <p id={`${idPrefix}-mobile-err`} className={errorClass}>
                  {errors.contactNumber}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor={`${idPrefix}-email`} className={labelClass}>
                Email Address{' '}
                <span className={isDark ? 'text-[#F2B8A2]' : 'text-[#8C2F23]'}>*</span>
              </label>
              <input
                id={`${idPrefix}-email`}
                type="email"
                autoComplete="email"
                required
                placeholder="name@example.com"
                value={form.email}
                onChange={(e) => {
                  setForm((p) => ({ ...p, email: e.target.value }));
                  clearError('email');
                }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={`${idPrefix}-email-help${
                  errors.email ? ` ${idPrefix}-email-err` : ''
                }`}
                className={getInputClass(errors.email)}
              />
              <p id={`${idPrefix}-email-help`} className={helperClass}>
                Format check only (cannot confirm that the inbox exists).
              </p>
              {errors.email ? (
                <p id={`${idPrefix}-email-err`} className={errorClass}>
                  {errors.email}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      {/* STEP 3: REVIEW COMPLETE BOOKING SUMMARY */}
      {step === 3 ? (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className={`text-sm ${isDark ? 'text-[#E8DFD2]/85' : 'text-[#5C4E43]'}`}>
              Step 3 of 4 — Verify every detail below. The exact same information will be sent to
              WhatsApp.
            </p>
            <div className="flex items-center gap-4 text-xs">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-[#C8AD82] hover:underline cursor-pointer"
              >
                Edit Booking Details
              </button>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="text-[#C8AD82] hover:underline cursor-pointer"
              >
                Edit Contact Info
              </button>
            </div>
          </div>

          <dl
            className={`divide-y ${isDark ? 'divide-[#C8AD82]/18' : 'divide-[#8F7C6D]/20'} ${surfaceBox}`}
          >
            {bookingFields.map(([label, val]) => (
              <div
                key={label}
                className="px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm min-w-0"
              >
                <dt
                  className={`text-xs uppercase tracking-[0.08em] ${
                    isDark ? 'text-[#DBC49C]' : 'text-[#7A685A]'
                  }`}
                >
                  {label}
                </dt>
                <dd className="sm:text-right break-words min-w-0 max-w-md tabular-nums">{val}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}

      {/* STEP 4: FINAL CONFIRMATION & SEND VIA WHATSAPP */}
      {step === 4 ? (
        <div className="space-y-6">
          <div className="space-y-1">
            <p
              className={`text-xs tracking-[0.16em] uppercase ${
                isDark ? 'text-[#DBC49C]' : 'text-[#8F7C6D]'
              }`}
            >
              Final Confirmation Screen
            </p>
            <p className={`text-sm ${isDark ? 'text-[#E8DFD2]/85' : 'text-[#5C4E43]'}`}>
              Step 4 of 4 — Tap <strong>CONFIRM &amp; SEND VIA WHATSAPP</strong> below to open
              WhatsApp with your exact booking details ready to send to{' '}
              <span className="font-medium tabular-nums">{waDisplay || 'our official number'}</span>{' '}
              (WhatsApp Booking &amp; Confirmation).
            </p>
            <p className={`text-xs ${isDark ? 'text-[#B5A495]' : 'text-[#7A685A]'}`}>
              Alternate Contact (for calls):{' '}
              <a
                href={`tel:+91${CONTACT_INFO.alternatePhone.replace(/\D/g, '').slice(-10)}`}
                className="underline underline-offset-4 hover:text-[#DBC49C] tabular-nums"
              >
                +91 {CONTACT_INFO.alternatePhone}
              </a>
            </p>
          </div>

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
              <strong>Important:</strong> Opening WhatsApp does <strong>not</strong> confirm your
              booking automatically. Please send the message inside WhatsApp —{' '}
              <strong>final booking confirmation is subject to hotel approval</strong> and room or
              hall availability.
            </p>
          </div>

          {/* Formatted Message Preview (generated from exact same bookingFields array) */}
          <div className={`p-5 ${surfaceBox}`}>
            <div className="flex items-center justify-between gap-3 mb-3">
              <p
                className={`text-xs tracking-[0.14em] uppercase font-medium ${
                  isDark ? 'text-[#DBC49C]' : 'text-[#5C4E43]'
                }`}
              >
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
              className={`whitespace-pre-wrap break-words overflow-x-auto max-w-full font-body text-xs sm:text-[13px] leading-relaxed ${
                isDark ? 'text-[#F7F3EC]/90' : 'text-[#25201D]/88'
              }`}
            >
              {bookingWhatsAppMessage}
            </pre>
          </div>

          {/* Primary WhatsApp CTA */}
          {hasOfficialWhatsApp ? (
            <div className="space-y-3">
              <a
                href={bookingWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleConfirmWhatsAppClick}
                aria-disabled={coolingDown}
                className={`w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#C8AD82] text-[#241F1B] text-xs tracking-[0.14em] uppercase font-semibold transition-colors min-h-[50px] text-center ${
                  coolingDown ? 'opacity-75 pointer-events-none' : 'hover:bg-[#DBC49C]'
                }`}
              >
                <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                <span>{coolingDown ? 'OPENING WHATSAPP...' : 'CONFIRM & SEND VIA WHATSAPP'}</span>
              </a>
              {whatsAppAttempted ? (
                <p
                  role="status"
                  className={`text-xs leading-relaxed ${isDark ? 'text-[#DBC49C]' : 'text-[#5C4E43]'}`}
                >
                  WhatsApp has been opened with your booking details for {waDisplay}. Please review
                  and press Send inside WhatsApp. Remember: final confirmation is subject to hotel
                  approval.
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
                <span>CONFIRM &amp; SEND VIA WHATSAPP</span>
              </button>
              <p className={`text-xs font-medium ${isDark ? 'text-[#DBC49C]' : 'text-[#7A685A]'}`}>
                Official WhatsApp number is not configured yet. Please use &ldquo;Copy Text&rdquo;
                above or contact the hotel directly.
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
                <dt
                  className={`text-[11px] uppercase tracking-[0.12em] ${
                    isDark ? 'text-[#B5A495]' : 'text-[#7A685A]'
                  }`}
                >
                  Booking Price
                </dt>
                <dd className="mt-1">
                  {PAYMENT_CONFIG.verifiedPriceDisplay.trim() ||
                    'Shared after checking your booking details'}
                </dd>
              </div>
              <div>
                <dt
                  className={`text-[11px] uppercase tracking-[0.12em] ${
                    isDark ? 'text-[#B5A495]' : 'text-[#7A685A]'
                  }`}
                >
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
                Final confirmation is subject to hotel approval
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
                  ? 'Next: Review Summary'
                  : 'Proceed to Confirm'}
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
            <span>Back to Review Summary</span>
          </button>
        </div>
      )}
    </form>
  );
};
