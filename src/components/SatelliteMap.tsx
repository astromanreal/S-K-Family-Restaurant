import { useState } from 'react';
import { Navigation, Copy, Check, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/restaurantData';

interface SatelliteMapProps {
  variant?: 'compact' | 'standard' | 'large';
  title?: string;
  showDetailsBar?: boolean;
}

export function SatelliteMap({
  variant = 'standard',
  title = 'Satellite View Location Map',
  showDetailsBar = true,
}: SatelliteMapProps) {
  const [copied, setCopied] = useState(false);

  const heightClass =
    variant === 'large'
      ? 'h-[380px] sm:h-[460px] lg:h-[520px]'
      : variant === 'compact'
        ? 'h-[220px] sm:h-[240px]'
        : 'h-[300px] sm:h-[360px]';

  const handleCopyCoordinates = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.coordinates.display);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171513]">
      {showDetailsBar && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3.5 sm:px-5 border-b border-stone-200 dark:border-stone-800">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-stone-100">
              <MapPin
                className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0"
                strokeWidth={1.9}
              />
              <span className="truncate">{title}</span>
            </div>
            <p className="text-xs text-stone-600 dark:text-stone-400 mt-0.5 font-mono-data">
              {BUSINESS_INFO.plusCode} · {BUSINESS_INFO.coordinates.display} · Zoom 20x Satellite
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyCoordinates}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy GPS</span>
                </>
              )}
            </button>
            <a
              href={BUSINESS_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-amber-600 text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-50 dark:focus-visible:ring-offset-[#171513]"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      )}

      <div className={`relative w-full ${heightClass} bg-stone-200 dark:bg-stone-900`}>
        <iframe
          title="S K Family Restaurant Satellite Map — Chirki, Giridih"
          src={BUSINESS_INFO.satelliteEmbedUrl}
          className="w-full h-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
