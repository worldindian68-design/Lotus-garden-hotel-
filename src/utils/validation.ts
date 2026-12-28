import { CONTACT_INFO } from '../config/siteConfig';

export const MOBILE_ERROR_MESSAGE = 'Please enter a valid 10-digit mobile number.';
export const EMAIL_ERROR_MESSAGE = 'Please enter a valid email address.';

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

/**
 * Returns true if the given Gregorian year is a leap year.
 */
export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/**
 * Returns exact number of days in a 1-indexed month (1..12) for the given year.
 */
export function getDaysInMonth(month: number, year: number): number {
  if (month === 2) return isLeapYear(year) ? 29 : 28;
  if (month === 4 || month === 6 || month === 9 || month === 11) return 30;
  return 31;
}

/**
 * Returns today's date in India Standard Time (Asia/Kolkata) formatted as YYYY-MM-DD.
 * Avoids browser timezone / UTC drift around midnight.
 */
export function getTodayISO(): string {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(new Date());
    const year = parts.find((p) => p.type === 'year')?.value;
    const month = parts.find((p) => p.type === 'month')?.value;
    const day = parts.find((p) => p.type === 'day')?.value;
    if (year && month && day) {
      return `${year}-${month}-${day}`;
    }
  } catch {
    // Fallback below if Intl timeZone formatting is unavailable.
  }
  const now = new Date();
  const istOffsetMs = 5.5 * 60 * 60 * 1000;
  const istDate = new Date(now.getTime() + istOffsetMs);
  const y = istDate.getUTCFullYear();
  const m = String(istDate.getUTCMonth() + 1).padStart(2, '0');
  const d = String(istDate.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Strict Indian mobile number validation:
 * - Accepts exactly 10 numeric digits.
 * - Rejects fewer or more than 10 digits.
 * - Rejects letters, spaces, symbols, or country-code prefixes typed inside the field.
 */
export function isValidIndianMobile(raw: string): boolean {
  const trimmed = raw.trim();
  return /^\d{10}$/.test(trimmed);
}

/**
 * Strict email format validation:
 * - Requires local part, single '@', domain label(s), and at least a 2-letter TLD.
 * - Rejects whitespace, missing '@', missing/invalid domains, and consecutive dots.
 * Note: Format validation cannot verify whether an inbox actually exists.
 */
export function isValidEmail(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 254) return false;
  if (trimmed.includes('..')) return false;
  const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
  return emailRegex.test(trimmed);
}

/**
 * Returns the configured official WhatsApp number in international format with +91 country code
 * (digits only for wa.me URLs, e.g., "918298520407"). Never invents a number.
 */
export function getOfficialWhatsAppNumber(): string {
  const digits = CONTACT_INFO.whatsapp.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 12 && digits.startsWith('91')) return digits;
  return digits;
}

/**
 * Returns a human-readable international display string, e.g. "+91 8298520407".
 */
export function formatOfficialWhatsAppDisplay(): string {
  const digits = getOfficialWhatsAppNumber();
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2)}`;
  }
  return CONTACT_INFO.whatsapp.trim();
}

/**
 * Builds a properly URL-encoded wa.me link targeting the hotel's official WhatsApp number.
 */
export function buildWhatsAppUrl(message: string): string {
  const waNumber = getOfficialWhatsAppNumber();
  if (!waNumber) return '';
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Checks whether a YYYY-MM-DD string represents a valid calendar date (including leap years).
 * Uses pure integer math to avoid local/DST timezone shifts.
 */
export function isValidDateString(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  if (y < 1900 || y > 2100) return false;
  if (m < 1 || m > 12) return false;
  return d >= 1 && d <= getDaysInMonth(m, y);
}

/**
 * Parses an Indian-format date string (DD/MM/YYYY) strictly and returns canonical YYYY-MM-DD.
 * Also returns a clear validation error message when invalid (month > 12, bad leap year, etc.).
 */
export function parseIndianDateWithError(
  raw: string,
): { iso: string | null; error?: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { iso: null, error: 'Please enter or select a date (DD/MM/YYYY).' };
  }

  // Strictly match DD/MM/YYYY (also allow '-' or '.' separators during manual typing)
  const match = trimmed.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
  if (!match) {
    return {
      iso: null,
      error: 'Please enter a valid date in DD/MM/YYYY format (e.g., 28/12/2026).',
    };
  }

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);

  if (year < 1900 || year > 2100) {
    return { iso: null, error: 'Please enter a valid 4-digit year (e.g., 2026).' };
  }
  if (month < 1 || month > 12) {
    return {
      iso: null,
      error: 'Invalid month. Please use DD/MM/YYYY format (month must be 01 to 12).',
    };
  }

  const maxDay = getDaysInMonth(month, year);
  if (day < 1 || day > maxDay) {
    if (month === 2 && day === 29 && !isLeapYear(year)) {
      return {
        iso: null,
        error: `${year} is not a leap year. February has only 28 days in ${year}.`,
      };
    }
    return {
      iso: null,
      error: `Invalid day. ${MONTH_NAMES[month - 1]} ${year} has only ${maxDay} days.`,
    };
  }

  const iso = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return { iso };
}

/**
 * Convenience wrapper returning canonical YYYY-MM-DD or null for DD/MM/YYYY strings.
 */
export function parseIndianDate(raw: string): string | null {
  return parseIndianDateWithError(raw).iso;
}

/**
 * Formats canonical YYYY-MM-DD to exact Indian DD/MM/YYYY format (zero timezone shift).
 */
export function isoToIndianDate(iso: string): string {
  if (!isValidDateString(iso)) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`;
}

