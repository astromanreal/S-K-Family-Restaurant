import { useState } from 'react';
import { Star, UtensilsCrossed, Camera } from 'lucide-react';

interface SmartImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function SmartImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'S K Family Restaurant',
  fallbackSubtitle = 'Photo placeholder',
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-stone-200 via-stone-100 to-amber-50 dark:from-[#23201c] dark:via-[#1b1916] dark:to-[#281f16] text-stone-700 dark:text-stone-300">
        <div className="w-11 h-11 rounded-xl border border-stone-300/80 dark:border-stone-700/80 flex items-center justify-center mb-3 bg-white/60 dark:bg-black/25">
          <Camera className="w-5 h-5 text-amber-700 dark:text-amber-400" strokeWidth={1.75} />
        </div>
        <p className="font-display font-semibold text-sm text-stone-900 dark:text-stone-100">
          {fallbackTitle}
        </p>
        <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 max-w-[220px]">
          {fallbackSubtitle}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}

interface DietaryMarkProps {
  diet: 'veg' | 'non-veg';
  showLabel?: boolean;
}

export function DietaryMark({ diet, showLabel = true }: DietaryMarkProps) {
  const isVeg = diet === 'veg';
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 dark:text-stone-300 whitespace-nowrap shrink-0">
      <span
        aria-hidden="true"
        className={`w-3.5 h-3.5 rounded-[3px] border flex items-center justify-center ${
          isVeg
            ? 'border-emerald-700 dark:border-emerald-500'
            : 'border-rose-700 dark:border-rose-500'
        }`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            isVeg
              ? 'bg-emerald-700 dark:bg-emerald-500'
              : 'bg-rose-700 dark:bg-rose-500'
          }`}
        />
      </span>
      {showLabel && <span>{isVeg ? 'Veg' : 'Non-Veg'}</span>}
    </span>
  );
}

interface StarRatingProps {
  rating: number;
  size?: 'sm' | 'md';
}

export function StarRating({ rating, size = 'sm' }: StarRatingProps) {
  const iconClass = size === 'md' ? 'w-4.5 h-4.5' : 'w-3.5 h-3.5';
  return (
    <span
      className="inline-flex items-center gap-0.5 text-amber-600 dark:text-amber-400"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const fillRatio = Math.max(0, Math.min(1, rating - (starIndex - 1)));
        if (fillRatio >= 0.85) {
          return (
            <Star
              key={starIndex}
              className={`${iconClass} fill-current`}
              strokeWidth={1.75}
            />
          );
        }
        if (fillRatio >= 0.1) {
          return (
            <span key={starIndex} className={`relative inline-block ${iconClass}`}>
              <Star
                className={`${iconClass} text-stone-300 dark:text-stone-700`}
                strokeWidth={1.75}
              />
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${Math.round(fillRatio * 100)}%` }}
              >
                <Star className={`${iconClass} fill-current`} strokeWidth={1.75} />
              </span>
            </span>
          );
        }
        return (
          <Star
            key={starIndex}
            className={`${iconClass} text-stone-300 dark:text-stone-700`}
            strokeWidth={1.75}
          />
        );
      })}
    </span>
  );
}

interface OwnerPortraitPlaceholderProps {
  compact?: boolean;
}

export function OwnerPortraitPlaceholder({ compact = false }: OwnerPortraitPlaceholderProps) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-dashed border-stone-300 dark:border-stone-700 bg-gradient-to-br from-stone-100 via-stone-50 to-amber-50/70 dark:from-[#211e1b] dark:via-[#191714] dark:to-[#241c13] flex flex-col items-center justify-center text-center p-6 ${
        compact ? 'aspect-[4/3]' : 'aspect-[4/5] sm:aspect-[3/4] lg:h-full lg:min-h-[340px]'
      }`}
    >
      <div className="w-16 h-16 rounded-full border border-stone-300 dark:border-stone-700 bg-white/80 dark:bg-[#0f0e0d]/70 flex items-center justify-center mb-4">
        <UtensilsCrossed
          className="w-7 h-7 text-amber-700 dark:text-amber-400"
          strokeWidth={1.5}
        />
      </div>
      <p className="font-display font-semibold text-base text-stone-900 dark:text-stone-100">
        Owner Photo Placeholder
      </p>
      <p className="text-xs text-stone-600 dark:text-stone-400 mt-1.5 max-w-[220px] leading-relaxed">
        Replace this frame with a portrait photograph of the owner or host family.
      </p>
    </div>
  );
}
