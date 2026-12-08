import { useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

interface LocationMapProps {
  quotaExceeded: boolean;
  hasApiKey: boolean;
}

interface ResolvedPlace {
  location: google.maps.LatLngLiteral;
  displayName: string;
  formattedAddress: string;
}

function BusinessMarkerAndViewport({
  onResolved,
}: {
  onResolved: (place: ResolvedPlace) => void;
}) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const [resolved, setResolved] = useState<ResolvedPlace | null>(null);

  const fetchedRef = useRef(false);
  const onResolvedRef = useRef(onResolved);
  useEffect(() => {
    onResolvedRef.current = onResolved;
  });

  useEffect(() => {
    if (!placesLib || fetchedRef.current) return;
    fetchedRef.current = true;

    let cancelled = false;

    placesLib.Place.searchByText({
      textQuery: BUSINESS_INFO.address.mapsQuery,
      fields: ['displayName', 'formattedAddress', 'location'],
      maxResultCount: 1,
      region: 'IN',
      language: 'en',
    })
      .then(({ places }) => {
        if (cancelled) return;
        const first = places?.[0];
        if (first?.location) {
          const loc = {
            lat: first.location.lat(),
            lng: first.location.lng(),
          };
          const payload: ResolvedPlace = {
            location: loc,
            displayName: first.displayName || BUSINESS_INFO.name,
            formattedAddress:
              first.formattedAddress || BUSINESS_INFO.address.full,
          };
          setResolved(payload);
          onResolvedRef.current(payload);
          if (map) {
            map.setCenter(loc);
            map.setZoom(14);
          }
        }
      })
      .catch((err: unknown) => {
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, map]);

  if (!resolved) return null;

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={resolved.location}
        title={BUSINESS_INFO.name}
        onClick={() => setInfoOpen(true)}
      >
        <Pin
          background="#861E2D"
          borderColor="#5B101B"
          glyphColor="#D4AF37"
          scale={1.2}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#202020]">
            <p className="font-semibold text-sm text-[#861E2D]">
              {BUSINESS_INFO.name}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#3A3532]">
              {BUSINESS_INFO.address.full}
            </p>
            <a
              href={BUSINESS_INFO.address.mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#861E2D] underline"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function LocationMap({ quotaExceeded, hasApiKey }: LocationMapProps) {
  const loadingStatus = useApiLoadingStatus();
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);

  const apiFailed =
    !hasApiKey ||
    quotaExceeded ||
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE;

  if (apiFailed) {
    return (
      <div className="flex h-[380px] lg:h-[440px] w-full flex-col items-center justify-center rounded-2xl border border-[#D8CFC6] bg-gradient-to-br from-[#FAF9F6] to-[#EFEAE4] p-8 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#861E2D] text-[#D4AF37]">
          <MapPin className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-display text-xl font-semibold text-[#202020]">
          {BUSINESS_INFO.name} — Kovaipudur, Coimbatore
        </h3>
        <p className="mt-2 max-w-md text-sm text-[#59524E]">
          {BUSINESS_INFO.address.full}
        </p>
        <a
          href={BUSINESS_INFO.address.mapsSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#861E2D] px-5 py-3 text-xs font-semibold text-white hover:bg-[#5B101B] transition-colors"
        >
          <Navigation className="h-4 w-4 text-[#D4AF37]" />
          <span>Get Directions on Google Maps</span>
        </a>
      </div>
    );
  }

  return (
    <div className="relative h-[380px] lg:h-[440px] w-full overflow-hidden rounded-2xl border border-[#D8CFC6] bg-[#EFEAE4]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={{ lat: 11.0168, lng: 76.9558 }}
        defaultZoom={12}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <BusinessMarkerAndViewport onResolved={setResolvedPlace} />
      </GoogleMap>

      {/* Bottom Location Bar */}
      <div className="pointer-events-auto absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E6DFD7] bg-white/95 px-4 py-2.5 text-xs shadow-md backdrop-blur-sm">
        <div className="min-w-0">
          <p className="font-semibold text-[#202020] truncate">
            {resolvedPlace?.displayName || BUSINESS_INFO.name}
          </p>
          <p className="text-[#59524E] truncate">
            {resolvedPlace?.formattedAddress || BUSINESS_INFO.address.short}
          </p>
        </div>
        <a
          href={BUSINESS_INFO.address.mapsSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md bg-[#861E2D] px-3 py-1.5 font-semibold text-white hover:bg-[#5B101B] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Directions</span>
          <ExternalLink className="h-3 w-3 text-[#D4AF37]" />
        </a>
      </div>
    </div>
  );
}
