import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ArrowRight, MapPin, Phone, Search } from 'lucide-react';
import { BUSINESS, PLACEHOLDER_SERVICE_AREAS } from '../config/siteConfig';

interface ServiceAreaProps {
  onSelectArea?: (areaName: string) => void;
}

interface ResolvedPlace {
  id: string;
  name: string;
  address: string;
  location: { lat: number; lng: number };
}

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

function isQuotaError(err: unknown): boolean {
  const msg =
    err instanceof Error ? err.message : typeof err === 'string' ? err : String(err);
  return (
    msg.includes('429') ||
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('QuotaExceeded')
  );
}

interface ManchesterMapInnerProps {
  activeAreaQuery: string;
  onSelectArea?: (areaName: string) => void;
}

const ManchesterMapInner: React.FC<ManchesterMapInnerProps> = ({
  activeAreaQuery,
  onSelectArea,
}) => {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const apiStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [infoOpen, setInfoOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);

  const lastFetchedKeyRef = useRef<string | null>(null);
  const requestIdRef = useRef(0);

  const lookupArea = useCallback(
    async (query: string) => {
      if (!placesLib || !query.trim()) return;
      const trimmed = query.trim();
      const requestKey = trimmed.toLowerCase();
      if (lastFetchedKeyRef.current === requestKey) return;
      lastFetchedKeyRef.current = requestKey;
      const reqId = ++requestIdRef.current;

      setSearching(true);
      setLookupError(null);

      try {
        const textQuery =
          requestKey.includes('manchester') || requestKey.includes('uk')
            ? trimmed
            : `${trimmed}, Greater Manchester, UK`;

        const { places } = await placesLib.Place.searchByText({
          textQuery,
          fields: ['id', 'displayName', 'formattedAddress', 'location'],
          maxResultCount: 1,
        });

        if (reqId !== requestIdRef.current) return;

        const first = places?.[0];
        if (first && first.location) {
          const lat =
            typeof first.location.lat === 'function'
              ? first.location.lat()
              : Number(first.location.lat);
          const lng =
            typeof first.location.lng === 'function'
              ? first.location.lng()
              : Number(first.location.lng);

          const nextPlace: ResolvedPlace = {
            id: first.id || requestKey,
            name: first.displayName || trimmed,
            address: first.formattedAddress || 'Manchester, United Kingdom',
            location: { lat, lng },
          };
          setResolvedPlace(nextPlace);
          setInfoOpen(true);

          if (map) {
            map.panTo(nextPlace.location);
            map.setZoom(requestKey === 'manchester, united kingdom' ? 11 : 13);
          }
        } else {
          setLookupError(
            `Could not pinpoint "${trimmed}". Try a Manchester area or postcode.`
          );
        }
      } catch (err: unknown) {
        if (reqId !== requestIdRef.current) return;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError(
          'Unable to look up that location right now. Please check by phone.'
        );
      } finally {
        if (reqId === requestIdRef.current) {
          setSearching(false);
        }
      }
    },
    [placesLib, map]
  );

  useEffect(() => {
    if (!placesLib) return;
    void lookupArea(activeAreaQuery);
  }, [placesLib, activeAreaQuery, lookupArea]);

  if (
    apiStatus === APILoadingStatus.FAILED ||
    apiStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="flex h-[400px] w-full flex-col items-center justify-center rounded-[16px] border border-[var(--border-soft)] bg-[var(--bg-elevated)] p-6 text-center sm:h-[460px]">
        <MapPin className="h-6 w-6 text-[var(--accent-brass)]" aria-hidden="true" />
        <p className="mt-3 font-editorial text-xl text-[var(--text-primary)]">
          {BUSINESS.location}
        </p>
        <p className="mt-1 max-w-xs text-sm text-[var(--text-muted)]">
          Live map unavailable right now. Call{' '}
          <a href={BUSINESS.phoneHref} className="underline">
            {BUSINESS.phoneDisplay}
          </a>{' '}
          to confirm your area.
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-[400px] w-full overflow-hidden rounded-[16px] border border-[var(--border-soft)] bg-[var(--bg-elevated)] shadow-[var(--shadow-subtle)] sm:h-[460px]">
      {!resolvedPlace ? (
        <div className="flex h-full w-full items-center justify-center bg-[var(--bg-elevated)] text-sm text-[var(--text-muted)]">
          Loading live Manchester map...
        </div>
      ) : (
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={resolvedPlace.location}
          defaultZoom={11}
          gestureHandling="cooperative"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          <AdvancedMarker
            ref={markerRef}
            position={resolvedPlace.location}
            title={resolvedPlace.name}
            onClick={() => setInfoOpen(true)}
          >
            <Pin
              background="#B98A4B"
              borderColor="#0F1B2D"
              glyphColor="#0F1B2D"
              scale={1.15}
            />
          </AdvancedMarker>

          {infoOpen && marker && (
            <InfoWindow
              anchor={marker}
              maxWidth={240}
              onCloseClick={() => setInfoOpen(false)}
            >
              <div className="p-1 text-[#0F1B2D]">
                <p className="text-sm font-semibold">{resolvedPlace.name}</p>
                <p className="mt-0.5 text-xs text-[#3B4656]">
                  {resolvedPlace.address}
                </p>
                {onSelectArea && (
                  <button
                    type="button"
                    onClick={() => {
                      onSelectArea(resolvedPlace.name);
                      document
                        .getElementById('quote')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#8B6027] underline underline-offset-2"
                  >
                    <span>Request quote for this area</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      )}

      {/* Subtle status overlay for search state */}
      {(searching || lookupError) && (
        <div className="pointer-events-none absolute top-3 left-3 right-3 z-10 flex justify-center">
          <div className="pointer-events-auto rounded-xl border border-[var(--border-soft)] bg-[var(--bg-elevated)]/95 px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] shadow-md backdrop-blur-sm">
            {searching ? 'Locating area on map...' : lookupError}
          </div>
        </div>
      )}
    </div>
  );
};

// PLACEHOLDER: Update `PLACEHOLDER_SERVICE_AREAS` in `src/config/siteConfig.ts` to reflect exact coverage.
export const ServiceArea: React.FC<ServiceAreaProps> = ({ onSelectArea }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [mapVisible, setMapVisible] = useState(false);
  const [selectedQuery, setSelectedQuery] = useState<string>(
    'Manchester, United Kingdom'
  );
  const [searchInput, setSearchInput] = useState('');

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setMapVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMapVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '450px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchInput.trim()) return;
    setSelectedQuery(searchInput.trim());
  };

  return (
    <section
      id="areas"
      ref={sectionRef}
      className="scroll-mt-20 border-b border-[var(--border-soft)] bg-[var(--bg-surface)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-brass-text)]">
              Service area
            </p>
            <h2 className="text-display-section mt-3 font-semibold uppercase text-[var(--text-primary)]">
              Based in {BUSINESS.location}.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-body)]">
              Select a Manchester neighbourhood or search your postcode on the
              live map to check coverage. Areas shown are indicative—please
              call to confirm availability for your address.
            </p>

            {/* Postcode / Neighbourhood Live Map Search */}
            <form onSubmit={handleSearchSubmit} className="mt-6 flex gap-2">
              <label htmlFor="area-map-search" className="sr-only">
                Search Manchester postcode or area
              </label>
              <input
                id="area-map-search"
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search area or postcode (e.g. M20, Didsbury)"
                className="min-h-[44px] flex-1 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-elevated)] px-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-brass)] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Locate area on map"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#0B121E] px-4 text-xs font-semibold text-[#FBFAF7] transition-colors hover:bg-[#19283D] dark:bg-[#B98A4B] dark:text-[#0F1B2D]"
              >
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Locate</span>
              </button>
            </form>

            {/* Clickable Manchester area buttons */}
            <div className="mt-7 grid grid-cols-2 gap-2 border-t border-b border-[var(--border-soft)] py-5 sm:grid-cols-3">
              {PLACEHOLDER_SERVICE_AREAS.map((area) => {
                const isSelected = selectedQuery === area;
                return (
                  <button
                    key={area}
                    type="button"
                    onClick={() => setSelectedQuery(area)}
                    className={`flex min-h-[40px] items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-colors sm:text-sm ${
                      isSelected
                        ? 'bg-[#0B121E] text-[#FBFAF7] dark:bg-[#B98A4B] dark:text-[#0F1B2D]'
                        : 'text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                    }`}
                  >
                    <MapPin
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isSelected
                          ? 'text-[#D4A96A] dark:text-[#0F1B2D]'
                          : 'text-[var(--accent-brass)]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{area}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-[var(--text-body)]">
              <span>Unsure about your postcode?</span>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-[40px] items-center gap-1.5 font-semibold text-[var(--accent-brass-text)] underline decoration-[var(--accent-brass)]/50 underline-offset-4 hover:text-[var(--text-primary)]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="tabular-nums">Call {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right column: Live Interactive Google Map (deferred until scrolled near viewport) */}
          <div className="lg:col-span-7">
            {MAPS_API_KEY ? (
              mapVisible ? (
                <APIProvider
                  apiKey={MAPS_API_KEY}
                  language="en"
                  region="GB"
                  libraries={['places', 'marker']}
                >
                  <ManchesterMapInner
                    activeAreaQuery={selectedQuery}
                    onSelectArea={onSelectArea}
                  />
                </APIProvider>
              ) : (
                <div className="flex h-[400px] w-full flex-col items-center justify-center rounded-[16px] border border-[var(--border-soft)] bg-[var(--bg-elevated)] p-6 text-center sm:h-[460px]">
                  <MapPin
                    className="h-6 w-6 text-[var(--accent-brass)]"
                    aria-hidden="true"
                  />
                  <p className="mt-3 font-editorial text-xl text-[var(--text-primary)]">
                    {BUSINESS.location}
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">
                    Preparing interactive Manchester coverage map...
                  </p>
                </div>
              )
            ) : (
              <div className="flex h-[400px] w-full flex-col items-center justify-center rounded-[16px] border border-[var(--border-soft)] bg-[var(--bg-elevated)] p-6 text-center sm:h-[460px]">
                <MapPin
                  className="h-6 w-6 text-[var(--accent-brass)]"
                  aria-hidden="true"
                />
                <p className="mt-3 font-editorial text-xl text-[var(--text-primary)]">
                  {BUSINESS.location}
                </p>
                <p className="mt-1 max-w-sm text-sm text-[var(--text-muted)]">
                  Google Maps API key is not configured in this environment.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
