import { useState, type FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Navigation,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/restaurantData';
import { SatelliteMap } from '../components/SatelliteMap';

interface BookingFormState {
  name: string;
  phone: string;
  guests: string;
  date: string;
  message: string;
}

const INITIAL_FORM: BookingFormState = {
  name: '',
  phone: '',
  guests: '4',
  date: '',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<BookingFormState>(INITIAL_FORM);
  const [error, setError] = useState<string>('');
  const [submitted, setSubmitted] = useState<BookingFormState | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Please enter your name and phone number so we can confirm your request.');
      return;
    }
    setError('');
    setSubmitted({ ...form });
  };

  const buildWhatsAppSummaryUrl = (data: BookingFormState) => {
    const text = [
      `Hello ${BUSINESS_INFO.name},`,
      `I would like to book a table / send an inquiry:`,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Guests: ${data.guests}`,
      data.date ? `Date: ${data.date}` : '',
      data.message ? `Message: ${data.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/919199415708?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="page-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 space-y-10 sm:space-y-12">
      {/* Page Title */}
      <div className="pb-6 border-b border-stone-200 dark:border-stone-800">
        <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
          Visit or Book a Table
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-stone-900 dark:text-[#f5f2ed] mt-1.5">
          Contact & Location
        </h1>
        <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 mt-3 max-w-[62ch]">
          Find us directly on Dumari Road near the Block Office in Chirki, Giridih. Call
          or send a table inquiry anytime between 9:00 AM and 10:00 PM.
        </p>
      </div>

      {/* Contact Details + Booking Form Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Contact Details Grid Card */}
        <div className="lg:col-span-5 grid grid-cols-1 gap-4 content-start">
          <div className="p-6 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171513] space-y-5">
            <h2 className="font-display text-xl font-bold text-stone-900 dark:text-stone-100">
              Restaurant Details
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
                  strokeWidth={1.85}
                />
                <div>
                  <p className="font-semibold text-stone-900 dark:text-stone-100">
                    Address
                  </p>
                  <p className="text-stone-600 dark:text-stone-300 mt-0.5 leading-relaxed">
                    {BUSINESS_INFO.address}
                  </p>
                  <p className="text-xs font-mono-data text-stone-500 dark:text-stone-400 mt-1">
                    GPS: {BUSINESS_INFO.coordinates.display}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-stone-200/80 dark:border-stone-800/80">
                <Phone
                  className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
                  strokeWidth={1.85}
                />
                <div>
                  <p className="font-semibold text-stone-900 dark:text-stone-100">
                    Phone
                  </p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-stone-700 dark:text-stone-200 hover:text-amber-700 dark:hover:text-amber-400 font-medium mt-0.5 inline-block tabular-nums"
                  >
                    {BUSINESS_INFO.phoneLocalDisplay} ({BUSINESS_INFO.phoneDisplay})
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-stone-200/80 dark:border-stone-800/80">
                <Clock
                  className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
                  strokeWidth={1.85}
                />
                <div>
                  <p className="font-semibold text-stone-900 dark:text-stone-100">
                    Opening Hours
                  </p>
                  <p className="text-stone-600 dark:text-stone-300 mt-0.5 tabular-nums">
                    Mon–Sun, 9:00 AM – 10:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-amber-600 text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400 text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>
              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-[#221f1b] text-sm font-medium transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <a
            href={BUSINESS_INFO.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171513] hover:border-amber-500/70 transition-colors flex items-center justify-between gap-4"
          >
            <div>
              <p className="font-display font-semibold text-base text-stone-900 dark:text-stone-100">
                Get Directions
              </p>
              <p className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                Open turn-by-turn navigation in Google Maps
              </p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0">
              <Navigation className="w-5 h-5" />
            </div>
          </a>
        </div>

        {/* Right: Table Booking / Inquiry Form */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171513]">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
            Table Booking & Inquiry
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-1 mb-6">
            Share your preferred date and party size. After submitting, you can send the
            summary directly to us on WhatsApp or call us immediately.
          </p>

          {submitted ? (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-50/70 dark:bg-emerald-950/25 p-6 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-lg font-semibold text-stone-900 dark:text-stone-100">
                    Inquiry prepared for {submitted.name}
                  </h3>
                  <p className="text-sm text-stone-700 dark:text-stone-300 mt-1">
                    {submitted.guests} guest{submitted.guests === '1' ? '' : 's'}
                    {submitted.date ? ` · ${submitted.date}` : ''} · {submitted.phone}
                  </p>
                  {submitted.message && (
                    <p className="text-sm text-stone-600 dark:text-stone-400 mt-2">
                      “{submitted.message}”
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={buildWhatsAppSummaryUrl(submitted)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                </a>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-lg bg-amber-600 text-white dark:bg-amber-500 dark:text-stone-950 text-sm font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call to Confirm</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(null);
                    setForm(INITIAL_FORM);
                  }}
                  className="px-4 py-2 text-xs font-medium text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white cursor-pointer"
                >
                  New Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <p
                  role="alert"
                  className="text-xs font-medium text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/60 rounded-lg px-3.5 py-2.5"
                >
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full h-11 px-3.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-[#11100e] text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full h-11 px-3.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-[#11100e] text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-guests"
                    className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1.5"
                  >
                    Number of Guests
                  </label>
                  <select
                    id="booking-guests"
                    value={form.guests}
                    onChange={(e) => setForm((prev) => ({ ...prev, guests: e.target.value }))}
                    className="w-full h-11 px-3.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-[#11100e] text-sm text-stone-900 dark:text-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                  >
                    {['1', '2', '3', '4', '5', '6', '8', '10+'].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === '1' ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1.5"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
                    className="w-full h-11 px-3.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-[#11100e] text-sm text-stone-900 dark:text-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-message"
                  className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1.5"
                >
                  Message / Timing / Special Request
                </label>
                <textarea
                  id="booking-message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Preferred time (between 9:00 AM – 10:00 PM), birthday seating, takeaway order, etc."
                  className="w-full p-3.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-[#11100e] text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 resize-y"
                />
              </div>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-amber-600 text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400 text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry</span>
                </button>
                <span className="text-xs text-stone-500 dark:text-stone-400">
                  Direct phone confirmation available daily.
                </span>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Large Full-Width Extra Zoomed-In Satellite View Map */}
      <section aria-labelledby="contact-map-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
              Maximum Close Zoom · Satellite Imagery
            </p>
            <h2
              id="contact-map-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-[#f5f2ed] mt-1"
            >
              Exact Location on Dumari Road
            </h2>
          </div>
          <a
            href={BUSINESS_INFO.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-700 dark:text-amber-400 hover:underline whitespace-nowrap"
          >
            <Navigation className="w-4 h-4" />
            <span>Get Directions on Google Maps</span>
          </a>
        </div>

        <SatelliteMap
          variant="large"
          title="S K Family Restaurant — Satellite View (Zoom 20x)"
        />
      </section>
    </div>
  );
}
