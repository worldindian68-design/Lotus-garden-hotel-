import React from 'react';
import { Phone } from 'lucide-react';
import { BRAND, CONTACT_INFO } from '../config/siteConfig';

const WhatsAppGlyph: React.FC<{ className?: string }> = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.82 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.65.5.24.58.82 2 .89 2.14.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z" />
  </svg>
);

export const FloatingContact: React.FC = () => {
  const phoneRaw = CONTACT_INFO.phone.trim();
  const phoneDigits = phoneRaw.replace(/\D/g, '');
  const waRaw = CONTACT_INFO.whatsapp.trim();
  const waDigits = waRaw.replace(/\D/g, '');

  const hasPhone = phoneDigits.length >= 7;
  const hasWhatsApp = waDigits.length >= 10;

  if (!hasPhone && !hasWhatsApp) return null;

  const waHref = hasWhatsApp
    ? `https://wa.me/${waDigits.length === 10 ? '91' : ''}${waDigits}?text=${encodeURIComponent(
        `${BRAND.fullName}\nHello, I want to ask about booking, hall, or room details.`,
      )}`
    : '';

  return (
    <div
      aria-label="Quick contact buttons"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] sm:bottom-[max(1.25rem,env(safe-area-inset-bottom))] sm:right-[max(1.25rem,env(safe-area-inset-right))] z-30 flex flex-col items-center gap-2.5"
    >
      {hasPhone ? (
        <a
          href={`tel:${phoneDigits.length === 10 ? `+91${phoneDigits}` : phoneDigits}`}
          aria-label={`Call ${phoneRaw}`}
          title={`Call ${phoneRaw}`}
          className="w-10 h-10 rounded-full bg-[#2C2622] text-[#DBC49C] border border-[#C8AD82]/65 hover:bg-[#3D352F] hover:text-[#F7F3EC] hover:border-[#DBC49C] inline-flex items-center justify-center shadow-md transition-transform duration-200 hover:scale-105"
        >
          <Phone className="w-[17px] h-[17px]" strokeWidth={1.8} />
        </a>
      ) : null}

      {hasWhatsApp ? (
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp ${waRaw}`}
          title={`WhatsApp ${waRaw}`}
          className="w-10 h-10 rounded-full bg-[#25D366] text-white hover:bg-[#1EBE5D] inline-flex items-center justify-center shadow-md transition-transform duration-200 hover:scale-105"
        >
          <WhatsAppGlyph className="w-[19px] h-[19px]" />
        </a>
      ) : null}
    </div>
  );
};
