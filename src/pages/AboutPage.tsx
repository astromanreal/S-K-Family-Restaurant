import {
  ExternalLink,
  HeartHandshake,
  Sparkles,
  UtensilsCrossed,
  Clock,
  Phone,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  RESTAURANT_IMAGES,
  SAMPLE_REVIEWS,
  type PageRoute,
} from '../data/restaurantData';
import { SmartImage, StarRating } from '../components/SharedElements';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

const VALUES = [
  {
    icon: UtensilsCrossed,
    title: 'Cooked Fresh Daily',
    description:
      'Every gravy, tandoori bread, and handi of biryani is prepared to order with balanced homestyle spices.',
  },
  {
    icon: Sparkles,
    title: 'Clean Family Space',
    description:
      'Bright, comfortable dining booths designed for parents, elders, children, and small group gatherings.',
  },
  {
    icon: HeartHandshake,
    title: 'Warm Local Hospitality',
    description:
      'Friendly table service right on Dumari Road near the Chirki Block Office, seven days a week.',
  },
  {
    icon: Clock,
    title: 'All-Day Convenience',
    description:
      'Open continuously from 9:00 AM to 10:00 PM for morning tea, family lunch, evening snacks, and dinner.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="page-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 space-y-14 sm:space-y-16">
      {/* Story Bento Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
        <div className="lg:col-span-6 p-6 sm:p-10 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171513] flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
              Our Story · Chirki, Giridih
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-stone-900 dark:text-[#f5f2ed] leading-[1.08]">
              A welcoming table on Dumari Road
            </h1>
            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed max-w-[54ch]">
              {BUSINESS_INFO.name} serves families, local residents, and travelers passing
              through Chirki near the Block Office in Giridih, Jharkhand. Our focus is
              simple: clean surroundings, generous portions, honest pricing, and flavors
              that feel familiar to every member of the family.
            </p>
            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed max-w-[54ch]">
              Whether you stop by for morning kulhad chai, a relaxed weekend family
              dinner of Paneer Butter Masala and garlic naan, or takeaway Chicken Dum
              Biryani, we look forward to welcoming you from 9:00 AM to 10:00 PM daily.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-stone-200 dark:border-stone-800">
            <button
              type="button"
              onClick={() => onNavigate('/menu')}
              className="px-5 py-2.5 rounded-lg bg-amber-600 text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400 text-sm font-semibold transition-colors cursor-pointer"
            >
              Browse Menu
            </button>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-[#221f1b] text-sm font-medium transition-colors"
            >
              <Phone className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[360px] lg:min-h-full rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-stone-200 dark:bg-stone-900">
          <SmartImage
            src={RESTAURANT_IMAGES.diningHall}
            alt="Comfortable interior seating inside S K Family Restaurant"
            className="w-full h-full lg:absolute lg:inset-0 object-cover"
            fallbackTitle="Dining Hall Interior"
            fallbackSubtitle={BUSINESS_INFO.shortAddress}
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5">
            <p className="text-sm font-medium text-white">
              Spacious family booths & group dining
            </p>
            <p className="text-xs text-stone-200 mt-0.5 tabular-nums">
              {BUSINESS_INFO.hours}
            </p>
          </div>
        </div>
      </section>

      {/* Core Values Grid */}
      <section aria-labelledby="values-heading">
        <div className="mb-6">
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
            What Guides Us
          </p>
          <h2
            id="values-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-[#f5f2ed] mt-1"
          >
            Our Values at the Table
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="p-6 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171513] flex flex-col gap-3"
              >
                <Icon
                  className="w-5 h-5 text-amber-600 dark:text-amber-400"
                  strokeWidth={1.85}
                />
                <h3 className="font-display text-lg font-semibold text-stone-900 dark:text-stone-100">
                  {val.title}
                </h3>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {val.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section
        aria-labelledby="reviews-heading"
        className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171513] p-6 sm:p-10"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-stone-200 dark:border-stone-800">
          <div>
            <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
              Verified Google Listing
            </p>
            <h2
              id="reviews-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 dark:text-[#f5f2ed] mt-1"
            >
              Customer Reviews
            </h2>
            <div className="flex flex-wrap items-center gap-3 mt-3">
              <span className="font-display text-3xl font-bold text-stone-900 dark:text-stone-100 tabular-nums">
                {BUSINESS_INFO.rating}
                <span className="text-lg font-medium text-stone-500 dark:text-stone-400">
                  /5
                </span>
              </span>
              <StarRating rating={BUSINESS_INFO.rating} size="md" />
              <span className="text-sm text-stone-600 dark:text-stone-400 tabular-nums">
                Based on {BUSINESS_INFO.reviewCount} Google reviews
              </span>
            </div>
          </div>

          <a
            href={BUSINESS_INFO.writeReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-amber-600 text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400 text-sm font-semibold transition-colors whitespace-nowrap self-start md:self-auto"
          >
            <span>Write a Review on Google Maps</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">
          {SAMPLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="p-5 sm:p-6 rounded-xl bg-stone-50 dark:bg-[#11100e] border border-stone-200/80 dark:border-stone-800/80 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <StarRating rating={review.rating} />
                  <span className="text-xs text-stone-500 dark:text-stone-400">
                    {review.dateLabel}
                  </span>
                </div>
                <p className="text-sm sm:text-[15px] text-stone-700 dark:text-stone-300 leading-relaxed">
                  “{review.text}”
                </p>
              </div>
              <div className="flex items-center justify-between text-xs pt-3 border-t border-stone-200/70 dark:border-stone-800/70">
                <span className="font-semibold text-stone-900 dark:text-stone-100">
                  {review.author}
                </span>
                <span className="text-stone-500 dark:text-stone-400">
                  {review.visitType}
                </span>
              </div>
            </article>
          ))}
        </div>

        <p className="text-xs text-stone-500 dark:text-stone-400 mt-6">
          Note: The 4 review cards above are editable sample placeholders reflecting the
          restaurant’s 4.1/5 rating from 50 Google reviews.
        </p>
      </section>
    </div>
  );
}
