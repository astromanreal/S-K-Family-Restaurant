import {
  Phone,
  ArrowRight,
  Clock,
  MapPin,
  Users,
  ExternalLink,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  MENU_ITEMS,
  OWNER_INFO,
  RESTAURANT_IMAGES,
  SAMPLE_REVIEWS,
  type PageRoute,
} from '../data/restaurantData';
import {
  DietaryMark,
  OwnerPortraitPlaceholder,
  SmartImage,
  StarRating,
} from '../components/SharedElements';
import { SatelliteMap } from '../components/SatelliteMap';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredDishes = MENU_ITEMS.filter((item) => item.featured).slice(0, 6);

  return (
    <div className="page-enter">
      {/* Hero Bento Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Left Hero Card */}
          <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-10 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171513]">
            <div className="space-y-5">
              <p className="text-xs sm:text-sm font-medium text-stone-600 dark:text-stone-400">
                {BUSINESS_INFO.category} · Chirki, Giridih, Jharkhand
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight leading-[1.06] text-stone-900 dark:text-[#f5f2ed]">
                {BUSINESS_INFO.name}
              </h1>

              <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300 leading-relaxed max-w-[46ch]">
                {BUSINESS_INFO.tagline}. Wholesome North Indian curries, fresh tandoor breads,
                handi biryani, and Indo-Chinese favorites served warm every day.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/menu')}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-amber-600 text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#171513]"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-[#221f1b] text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                >
                  <Phone className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-stone-200 dark:border-stone-800 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-stone-600 dark:text-stone-400">
              <span className="inline-flex items-center gap-2 text-stone-900 dark:text-stone-100 font-medium tabular-nums">
                <StarRating rating={BUSINESS_INFO.rating} />
                <span>{BUSINESS_INFO.rating}/5</span>
                <span className="font-normal text-stone-600 dark:text-stone-400">
                  ({BUSINESS_INFO.reviewCount} reviews)
                </span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{BUSINESS_INFO.hoursShort} daily</span>
            </div>
          </div>

          {/* Right Hero Photography */}
          <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[380px] lg:min-h-full overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-800 bg-stone-200 dark:bg-stone-900">
            <SmartImage
              src={RESTAURANT_IMAGES.heroFeast}
              alt="North Indian family dining spread at S K Family Restaurant featuring butter chicken, paneer masala, garlic naan, and biryani"
              className="w-full h-full lg:absolute lg:inset-0 object-cover"
              fallbackTitle={BUSINESS_INFO.name}
              fallbackSubtitle="Fresh family dining spread"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 sm:p-6">
              <p className="text-sm font-medium text-white">
                {BUSINESS_INFO.shortAddress}
              </p>
              <p className="text-xs text-stone-200 mt-0.5 tabular-nums">
                {BUSINESS_INFO.phoneDisplay} · Dine-in & Takeaway
              </p>
            </div>
          </div>
        </div>

        {/* Highlights Bento Strip (4 columns) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mt-5 lg:mt-6">
          <div className="p-5 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171513]">
            <div className="flex items-center gap-2 mb-2">
              <StarRating rating={BUSINESS_INFO.rating} />
            </div>
            <p className="font-display text-lg font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
              {BUSINESS_INFO.rating}/5 Rated
            </p>
            <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 tabular-nums">
              Based on {BUSINESS_INFO.reviewCount} Google reviews
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171513]">
            <Clock
              className="w-5 h-5 text-amber-600 dark:text-amber-400 mb-2"
              strokeWidth={1.85}
            />
            <p className="font-display text-lg font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
              Open 9 AM – 10 PM
            </p>
            <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">
              Monday – Sunday, all week
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171513]">
            <MapPin
              className="w-5 h-5 text-amber-600 dark:text-amber-400 mb-2"
              strokeWidth={1.85}
            />
            <p className="font-display text-lg font-semibold text-stone-900 dark:text-stone-100">
              Near Block Office
            </p>
            <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">
              Dumari Road, Chirki, Giridih
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171513]">
            <Users
              className="w-5 h-5 text-amber-600 dark:text-amber-400 mb-2"
              strokeWidth={1.85}
            />
            <p className="font-display text-lg font-semibold text-stone-900 dark:text-stone-100">
              Family Seating
            </p>
            <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">
              Spacious booths & group tables
            </p>
          </div>
        </div>
      </section>

      {/* Featured Menu Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
              Signature Plates
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 dark:text-[#f5f2ed] mt-1">
              Featured from the Kitchen
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/menu')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
          >
            <span>View Full Menu</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {featuredDishes.map((dish, idx) => (
            <article
              key={dish.id}
              onClick={() => onNavigate('/menu')}
              className={`group rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171513] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer flex flex-col ${
                idx === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div
                className={`relative overflow-hidden bg-stone-200 dark:bg-stone-900 ${
                  idx === 0 ? 'aspect-[16/9] lg:aspect-[21/10]' : 'aspect-[4/3]'
                }`}
              >
                <SmartImage
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  fallbackTitle={dish.name}
                  fallbackSubtitle={dish.category}
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-stone-600 dark:text-stone-400 mb-2">
                    <span>{dish.category}</span>
                    <DietaryMark diet={dish.diet} />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-stone-900 dark:text-stone-100">
                    {dish.name}
                  </h3>
                  <p className="text-sm text-stone-600 dark:text-stone-400 mt-1.5 leading-relaxed line-clamp-2">
                    {dish.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-stone-200/80 dark:border-stone-800/80">
                  <span className="font-display text-base font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
                    ₹{dish.price}
                  </span>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                    {dish.spiceNote ?? 'Freshly prepared'}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="text-xs text-stone-500 dark:text-stone-400 mt-4">
          Note: Menu prices shown above are editable placeholder rates in INR (₹).
        </p>
      </section>

      {/* Customer Reviews + Owner Welcome Bento Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* Reviews Block (8 cols) */}
          <div className="lg:col-span-8 flex flex-col justify-between p-6 sm:p-8 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171513]">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-stone-200 dark:border-stone-800">
                <div>
                  <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
                    Guest Feedback
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-[#f5f2ed] mt-1">
                    Rated {BUSINESS_INFO.rating}/5 on Google
                  </h2>
                  <div className="flex items-center gap-2.5 mt-2 text-sm text-stone-600 dark:text-stone-400">
                    <StarRating rating={BUSINESS_INFO.rating} size="md" />
                    <span className="tabular-nums">
                      {BUSINESS_INFO.reviewCount} Google reviews
                    </span>
                  </div>
                </div>
                <a
                  href={BUSINESS_INFO.writeReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-stone-300 dark:border-stone-700 text-xs font-medium text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors whitespace-nowrap self-start sm:self-auto"
                >
                  <span>Write a Review</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6">
                {SAMPLE_REVIEWS.map((review) => (
                  <article
                    key={review.id}
                    className="p-4 rounded-xl bg-stone-50 dark:bg-[#11100e] border border-stone-200/80 dark:border-stone-800/80 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <StarRating rating={review.rating} />
                        <span className="text-[11px] text-stone-500 dark:text-stone-400">
                          {review.dateLabel}
                        </span>
                      </div>
                      <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                        “{review.text}”
                      </p>
                    </div>
                    <p className="text-xs font-medium text-stone-900 dark:text-stone-200">
                      {review.author}{' '}
                      <span className="font-normal text-stone-500 dark:text-stone-400">
                        · {review.visitType}
                      </span>
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-stone-200/80 dark:border-stone-800/80 flex items-center justify-between gap-3 text-xs text-stone-500 dark:text-stone-400">
              <span>Sample review cards — replace with live customer quotes.</span>
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="font-semibold text-amber-700 dark:text-amber-400 hover:underline whitespace-nowrap cursor-pointer"
              >
                About & Reviews
              </button>
            </div>
          </div>

          {/* Mini Owner Welcome Card (4 cols) */}
          <div className="lg:col-span-4 p-6 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171513] flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
                From the Owner
              </p>
              <OwnerPortraitPlaceholder compact />
              <div>
                <h3 className="font-display text-xl font-bold text-stone-900 dark:text-stone-100">
                  {OWNER_INFO.namePlaceholder}
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                  {OWNER_INFO.roleLabel}
                </p>
                <p className="text-sm text-stone-600 dark:text-stone-300 mt-3 leading-relaxed">
                  {OWNER_INFO.shortWelcome}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/gallery')}
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg border border-stone-300 dark:border-stone-700 text-sm font-medium text-stone-900 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-[#221f1b] transition-colors cursor-pointer"
            >
              <span>Meet the Owner & Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Dedicated Satellite View Map Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
          <div>
            <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
              Exact Location
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-[#f5f2ed] mt-1">
              Zoomed-In Satellite View
            </h2>
          </div>
          <p className="text-sm text-stone-600 dark:text-stone-400">
            {BUSINESS_INFO.shortAddress}
          </p>
        </div>
        <SatelliteMap
          variant="standard"
          title="S K Family Restaurant — 25R5+CRF, Dumari Road"
        />
      </section>
    </div>
  );
}
