import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  MessageCircle,
  Loader2,
  Info,
} from 'lucide-react';
import {
  BOOKING_CTA_TEXT,
  BRAND,
  CONTACT_INFO,
  HOTEL_ADDRESS,
} from '../config/siteConfig';

const ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];

type LookupStatus = 'loading' | 'verified_venue' | 'verified_area' | 'unverified';

interface ResolvedPlace {
  lat: number;
  lng: number;
  placeId: string | null;
  displayName: string;
  formattedAddress: string;
  googleMapsURI: string | null;
}

function isQuotaError(err: unknown): boolean {
  const msg = String(
    err instanceof Error ? err.message : typeof err === 'string' ? err : err ?? '',
  ).toLowerCase();
  const code = String(
    (err as { code?: unknown; status?: unknown } | null)?.code ??
      (err as { code?: unknown; status?: unknown } | null)?.status ??
      '',
  ).toLowerCase();
  return (
    msg.includes('quota') ||
    msg.includes('resource_exhausted') ||
    msg.includes('over_query_limit') ||
    msg.includes('overquotamaperror') ||
    msg.includes('429') ||
    code.includes('resource_exhausted') ||
    code.includes('over_query_limit') ||
    code === '429'
  );
}

type LatLngLike = {
  lat: number | (() => number);
  lng: number | (() => number);
};

function extractLatLng(location: LatLngLike | null | undefined) {
  if (!location) return null;
  const lat = typeof location.lat === 'function' ? location.lat() : location.lat;
  const lng = typeof location.lng === 'function' ? location.lng() : location.lng;
  if (typeof lat !== 'number' || typeof lng !== 'number' || Number.isNaN(lat) || Number.isNaN(lng)) {
    return null;
  }
  return { lat, lng };
}

function matchesPatnaAddress(address: string): boolean {
  const lower = address.toLowerCase();
  return (
    lower.includes('patna') ||
    lower.includes('800002') ||
    lower.includes('hulluk') ||
    lower.includes('jai hind nagar') ||
    lower.includes('dobhi')
  );
}

interface VerifiedMapCanvasProps {
  onStatusChange: (status: LookupStatus, place: ResolvedPlace | null) => void;
}

