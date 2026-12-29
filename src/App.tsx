/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { BackToTop } from './components/BackToTop';
import { FloatingContact } from './components/FloatingContact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SidebarNav } from './components/SidebarNav';
import { BRAND } from './config/siteConfig';
import { AboutPage } from './pages/AboutPage';
import { BanquetHallsPage } from './pages/BanquetHallsPage';
import { ContactPage } from './pages/ContactPage';
import { EnquirePage } from './pages/EnquirePage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import {
  BookingPolicyPage,
  CancellationPolicyPage,
  DisclaimerPage,
  PrivacyPolicyPage,
  SecuritySafetyPage,
  TermsPage,
} from './pages/LegalPages';
import { QueriesPage } from './pages/QueriesPage';
import { RoomsPage } from './pages/RoomsPage';
import { WeddingsPage } from './pages/WeddingsPage';
import type { EnquiryPrefill, RouteId } from './types';
import { setupMobilePinchZoomGuard } from './utils/mobileViewport';

const VALID_ROUTES: RouteId[] = [
  'home',
  'about',
  'rooms',
  'banquet-halls',
  'weddings',
  'facilities',
  'gallery',
  'booking',
  'queries',
  'contact',
  'enquire',
  'privacy',
  'terms',
  'booking-policy',
  'cancellation-policy',
  'disclaimer',
  'security-safety',
];

const ROUTE_TITLES: Record<RouteId, string> = {
  home: BRAND.fullName,
  about: `About — ${BRAND.fullName}`,
  rooms: `Rooms — ${BRAND.fullName}`,
  'banquet-halls': `Banquet Halls — ${BRAND.fullName}`,
  weddings: `Events & Weddings — ${BRAND.fullName}`,
  facilities: `Facilities — ${BRAND.fullName}`,
  gallery: `Gallery — ${BRAND.fullName}`,
  booking: `Booking — ${BRAND.fullName}`,
  queries: `Queries — ${BRAND.fullName}`,
  contact: `Contact — ${BRAND.fullName}`,
  enquire: `Booking — ${BRAND.fullName}`,
  privacy: `Privacy Policy — ${BRAND.fullName}`,
  terms: `Terms & Conditions — ${BRAND.fullName}`,
  'booking-policy': `Booking Policy — ${BRAND.fullName}`,
  'cancellation-policy': `Cancellation Policy — ${BRAND.fullName}`,
  disclaimer: `Disclaimer — ${BRAND.fullName}`,
  'security-safety': `Security & Safety — ${BRAND.fullName}`,
};

function readHashRoute(): RouteId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (VALID_ROUTES.includes(raw as RouteId)) return raw as RouteId;
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState<RouteId>(() => readHashRoute());
  const [enquiryPrefill, setEnquiryPrefill] = useState<EnquiryPrefill | undefined>(undefined);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => setupMobilePinchZoomGuard(), []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  useEffect(() => {
    const syncRoute = () => {
      const next = readHashRoute();
      setRoute(next);
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const navigate = useCallback((nextRoute: RouteId, prefill?: EnquiryPrefill) => {
    const canonical: RouteId = nextRoute === 'enquire' ? 'booking' : nextRoute;
    setEnquiryPrefill(prefill);
    setRoute(canonical);
    setMobileMenuOpen(false);
    const targetHash = canonical === 'home' ? '#/' : `#/${canonical}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const renderPage = () => {
    switch (route) {
      case 'about':
        return <AboutPage onNavigate={navigate} />;
      case 'rooms':
        return <RoomsPage onNavigate={navigate} />;
      case 'banquet-halls':
        return <BanquetHallsPage onNavigate={navigate} />;
      case 'weddings':
        return <WeddingsPage onNavigate={navigate} />;
      case 'facilities':
        return <FacilitiesPage onNavigate={navigate} />;
      case 'gallery':
        return <GalleryPage />;
      case 'queries':
        return <QueriesPage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage onNavigate={navigate} />;
      case 'booking':
      case 'enquire':
        return <EnquirePage prefill={enquiryPrefill} onNavigate={navigate} />;
      case 'privacy':
        return <PrivacyPolicyPage />;
      case 'terms':
        return <TermsPage />;
      case 'booking-policy':
        return <BookingPolicyPage />;
      case 'cancellation-policy':
        return <CancellationPolicyPage />;
      case 'disclaimer':
        return <DisclaimerPage />;
      case 'security-safety':
        return <SecuritySafetyPage />;
      case 'home':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#25201D] overflow-x-clip">
      {mapsQuotaExceeded && (
        <div
          role="alert"
          className="sticky top-0 z-50 w-full bg-amber-100 border-b border-amber-300 text-amber-950 px-4 py-2.5 text-xs sm:text-sm text-center"
        >
          <span>
            Google Maps daily request limit has been reached. You can still use the full address and
            &ldquo;Get Directions&rdquo; link.{' '}
          </span>
          <a
            href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold hover:text-amber-900"
          >
            Learn more
          </a>
        </div>
      )}

      <SidebarNav
        currentRoute={route}
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={navigate}
      />

      <div className="lg:pl-[238px] min-h-screen flex flex-col min-w-0 w-full">
        <Header
          currentRoute={route}
          isMenuOpen={mobileMenuOpen}
          onNavigate={navigate}
          onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        />
        <main className="flex-1 min-w-0 w-full">{renderPage()}</main>
        <Footer onNavigate={navigate} />
      </div>

      <BackToTop />
      <FloatingContact />
    </div>
  );
}
