import React, { useEffect, useRef, useState } from 'react';
import { Calendar, Clock, X } from 'lucide-react';
import {
  formatDisplayTime,
  fromTime12Parts,
  isoToIndianDate,
  isValidDateString,
  parseIndianDate,
  parseTime12Hour,
  toTime12Parts,
} from '../utils/validation';

interface IndianDateInputProps {
  id: string;
  valueText: string;
  valueIso: string;
  minIso?: string;
  required?: boolean;
  hasError?: boolean;
  isDark?: boolean;
  onChange: (nextIso: string, nextText: string) => void;
}

/**
 * Cross-platform Indian DD/MM/YYYY date input.
 * - Accepts manual DD/MM/YYYY entry on Android, iOS, and desktop regardless of browser locale.
 * - Synchronized Calendar button opens the native calendar picker and formats selections as DD/MM/YYYY.
 * - Never auto-resets or replaces valid/invalid manual text behind the user's back.
 */
export const IndianDateInput: React.FC<IndianDateInputProps> = ({
  id,
  valueText,
  valueIso,
  minIso,
  required,
  hasError,
  isDark = false,
  onChange,
}) => {
  const nativeDateRef = useRef<HTMLInputElement | null>(null);

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const isDeleting = raw.length < valueText.length;

    // Auto-insert slashes gently only when typing plain digits forward (DD -> DD/, DDMM -> DD/MM/)
    let formatted = raw;
    if (!isDeleting && /^\d+$/.test(raw)) {
      if (raw.length === 2 || raw.length === 4) {
        formatted = `${raw}/`;
      } else if (raw.length === 8) {
        formatted = `${raw.slice(0, 2)}/${raw.slice(2, 4)}/${raw.slice(4, 8)}`;
      }
    } else if (!isDeleting && /^\d{2}\/\d{2}$/.test(raw)) {
      formatted = `${raw}/`;
    }

    const parsedIso = parseIndianDate(formatted);
    onChange(parsedIso ?? '', formatted);
  };

  const handleTextBlur = () => {
    // Normalize valid manual entries like "5/1/2027" or "28-12-2026" to canonical "05/01/2027"
    if (valueText.trim() && valueIso && isValidDateString(valueIso)) {
      const normalized = isoToIndianDate(valueIso);
      if (normalized !== valueText) {
        onChange(valueIso, normalized);
      }
    }
  };

  const handleNativeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const iso = e.target.value;
    if (!iso) {
      onChange('', '');
      return;
    }
    if (isValidDateString(iso)) {
      onChange(iso, isoToIndianDate(iso));
    }
  };

  const openNativePicker = () => {
    const input = nativeDateRef.current;
    if (!input) return;
    try {
      if (typeof (input as HTMLInputElement & { showPicker?: () => void }).showPicker === 'function') {
        (input as HTMLInputElement & { showPicker: () => void }).showPicker();
        return;
      }
    } catch {
      // Fallback below for browsers/iframes that disallow showPicker()
    }
    input.focus();
    input.click();
  };

  const borderClass = hasError
    ? isDark
      ? 'border-[#F2B8A2] focus-within:border-[#F2B8A2]'
      : 'border-[#8C2F23] focus-within:border-[#8C2F23]'
    : isDark
      ? 'border-[#C8AD82]/35 focus-within:border-[#DBC49C]'
      : 'border-[#8F7C6D]/35 focus-within:border-[#2C2622]';

  const bgTextClass = isDark
    ? 'bg-[#241F1B] text-[#F7F3EC] placeholder:text-[#B5A495]/65'
    : 'bg-[#FFFFFF] text-[#25201D] placeholder:text-[#8F7C6D]/65';

  return (
    <div className={`relative flex items-center w-full border transition-colors ${borderClass} ${bgTextClass}`}>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        required={required}
        placeholder="DD/MM/YYYY"
        value={valueText}
        onChange={handleTextChange}
        onBlur={handleTextBlur}
        aria-invalid={hasError}
        className="w-full bg-transparent px-4 py-3 pr-11 text-sm tabular-nums focus:outline-none placeholder:text-inherit placeholder:opacity-60"
      />

      {/* Visual calendar button with overlaid synchronized native date input for reliable mobile/iframe picking */}
      <div
        className={`absolute right-0 inset-y-0 w-10 flex items-center justify-center transition-colors ${
          isDark
            ? 'text-[#DBC49C] hover:text-[#F7F3EC]'
            : 'text-[#5C4E43] hover:text-[#2C2622]'
        }`}
      >
        <Calendar className="w-4 h-4 pointer-events-none" strokeWidth={1.7} />
        <input
          ref={nativeDateRef}
          type="date"
          tabIndex={-1}
          aria-label="Open calendar date picker"
          title="Pick date from calendar"
          min={minIso}
          value={isValidDateString(valueIso) ? valueIso : ''}
          onChange={handleNativeChange}
          onClick={openNativePicker}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </div>
    </div>
  );
};

