import { useState, useMemo } from 'react';
import { Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
} from '../data/restaurantData';
import { DietaryMark, SmartImage } from '../components/SharedElements';

type CategoryFilter = 'All' | MenuCategory;
type DietFilter = 'all' | 'veg' | 'non-veg';

export function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [dietFilter, setDietFilter] = useState<DietFilter>('all');

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const categoryMatch =
        selectedCategory === 'All' || item.category === selectedCategory;
      const dietMatch = dietFilter === 'all' || item.diet === dietFilter;
      return categoryMatch && dietMatch;
    });
  }, [selectedCategory, dietFilter]);

  return (
    <div className="page-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-stone-200 dark:border-stone-800">
        <div className="lg:col-span-8">
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
            Our Kitchen
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-stone-900 dark:text-[#f5f2ed] mt-1.5">
            Family Menu
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 mt-3 max-w-[60ch] leading-relaxed">
            Explore Starters, Indian Main Course (Veg & Non-Veg), Tandoor & Breads,
            Rice & Biryani, Fast Food / Chinese, and Beverages & Desserts. All prices
            in ₹ (INR) are editable placeholders.
          </p>
        </div>

        <div className="lg:col-span-4 flex lg:justify-end">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-amber-600 text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400 text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4" />
            <span>Call to Order · {BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Category & Diet Filters */}
      <div className="py-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Menu categories">
          {(['All', ...MENU_CATEGORIES] as CategoryFilter[]).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                  active
                    ? 'bg-stone-900 text-white dark:bg-amber-500 dark:text-stone-950'
                    : 'bg-stone-200/70 dark:bg-[#1c1a17] text-stone-700 dark:text-stone-300 hover:bg-stone-300/70 dark:hover:bg-[#26231f]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center p-1 rounded-lg bg-stone-200/70 dark:bg-[#1c1a17] gap-1">
            {(
              [
                { id: 'all', label: 'All Dishes' },
                { id: 'veg', label: 'Veg Only' },
                { id: 'non-veg', label: 'Non-Veg Only' },
              ] as const
            ).map((opt) => {
              const active = dietFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDietFilter(opt.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-[#2d2924] text-stone-900 dark:text-white shadow-xs'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-stone-600 dark:text-stone-400 tabular-nums">
            Showing {filteredItems.length} dish{filteredItems.length === 1 ? '' : 'es'}
          </p>
        </div>
      </div>

      {/* Visual Grid Menu Cards */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 dark:border-stone-700 p-10 text-center">
          <p className="font-display text-lg font-semibold text-stone-900 dark:text-stone-100">
            No dishes match that filter
          </p>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
            Try switching back to All Dishes to see everything in this category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setDietFilter('all');
            }}
            className="mt-4 px-4 py-2 rounded-lg bg-amber-600 text-white dark:bg-amber-500 dark:text-stone-950 text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171513] overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
            >
              {item.image && (
                <div className="aspect-[4/3] overflow-hidden bg-stone-200 dark:bg-stone-900">
                  <SmartImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    fallbackTitle={item.name}
                    fallbackSubtitle={item.category}
                  />
                </div>
              )}

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400 mb-2">
                    <span className="truncate">{item.category}</span>
                    <DietaryMark diet={item.diet} />
                  </div>
                  <h2 className="font-display text-lg font-semibold text-stone-900 dark:text-stone-100 leading-snug">
                    {item.name}
                  </h2>
                  <p className="text-sm text-stone-600 dark:text-stone-400 mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-stone-200/80 dark:border-stone-800/80 flex items-center justify-between gap-3">
                  <span className="font-display text-lg font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
                    ₹{item.price}
                  </span>
                  <span className="text-xs text-stone-500 dark:text-stone-400 truncate">
                    {item.spiceNote ?? 'Dine-in & Takeaway'}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