/**
 * Formats a YYYY-MM-DD string directly to "DD Month YYYY" (e.g., "28 December 2026")
 * using pure string parsing so UTC/timezone conversion can never shift the day.
 */
export function formatDisplayDate(iso: string): string {
  if (!isValidDateString(iso)) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return `${String(d).padStart(2, '0')} ${MONTH_NAMES[m - 1]} ${y}`;
}

/**
 * Calculates exact calendar nights between two YYYY-MM-DD dates using UTC midnight math.
 * Returns 0 if either date is invalid or check-out is not strictly after check-in.
 */
export function calculateNights(checkIn: string, checkOut: string): number {
  if (!isValidDateString(checkIn) || !isValidDateString(checkOut)) return 0;
  const [y1, m1, d1] = checkIn.split('-').map(Number);
  const [y2, m2, d2] = checkOut.split('-').map(Number);
  const diffDays = Math.round(
    (Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86_400_000,
  );
  return diffDays > 0 ? diffDays : 0;
}

/**
 * Validates a 24-hour HH:MM time string (e.g., "09:30", "18:45").
 */
export function isValidTimeString(value: string): boolean {
  if (!/^\d{2}:\d{2}$/.test(value)) return false;
  const [hh, mm] = value.split(':').map(Number);
  return hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59;
}

/**
 * Parses flexible manual time input in either 12-hour AM/PM ("06:30 PM", "6:30pm", "12:05 a.m.")
 * or 24-hour ("18:30", "09:05") format and returns canonical 24-hour "HH:MM".
 */
export function parseTimeWithError(raw: string): { hhmm: string | null; error?: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { hhmm: null };
  }

  // 12-hour format with AM/PM
  const match12 = trimmed.match(/^(\d{1,2})\s*:\s*(\d{2})\s*(a\.?m\.?|p\.?m\.?)$/i);
  if (match12) {
    const h = Number(match12[1]);
    const m = Number(match12[2]);
    const isPM = match12[3].toLowerCase().startsWith('p');
    if (h < 1 || h > 12) {
      return { hhmm: null, error: 'Invalid hour. For AM/PM format, enter hours from 01 to 12.' };
    }
    if (m < 0 || m > 59) {
      return { hhmm: null, error: 'Invalid minutes. Enter minutes from 00 to 59.' };
    }
    const hour24 = isPM ? (h === 12 ? 12 : h + 12) : h === 12 ? 0 : h;
    return { hhmm: `${String(hour24).padStart(2, '0')}:${String(m).padStart(2, '0')}` };
  }

  // 24-hour fallback format (e.g., 18:30)
  const match24 = trimmed.match(/^(\d{1,2})\s*:\s*(\d{2})$/);
  if (match24) {
    const h = Number(match24[1]);
    const m = Number(match24[2]);
    if (h < 0 || h > 23) {
      return { hhmm: null, error: 'Invalid hour. Enter 01–12 with AM/PM (e.g., 06:30 PM).' };
    }
    if (m < 0 || m > 59) {
      return { hhmm: null, error: 'Invalid minutes. Enter minutes from 00 to 59.' };
    }
    return { hhmm: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}` };
  }

  return {
    hhmm: null,
    error: 'Please enter a valid time in HH:MM AM/PM format (e.g., 06:30 PM).',
  };
}

/**
 * Convenience wrapper returning canonical 24-hour HH:MM or null.
 */
export function parseTime12Hour(raw: string): string | null {
  return parseTimeWithError(raw).hhmm;
}

/**
 * Splits canonical 24-hour "HH:MM" into 12-hour picker parts.
 */
export function toTime12Parts(hhmm: string): { hour: string; minute: string; period: 'AM' | 'PM' } {
  if (!isValidTimeString(hhmm)) {
    return { hour: '12', minute: '00', period: 'PM' };
  }
  const [hh, mm] = hhmm.split(':').map(Number);
  const period: 'AM' | 'PM' = hh >= 12 ? 'PM' : 'AM';
  const hour12 = hh % 12 === 0 ? 12 : hh % 12;
  return {
    hour: String(hour12).padStart(2, '0'),
    minute: String(mm).padStart(2, '0'),
    period,
  };
}

/**
 * Combines 12-hour picker parts back into canonical 24-hour "HH:MM".
 */
export function fromTime12Parts(hour: string, minute: string, period: 'AM' | 'PM'): string | null {
  const h = Number(hour);
  const m = Number(minute);
  if (!Number.isInteger(h) || h < 1 || h > 12 || !Number.isInteger(m) || m < 0 || m > 59) {
    return null;
  }
  const hour24 = period === 'PM' ? (h === 12 ? 12 : h + 12) : h === 12 ? 0 : h;
  return `${String(hour24).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

/**
 * Formats a 24-hour HH:MM string directly into consistent 12-hour format (e.g., "06:30 PM")
 * using pure integer math with zero timezone conversion.
 */
export function formatDisplayTime(hhmm: string): string {
  if (!isValidTimeString(hhmm)) return '';
  const [hh, mm] = hhmm.split(':').map(Number);
  const period = hh >= 12 ? 'PM' : 'AM';
  const hour12 = hh % 12 === 0 ? 12 : hh % 12;
  return `${String(hour12).padStart(2, '0')}:${String(mm).padStart(2, '0')} ${period}`;
}
