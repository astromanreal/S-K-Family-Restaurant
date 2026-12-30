import { useState, useEffect, useMemo } from 'react';
import { X, ChevronLeft, ChevronRight, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  OWNER_INFO,
  type GalleryCategory,
} from '../data/restaurantData';
import { OwnerPortraitPlaceholder, SmartImage } from '../components/SharedElements';

type GalleryFilter = 'All' | GalleryCategory;

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryFilter>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, filteredItems.length]);

  return (
    <div className="page-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 space-y-14 sm:space-y-16">
      {/* Dedicated Meet the Owner Bento Section */}
      <section aria-labelledby="owner-heading">
        <div className="mb-6">
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
            Hospitality & Leadership
          </p>
          <h1
            id="owner-heading"
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-stone-900 dark:text-[#f5f2ed] mt-1.5"
          >
            Meet the Owner & Gallery
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          <div className="lg:col-span-5">
            <OwnerPortraitPlaceholder />
          </div>

          <div className="lg:col-span-7 p-6 sm:p-10 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171513] flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                {OWNER_INFO.roleLabel}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100">
                {OWNER_INFO.namePlaceholder}
              </h2>
              <div className="space-y-3.5 text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed max-w-[62ch]">
                {OWNER_INFO.storyParagraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-stone-200 dark:border-stone-800 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
                <p className="font-medium text-stone-900 dark:text-stone-100">
                  {BUSINESS_INFO.shortAddress}
                </p>
                <p className="mt-0.5 tabular-nums">{BUSINESS_INFO.hours}</p>
              </div>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-amber-600 text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400 text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Grid with Category Filter & Lightbox */}
      <section aria-labelledby="gallery-grid-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
              Inside S K Family Restaurant
            </p>
            <h2
              id="gallery-grid-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-[#f5f2ed] mt-1"
            >
              Photo Gallery
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Gallery categories">
            {(['All', ...GALLERY_CATEGORIES] as GalleryFilter[]).map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setActiveIndex(null);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                    active
                      ? 'bg-stone-900 text-white dark:bg-amber-500 dark:text-stone-950'
                      : 'bg-stone-200/70 dark:bg-[#1c1a17] text-stone-700 dark:text-stone-300 hover:bg-stone-300/70 dark:hover:bg-[#26231f]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group text-left rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171513] overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 flex flex-col"
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-stone-200 dark:bg-stone-900">
                <SmartImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  fallbackTitle={item.title}
                  fallbackSubtitle={
                    item.isPlaceholder ? 'Editable photo slot — upload your image' : item.category
                  }
                />
              </div>
              <div className="p-4 sm:p-5 flex-1">
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  {item.category}
                  {item.isPlaceholder ? ' · Placeholder' : ''}
                </p>
                <h3 className="font-display text-base font-semibold text-stone-900 dark:text-stone-100 mt-1">
                  {item.title}
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl border border-stone-700 bg-[#141210] overflow-hidden text-stone-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-stone-800">
              <div className="min-w-0">
                <p className="text-xs text-amber-400">{activeItem.category}</p>
                <h3 className="font-display text-base font-semibold truncate">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="w-9 h-9 rounded-lg border border-stone-700 flex items-center justify-center hover:bg-stone-800 transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative aspect-[16/10] bg-black">
              <SmartImage
                src={activeItem.image}
                alt={activeItem.title}
                className="w-full h-full object-contain"
                fallbackTitle={activeItem.title}
                fallbackSubtitle="Upload your photograph to replace this placeholder"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center hover:bg-black transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % filteredItems.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center hover:bg-black transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-stone-300">
              <p>{activeItem.caption}</p>
              <span className="text-xs text-stone-400 tabular-nums shrink-0">
                {activeIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