interface IndianTimeInputProps {
  id: string;
  valueText: string;
  valueHhmm: string;
  hasError?: boolean;
  isDark?: boolean;
  onChange: (nextHhmm: string, nextText: string) => void;
}

const HOURS_12 = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'));
const MINUTES_60 = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));

/**
 * Cross-platform optional 12-hour AM/PM time input.
 * - Supports both manual entry (e.g., "06:30 PM" or "18:30") and an accessible Hour / Minute / AM-PM picker.
 * - Never invents a default time; clearing restores an empty optional value.
 */
export const IndianTimeInput: React.FC<IndianTimeInputProps> = ({
  id,
  valueText,
  valueHhmm,
  hasError,
  isDark = false,
  onChange,
}) => {
  const [pickerOpen, setPickerOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const initialParts = toTime12Parts(valueHhmm);
  const [selHour, setSelHour] = useState<string>(initialParts.hour);
  const [selMinute, setSelMinute] = useState<string>(initialParts.minute);
  const [selPeriod, setSelPeriod] = useState<'AM' | 'PM'>(initialParts.period);

  useEffect(() => {
    if (valueHhmm) {
      const next = toTime12Parts(valueHhmm);
      setSelHour(next.hour);
      setSelMinute(next.minute);
      setSelPeriod(next.period);
    }
  }, [valueHhmm]);

  useEffect(() => {
    if (!pickerOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setPickerOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPickerOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [pickerOpen]);

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const parsed = parseTime12Hour(raw);
    onChange(parsed ?? '', raw);
  };

  const handleTextBlur = () => {
    // Normalize valid manual entry (e.g., "6:30pm" or "18:30") into consistent "06:30 PM"
    if (valueText.trim() && valueHhmm) {
      onChange(valueHhmm, formatDisplayTime(valueHhmm));
    }
  };

  const applyPickerSelection = (h: string, m: string, p: 'AM' | 'PM') => {
    setSelHour(h);
    setSelMinute(m);
    setSelPeriod(p);
    const hhmm = fromTime12Parts(h, m, p);
    if (hhmm) {
      onChange(hhmm, formatDisplayTime(hhmm));
    }
  };

  const handleClear = () => {
    onChange('', '');
    setPickerOpen(false);
  };

  const borderClass = hasError
    ? isDark
      ? 'border-[#F2B8A2] focus-within:border-[#F2B8A2]'
      : 'border-[#8C2F23] focus-within:border-[#8C2F23]'
    : isDark
      ? 'border-[#C8AD82]/35 focus-within:border-[#DBC49C]'
      : 'border-[#8F7C6D]/35 focus-within:border-[#2C2622]';

  const bgTextClass = isDark
    ? 'bg-[#241F1B] text-[#F7F3EC] placeholder:text-[#B5A495]/65'
    : 'bg-[#FFFFFF] text-[#25201D] placeholder:text-[#8F7C6D]/65';

  const popoverClass = isDark
    ? 'bg-[#241F1B] border-[#C8AD82]/45 text-[#F7F3EC]'
    : 'bg-[#FFFFFF] border-[#8F7C6D]/40 text-[#25201D]';

  const selectClass = isDark
    ? 'bg-[#1D1815] border border-[#C8AD82]/35 text-[#F7F3EC] px-2.5 py-2 text-sm tabular-nums focus:outline-none focus:border-[#DBC49C]'
    : 'bg-[#F7F3EC] border border-[#8F7C6D]/35 text-[#25201D] px-2.5 py-2 text-sm tabular-nums focus:outline-none focus:border-[#2C2622]';

  return (
    <div ref={wrapperRef} className="relative w-full">
      <div className={`relative flex items-center w-full border transition-colors ${borderClass} ${bgTextClass}`}>
        <input
          id={id}
          type="text"
          autoComplete="off"
          placeholder="HH:MM AM/PM"
          value={valueText}
          onChange={handleTextChange}
          onBlur={handleTextBlur}
          aria-invalid={hasError}
          className="w-full bg-transparent px-4 py-3 pr-16 text-sm tabular-nums focus:outline-none placeholder:text-inherit placeholder:opacity-60"
        />

        {valueText && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear time"
            title="Clear time"
            className={`absolute right-9 inset-y-0 w-7 flex items-center justify-center transition-colors cursor-pointer ${
              isDark ? 'text-[#B5A495] hover:text-[#F7F3EC]' : 'text-[#8F7C6D] hover:text-[#2C2622]'
            }`}
          >
            <X className="w-3.5 h-3.5" strokeWidth={1.8} />
          </button>
        )}

        <button
          type="button"
          onClick={() => setPickerOpen((prev) => !prev)}
          aria-expanded={pickerOpen}
          aria-label="Open time picker"
          title="Select hour, minute and AM/PM"
          className={`absolute right-0 inset-y-0 w-9 flex items-center justify-center transition-colors cursor-pointer ${
            isDark
              ? 'text-[#DBC49C] hover:text-[#F7F3EC]'
              : 'text-[#5C4E43] hover:text-[#2C2622]'
          }`}
        >
          <Clock className="w-4 h-4" strokeWidth={1.7} />
        </button>
      </div>

      {pickerOpen && (
        <div
          role="dialog"
          aria-label="Select time"
          className={`mt-1.5 w-full border shadow-lg p-3 sm:p-3.5 z-20 absolute left-0 right-0 ${popoverClass}`}
        >
          <p className={`text-[11px] uppercase tracking-[0.12em] mb-2.5 ${isDark ? 'text-[#DBC49C]' : 'text-[#7A685A]'}`}>
            Select Hour, Minute &amp; AM/PM
          </p>
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2 min-w-0">
            <div>
              <label htmlFor={`${id}-hr`} className={`block text-[10px] uppercase mb-1 ${isDark ? 'text-[#B5A495]' : 'text-[#7A685A]'}`}>
                Hour
              </label>
              <select
                id={`${id}-hr`}
                value={selHour}
                onChange={(e) => applyPickerSelection(e.target.value, selMinute, selPeriod)}
                className={`w-full ${selectClass}`}
              >
                {HOURS_12.map((h) => (
                  <option key={h} value={h} className="text-[#25201D] bg-white">
                    {h}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`${id}-min`} className={`block text-[10px] uppercase mb-1 ${isDark ? 'text-[#B5A495]' : 'text-[#7A685A]'}`}>
                Minute
              </label>
              <select
                id={`${id}-min`}
                value={selMinute}
                onChange={(e) => applyPickerSelection(selHour, e.target.value, selPeriod)}
                className={`w-full ${selectClass}`}
              >
                {MINUTES_60.map((m) => (
                  <option key={m} value={m} className="text-[#25201D] bg-white">
                    {m}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`${id}-ampm`} className={`block text-[10px] uppercase mb-1 ${isDark ? 'text-[#B5A495]' : 'text-[#7A685A]'}`}>
                AM / PM
              </label>
              <select
                id={`${id}-ampm`}
                value={selPeriod}
                onChange={(e) =>
                  applyPickerSelection(selHour, selMinute, e.target.value as 'AM' | 'PM')
                }
                className={`w-full ${selectClass}`}
              >
                <option value="AM" className="text-[#25201D] bg-white">
                  AM
                </option>
                <option value="PM" className="text-[#25201D] bg-white">
                  PM
                </option>
              </select>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-current/15 flex items-center justify-between gap-2 text-xs">
            <button
              type="button"
              onClick={handleClear}
              className={`underline underline-offset-4 cursor-pointer ${
                isDark ? 'text-[#B5A495] hover:text-[#F7F3EC]' : 'text-[#7A685A] hover:text-[#2C2622]'
              }`}
            >
              Clear (Optional)
            </button>
            <button
              type="button"
              onClick={() => {
                applyPickerSelection(selHour, selMinute, selPeriod);
                setPickerOpen(false);
              }}
              className="px-3.5 py-1.5 bg-[#C8AD82] text-[#241F1B] font-semibold uppercase tracking-[0.1em] text-[11px] hover:bg-[#DBC49C] transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