const VerifiedMapCanvas: React.FC<VerifiedMapCanvasProps> = ({ onStatusChange }) => {
  const placesLib = useMapsLibrary('places');
  const [status, setStatus] = useState<LookupStatus>('loading');
  const [place, setPlace] = useState<ResolvedPlace | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  const inFlightRef = useRef(false);
  const lastFetchedKeyRef = useRef<string>('');

  const lookupKey = `${HOTEL_ADDRESS.query}||${HOTEL_ADDRESS.areaQuery}`;

  useEffect(() => {
    if (!placesLib) return;
    if (inFlightRef.current || lastFetchedKeyRef.current === lookupKey) return;

    let cancelled = false;
    inFlightRef.current = true;
    lastFetchedKeyRef.current = lookupKey;

    const runLookup = async () => {
      try {
        // Step 1: Try exact venue lookup in Patna, Bihar
        const venueResp = await placesLib.Place.searchByText({
          textQuery: HOTEL_ADDRESS.query,
          fields: ['id', 'displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          region: 'IN',
          language: 'en',
        });

        const topVenue = venueResp?.places?.[0];
        if (topVenue) {
          const coords = extractLatLng(topVenue.location);
          const displayName = topVenue.displayName ?? '';
          const formattedAddress = topVenue.formattedAddress ?? '';
          if (
            coords &&
            displayName.toLowerCase().includes('lotus') &&
            matchesPatnaAddress(formattedAddress)
          ) {
            const resolved: ResolvedPlace = {
              lat: coords.lat,
              lng: coords.lng,
              placeId: topVenue.id ?? null,
              displayName,
              formattedAddress,
              googleMapsURI: topVenue.googleMapsURI ?? null,
            };
            if (!cancelled) {
              setPlace(resolved);
              setStatus('verified_venue');
              onStatusChange('verified_venue', resolved);
            }
            return;
          }
        }

        // Step 2: Fall back to verifying the supplied Patna 800002 locality/address
        // Do NOT place a false building marker when the venue listing itself isn't matched.
        const areaResp = await placesLib.Place.searchByText({
          textQuery: HOTEL_ADDRESS.areaQuery,
          fields: ['id', 'displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          region: 'IN',
          language: 'en',
        });

        const topArea = areaResp?.places?.[0];
        if (topArea) {
          const coords = extractLatLng(topArea.location);
          const formattedAddress = topArea.formattedAddress ?? '';
          if (coords && matchesPatnaAddress(formattedAddress)) {
            const resolved: ResolvedPlace = {
              lat: coords.lat,
              lng: coords.lng,
              placeId: topArea.id ?? null,
              displayName: topArea.displayName ?? 'Jai Hind Nagar, Hulluk Pur, Patna',
              formattedAddress,
              googleMapsURI: topArea.googleMapsURI ?? null,
            };
            if (!cancelled) {
              setPlace(resolved);
              setStatus('verified_area');
              onStatusChange('verified_area', resolved);
            }
            return;
          }
        }

        if (!cancelled) {
          setPlace(null);
          setStatus('unverified');
          onStatusChange('unverified', null);
        }
      } catch (err) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        if (!cancelled) {
          setPlace(null);
          setStatus('unverified');
          onStatusChange('unverified', null);
        }
      } finally {
        inFlightRef.current = false;
      }
    };

    runLookup();

    return () => {
      cancelled = true;
    };
  }, [placesLib, lookupKey, onStatusChange]);

  if (status === 'loading') {
    return (
      <div className="h-[280px] sm:h-[360px] lg:h-[420px] xl:h-[460px] w-full bg-[#E8DFD2]/60 border border-[#8F7C6D]/25 flex flex-col items-center justify-center gap-3 text-[#5C4E43] px-5 text-center">
        <Loader2 className="w-6 h-6 animate-spin text-[#C8AD82]" strokeWidth={1.6} />
        <p className="text-sm font-medium">Loading interactive map for Patna, Bihar – 800002…</p>
      </div>
    );
  }

  if (status === 'unverified' || !place) {
    return (
      <div className="min-h-[280px] sm:min-h-[360px] lg:min-h-[420px] xl:min-h-[460px] py-8 w-full bg-[#E8DFD2]/55 border border-[#8F7C6D]/25 flex flex-col items-center justify-center gap-4 px-5 sm:px-10 text-center">
        <div className="w-12 h-12 rounded-full bg-[#2C2622] text-[#DBC49C] flex items-center justify-center">
          <MapPin className="w-5 h-5" strokeWidth={1.6} />
        </div>
        <div className="max-w-md space-y-2">
          <h3 className="font-display text-2xl text-[#2C2622]">{BRAND.fullName}</h3>
          <p className="text-sm leading-relaxed text-[#5C4E43]">{HOTEL_ADDRESS.full}</p>
          <p className="text-xs leading-relaxed text-[#7A685A] pt-1">
            We could not automatically confirm the exact building pin on Google Maps yet, so no
            random marker is shown. Use &ldquo;Get Directions&rdquo; below to open the address in
            Google Maps.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={CONTACT_INFO.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#C8AD82] text-[#241F1B] text-xs tracking-[0.14em] uppercase font-semibold hover:bg-[#DBC49C] transition-colors"
          >
            <Navigation className="w-3.5 h-3.5" strokeWidth={1.8} />
            <span>Get Directions</span>
          </a>
          <a
            href={CONTACT_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 border border-[#2C2622]/30 text-[#2C2622] text-xs tracking-[0.12em] uppercase font-medium hover:border-[#2C2622] transition-colors"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.6} />
          </a>
        </div>
      </div>
    );
  }

  const isVenueVerified = status === 'verified_venue';
  const mapZoom = isVenueVerified ? 16 : 14;

  return (
    <div className="flex flex-col">
      <div className="h-[280px] sm:h-[360px] lg:h-[420px] xl:h-[460px] w-full border border-[#8F7C6D]/25 overflow-hidden bg-[#E8DFD2]/40">
        <GoogleMap
          key={`${status}-${place.lat.toFixed(4)}-${place.lng.toFixed(4)}`}
          defaultCenter={{ lat: place.lat, lng: place.lng }}
          defaultZoom={mapZoom}
          mapId="DEMO_MAP_ID"
          gestureHandling="cooperative"
          mapTypeControl={false}
          streetViewControl={false}
          internalUsageAttributionIds={ATTRIBUTION_IDS}
          className="w-full h-full"
        >
          {isVenueVerified && (
            <>
              <AdvancedMarker
                ref={markerRef}
                position={{ lat: place.lat, lng: place.lng }}
                title={BRAND.fullName}
                onClick={() => setInfoOpen((prev) => !prev)}
              >
                <Pin background="#2C2622" borderColor="#C8AD82" glyphColor="#DBC49C" />
              </AdvancedMarker>

              {infoOpen && marker && (
                <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)}>
                  <div className="p-1 max-w-[min(230px,62vw)] text-[#25201D]">
                    <p className="font-semibold text-sm text-[#2C2622] leading-snug">
                      {BRAND.shortName}
                    </p>
                    <p className="text-xs text-[#5C4E43] mt-1 leading-relaxed">
                      {place.formattedAddress}
                    </p>
                  </div>
                </InfoWindow>
              )}
            </>
          )}
        </GoogleMap>
      </div>

      {!isVenueVerified && (
        <div className="mt-3 flex items-start gap-2.5 text-xs text-[#5C4E43] bg-[#E8DFD2]/70 border border-[#C8AD82]/40 px-4 py-3">
          <Info className="w-4 h-4 text-[#8F7C6D] shrink-0 mt-0.5" strokeWidth={1.6} />
          <p className="leading-relaxed">
            Showing the verified <span className="font-medium text-[#2C2622]">Patna, Bihar – 800002</span>{' '}
            area near Dobhi – Patna Road. No building pin is placed until the exact hotel Google
            Maps listing or GPS coordinates are confirmed.
          </p>
        </div>
      )}
    </div>
  );
};

interface LocationMapProps {
  /** Use light ivory background or white background depending on surrounding section. */
  variant?: 'section' | 'embedded';
}

export const LocationMap: React.FC<LocationMapProps> = ({ variant = 'section' }) => {
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() ?? '';
  const [lookupStatus, setLookupStatus] = useState<LookupStatus>('loading');
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);

  const phone = CONTACT_INFO.phone.trim();
  const alternatePhone = CONTACT_INFO.alternatePhone.trim();
  const whatsapp = CONTACT_INFO.whatsapp.trim();
  const waDigits = whatsapp.replace(/\D/g, '');
  const waHref = `https://wa.me/${waDigits.length === 10 ? '91' : ''}${waDigits}`;

  const handleStatusChange = useCallback((nextStatus: LookupStatus, nextPlace: ResolvedPlace | null) => {
    setLookupStatus(nextStatus);
    setResolvedPlace(nextPlace);
  }, []);

  const directionsHref =
    lookupStatus === 'verified_venue' && resolvedPlace
      ? `https://www.google.com/maps/dir/?api=1&destination=${resolvedPlace.lat},${resolvedPlace.lng}${
          resolvedPlace.placeId
            ? `&destination_place_id=${encodeURIComponent(resolvedPlace.placeId)}`
            : ''
        }`
      : CONTACT_INFO.googleMapsDirectionsUrl;

  const openMapHref = CONTACT_INFO.googleMapsUrl;

  const content = (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      {/* Left: Address, Directions & Contact Actions */}
      <div className="lg:col-span-5 flex flex-col justify-between space-y-6 min-w-0">
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#C8AD82]">Location &amp; Directions</p>
          <div className="w-12 h-px bg-[#C8AD82] my-4" />
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.15] text-[#2C2622]">
            Visit {BRAND.shortName} in Patna
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#25201D]/80">
            {BOOKING_CTA_TEXT}
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#8F7C6D]/25 p-5 sm:p-6 lg:p-7 space-y-4">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#C8AD82] shrink-0 mt-0.5" strokeWidth={1.6} />
            <div>
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#8F7C6D] font-medium">
                Complete Address
              </p>
              <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-[#2C2622] font-medium">
                {HOTEL_ADDRESS.full}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#8F7C6D]/18 flex flex-wrap items-center gap-3">
            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#C8AD82] text-[#241F1B] text-xs tracking-[0.14em] uppercase font-semibold hover:bg-[#DBC49C] transition-colors min-h-[44px]"
            >
              <Navigation className="w-3.5 h-3.5" strokeWidth={1.8} />
              <span>Get Directions</span>
            </a>
            <a
              href={openMapHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#2C2622]/30 text-[#2C2622] text-xs tracking-[0.12em] uppercase font-medium hover:border-[#2C2622] transition-colors min-h-[44px]"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.6} />
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-[#5C4E43]">
          {whatsapp && (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#2C2622] transition-colors tabular-nums"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#C8AD82]" strokeWidth={1.7} />
              <span>WhatsApp Booking: {whatsapp}</span>
            </a>
          )}
          {phone && (
            <a
              href={`tel:+91${phone.replace(/\D/g, '').slice(-10)}`}
              className="inline-flex items-center gap-1.5 hover:text-[#2C2622] transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#C8AD82]" strokeWidth={1.7} />
              <span>Call: {phone}</span>
            </a>
          )}
          {alternatePhone && (
            <a
              href={`tel:+91${alternatePhone.replace(/\D/g, '').slice(-10)}`}
              className="inline-flex items-center gap-1.5 hover:text-[#2C2622] transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#C8AD82]" strokeWidth={1.7} />
              <span>Alternate: {alternatePhone}</span>
            </a>
          )}
        </div>
      </div>

      {/* Right: Interactive Google Map */}
      <div className="lg:col-span-7 min-w-0">
        {apiKey ? (
          <APIProvider apiKey={apiKey} language="en" region="IN">
            <VerifiedMapCanvas onStatusChange={handleStatusChange} />
          </APIProvider>
        ) : (
          <div className="min-h-[280px] sm:min-h-[360px] lg:min-h-[420px] xl:min-h-[460px] py-8 w-full bg-[#E8DFD2]/60 border border-[#8F7C6D]/25 flex flex-col items-center justify-center gap-4 px-5 sm:px-10 text-center">
            <div className="w-12 h-12 rounded-full bg-[#2C2622] text-[#DBC49C] flex items-center justify-center">
              <MapPin className="w-5 h-5" strokeWidth={1.6} />
            </div>
            <div className="max-w-md space-y-2">
              <h3 className="font-display text-2xl text-[#2C2622]">{BRAND.fullName}</h3>
              <p className="text-sm leading-relaxed text-[#5C4E43]">{HOTEL_ADDRESS.full}</p>
              <p className="text-xs leading-relaxed text-[#7A685A] pt-1">
                Interactive map preview is unavailable right now. Use &ldquo;Get Directions&rdquo;
                or &ldquo;Open in Google Maps&rdquo; to view the exact location.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={CONTACT_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#C8AD82] text-[#241F1B] text-xs tracking-[0.14em] uppercase font-semibold hover:bg-[#DBC49C] transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" strokeWidth={1.8} />
                <span>Get Directions</span>
              </a>
              <a
                href={CONTACT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#2C2622]/30 text-[#2C2622] text-xs tracking-[0.12em] uppercase font-medium hover:border-[#2C2622] transition-colors"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.6} />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  if (variant === 'embedded') {
    return <div>{content}</div>;
  }

  return (
    <section
      id="location-map"
      className="bg-[#F7F3EC] py-20 lg:py-24 border-t border-[#2C2622]/8"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">{content}</div>
    </section>
  );
};
