import React, { useMemo, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Copy, MessageCircle, RotateCcw } from 'lucide-react';
import { BRAND, CONTACT_INFO } from '../config/siteConfig';
import {
  EMAIL_ERROR_MESSAGE,
  MOBILE_ERROR_MESSAGE,
  buildWhatsAppUrl,
  formatOfficialWhatsAppDisplay,
  getOfficialWhatsAppNumber,
  isValidEmail,
  isValidIndianMobile,
} from '../utils/validation';

export const INQUIRY_SUBJECTS = [
  'General Question',
  'Room Booking & Rates',
  'Banquet Hall Booking',
  'Wedding & Reception',
  'Food & Catering Menu',
  'Decoration & Setup',
  'Visit the Hotel / Hall',
  'Other',
];

interface InquiryErrors {
  fullName?: string;
  mobile?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface InquiryFormProps {
  /** Optional heading override for reuse on Contact and Queries pages */
  heading?: string;
  description?: string;
  idPrefix?: string;
}

export const InquiryForm: React.FC<InquiryFormProps> = ({
  heading = 'Write Your Inquiry',
  description = 'Fill in your details below and send your inquiry directly to our official WhatsApp chat.',
  idPrefix = 'inq',
}) => {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(INQUIRY_SUBJECTS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [touchedSubmit, setTouchedSubmit] = useState(false);
  const [whatsAppOpened, setWhatsAppOpened] = useState(false);
  const [copied, setCopied] = useState(false);
  const [coolingDown, setCoolingDown] = useState(false);
  const cooldownRef = useRef<number | null>(null);

  const hasOfficialWhatsApp = getOfficialWhatsAppNumber().length >= 10;
  const waDisplay = formatOfficialWhatsAppDisplay();

  const validate = (): InquiryErrors => {
    const next: InquiryErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!isValidIndianMobile(mobile)) {
      next.mobile = MOBILE_ERROR_MESSAGE;
    }
    if (!isValidEmail(email)) {
      next.email = EMAIL_ERROR_MESSAGE;
    }
    if (!subject.trim()) {
      next.subject = 'Please select an inquiry subject.';
    }
    if (message.trim().length < 8) {
      next.message = 'Please write your message (at least 8 characters).';
    }
    return next;
  };

  const liveErrors = validate();
  const isFormValid = Object.keys(liveErrors).length === 0;

  const formattedMessage = useMemo(() => {
    return [
      BRAND.fullName,
      'CUSTOMER INQUIRY',
      '',
      `Full Name: ${fullName.trim() || '-'}`,
      `Mobile Number: +91 ${mobile.trim() || '-'}`,
      `Email Address: ${email.trim() || '-'}`,
      `Inquiry Subject: ${subject || '-'}`,
      `Message: ${message.trim() || '-'}`,
      '',
      'Note: Inquiry sent via website. Our team will respond to assist you.',
    ].join('\n');
  }, [fullName, mobile, email, subject, message]);

  const whatsAppUrl = hasOfficialWhatsApp && isFormValid ? buildWhatsAppUrl(formattedMessage) : '';

  const triggerCooldown = () => {
    setCoolingDown(true);
    setWhatsAppOpened(true);
    if (cooldownRef.current) window.clearTimeout(cooldownRef.current);
    cooldownRef.current = window.setTimeout(() => {
      setCoolingDown(false);
    }, 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouchedSubmit(true);
    const nextErrors = validate();
    setErrors(nextErrors);
  };

  const handleWhatsAppLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setTouchedSubmit(true);
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !whatsAppUrl || coolingDown) {
      e.preventDefault();
      return;
    }
    triggerCooldown();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard may be restricted; message remains visible below.
    }
  };

  const handleReset = () => {
    setFullName('');
    setMobile('');
    setEmail('');
    setSubject(INQUIRY_SUBJECTS[0]);
    setMessage('');
    setErrors({});
    setTouchedSubmit(false);
    setWhatsAppOpened(false);
    setCoolingDown(false);
    if (cooldownRef.current) window.clearTimeout(cooldownRef.current);
  };

  const clearFieldError = (field: keyof InquiryErrors) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const shownErrors: InquiryErrors = touchedSubmit ? liveErrors : errors;
  const errorCount = Object.keys(shownErrors).length;

  return (
    <div className="bg-[#FFFFFF] border border-[#8F7C6D]/25 p-5 sm:p-7 lg:p-10 min-w-0">
      <div className="mb-7 pb-5 border-b border-[#8F7C6D]/20">
        <p className="text-xs tracking-[0.18em] uppercase text-[#8F7C6D]">WhatsApp Inquiry</p>
        <h2 className="mt-2 font-display text-3xl text-[#2C2622]">{heading}</h2>
        <p className="mt-2 text-sm text-[#5C4E43]">{description}</p>
      </div>

      {touchedSubmit && errorCount > 0 && (
        <div
          role="alert"
          className="mb-6 p-4 bg-[#FDF3F1] border border-[#C98E8A] flex items-start gap-3 text-sm text-[#6E231B]"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.8} />
          <p>
            Please check the highlighted {errorCount === 1 ? 'field' : 'fields'} below before
            sending your inquiry on WhatsApp.
          </p>
        </div>
      )}

      {whatsAppOpened && (
        <div
          role="status"
          className="mb-6 p-4 bg-[#F7F3EC] border border-[#C8AD82]/60 flex items-start gap-3 text-sm text-[#2C2622]"
        >
          <CheckCircle2 className="w-5 h-5 text-[#8F7C6D] shrink-0 mt-0.5" strokeWidth={1.6} />
          <div className="space-y-1">
            <p className="font-medium">
              WhatsApp chat prepared for {waDisplay || 'our official WhatsApp number'}.
            </p>
            <p className="text-xs text-[#5C4E43]">
              Please review your message in WhatsApp and press Send. Opening WhatsApp alone does not
              confirm any booking or availability.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="sm:col-span-2">
            <label
              htmlFor={`${idPrefix}-name`}
              className="block text-xs tracking-[0.12em] uppercase text-[#5C4E43] font-medium mb-2"
            >
              Full Name <span className="text-[#8C2F23]">*</span>
            </label>
            <input
              id={`${idPrefix}-name`}
              type="text"
              autoComplete="name"
              required
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                clearFieldError('fullName');
              }}
              aria-invalid={Boolean(shownErrors.fullName)}
              aria-describedby={shownErrors.fullName ? `${idPrefix}-name-err` : undefined}
              placeholder="Enter your full name"
              className={`w-full bg-[#FFFFFF] border px-4 py-3 text-sm text-[#25201D] placeholder:text-[#8F7C6D]/65 focus:outline-none transition-colors ${
                shownErrors.fullName
                  ? 'border-[#8C2F23] focus:border-[#8C2F23]'
                  : 'border-[#8F7C6D]/35 focus:border-[#2C2622]'
              }`}
            />
            {shownErrors.fullName && (
              <p id={`${idPrefix}-name-err`} className="mt-1.5 text-xs text-[#8C2F23]">
                {shownErrors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${idPrefix}-mobile`}
              className="block text-xs tracking-[0.12em] uppercase text-[#5C4E43] font-medium mb-2"
            >
              Mobile Number <span className="text-[#8C2F23]">*</span>
            </label>
            <input
              id={`${idPrefix}-mobile`}
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              required
              value={mobile}
              onChange={(e) => {
                setMobile(e.target.value);
                clearFieldError('mobile');
              }}
              aria-invalid={Boolean(shownErrors.mobile)}
              aria-describedby={`${idPrefix}-mobile-help${shownErrors.mobile ? ` ${idPrefix}-mobile-err` : ''}`}
              placeholder="10-digit mobile number"
              className={`w-full bg-[#FFFFFF] border px-4 py-3 text-sm text-[#25201D] tabular-nums placeholder:text-[#8F7C6D]/65 focus:outline-none transition-colors ${
                shownErrors.mobile
                  ? 'border-[#8C2F23] focus:border-[#8C2F23]'
                  : 'border-[#8F7C6D]/35 focus:border-[#2C2622]'
              }`}
            />
            <p id={`${idPrefix}-mobile-help`} className="mt-1 text-[11px] text-[#7A685A]">
              Enter 10 digits only (without +91 or spaces).
            </p>
            {shownErrors.mobile && (
              <p id={`${idPrefix}-mobile-err`} className="mt-1 text-xs text-[#8C2F23] font-medium">
                {shownErrors.mobile}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${idPrefix}-email`}
              className="block text-xs tracking-[0.12em] uppercase text-[#5C4E43] font-medium mb-2"
            >
              Email Address <span className="text-[#8C2F23]">*</span>
            </label>
            <input
              id={`${idPrefix}-email`}
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearFieldError('email');
              }}
              aria-invalid={Boolean(shownErrors.email)}
              aria-describedby={`${idPrefix}-email-help${shownErrors.email ? ` ${idPrefix}-email-err` : ''}`}
              placeholder="name@example.com"
              className={`w-full bg-[#FFFFFF] border px-4 py-3 text-sm text-[#25201D] placeholder:text-[#8F7C6D]/65 focus:outline-none transition-colors ${
                shownErrors.email
                  ? 'border-[#8C2F23] focus:border-[#8C2F23]'
                  : 'border-[#8F7C6D]/35 focus:border-[#2C2622]'
              }`}
            />
            <p id={`${idPrefix}-email-help`} className="mt-1 text-[11px] text-[#7A685A]">
              Checks email format only (cannot verify inbox existence).
            </p>
            {shownErrors.email && (
              <p id={`${idPrefix}-email-err`} className="mt-1 text-xs text-[#8C2F23] font-medium">
                {shownErrors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-subject`}
            className="block text-xs tracking-[0.12em] uppercase text-[#5C4E43] font-medium mb-2"
          >
            Inquiry Subject <span className="text-[#8C2F23]">*</span>
          </label>
          <select
            id={`${idPrefix}-subject`}
            required
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              clearFieldError('subject');
            }}
            className="w-full bg-[#FFFFFF] border border-[#8F7C6D]/35 px-4 py-3 text-sm text-[#25201D] focus:border-[#2C2622] focus:outline-none"
          >
            {INQUIRY_SUBJECTS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          {shownErrors.subject && (
            <p className="mt-1.5 text-xs text-[#8C2F23]">{shownErrors.subject}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-message`}
            className="block text-xs tracking-[0.12em] uppercase text-[#5C4E43] font-medium mb-2"
          >
            Message <span className="text-[#8C2F23]">*</span>
          </label>
          <textarea
            id={`${idPrefix}-message`}
            rows={4}
            required
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              clearFieldError('message');
            }}
            aria-invalid={Boolean(shownErrors.message)}
            aria-describedby={shownErrors.message ? `${idPrefix}-message-err` : undefined}
            placeholder="Write what you want to ask about rooms, banquet halls, food, decoration, or rates."
            className={`w-full bg-[#FFFFFF] border px-4 py-3 text-sm text-[#25201D] placeholder:text-[#8F7C6D]/65 focus:outline-none resize-y transition-colors ${
              shownErrors.message
                ? 'border-[#8C2F23] focus:border-[#8C2F23]'
                : 'border-[#8F7C6D]/35 focus:border-[#2C2622]'
            }`}
          />
          {shownErrors.message && (
            <p id={`${idPrefix}-message-err`} className="mt-1.5 text-xs text-[#8C2F23]">
              {shownErrors.message}
            </p>
          )}
        </div>

        {isFormValid && (
          <div className="p-4 bg-[#F7F3EC] border border-[#8F7C6D]/25 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] tracking-[0.14em] uppercase font-medium text-[#5C4E43]">
                WhatsApp Message Preview
              </p>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 text-xs text-[#5C4E43] hover:text-[#2C2622] cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" strokeWidth={1.6} />
                <span>{copied ? 'Copied' : 'Copy Text'}</span>
              </button>
            </div>
            <pre className="whitespace-pre-wrap break-words overflow-x-auto max-w-full font-body text-xs leading-relaxed text-[#25201D]/88">
              {formattedMessage}
            </pre>
          </div>
        )}

        <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
          {!hasOfficialWhatsApp ? (
            <button
              type="button"
              disabled
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3.5 bg-[#C8AD82]/45 text-[#241F1B]/75 text-xs tracking-[0.12em] sm:tracking-[0.14em] uppercase font-semibold cursor-not-allowed min-h-[46px] text-center"
            >
              <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
              <span>SEND INQUIRY VIA WHATSAPP</span>
            </button>
          ) : isFormValid ? (
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppLinkClick}
              aria-disabled={coolingDown}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3.5 bg-[#C8AD82] text-[#241F1B] text-xs tracking-[0.12em] sm:tracking-[0.14em] uppercase font-semibold transition-colors min-h-[46px] text-center ${
                coolingDown ? 'opacity-75 pointer-events-none' : 'hover:bg-[#DBC49C]'
              }`}
            >
              <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
              <span>{coolingDown ? 'OPENING WHATSAPP...' : 'SEND INQUIRY VIA WHATSAPP'}</span>
            </a>
          ) : (
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3.5 bg-[#C8AD82] text-[#241F1B] text-xs tracking-[0.12em] sm:tracking-[0.14em] uppercase font-semibold hover:bg-[#DBC49C] transition-colors cursor-pointer min-h-[46px] text-center"
            >
              <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
              <span>SEND INQUIRY VIA WHATSAPP</span>
            </button>
          )}

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#7A685A]">
            {waDisplay && <span>WhatsApp Booking: {waDisplay}</span>}
            {CONTACT_INFO.alternatePhone && (
              <a
                href={`tel:+91${CONTACT_INFO.alternatePhone.replace(/\D/g, '').slice(-10)}`}
                className="underline underline-offset-2 hover:text-[#2C2622] tabular-nums"
              >
                Alternate: +91 {CONTACT_INFO.alternatePhone}
              </a>
            )}
            {(fullName || mobile || email || message) && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-[#2C2622] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" strokeWidth={1.6} />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};
