import {useState} from 'react';
import {BRAND_LOGO} from '../data/restaurantData';

interface FooterProps {
  onNavigateHomeSection: (sectionId?: string) => void;
  onNavigateContact: () => void;
}

export function Footer({onNavigateHomeSection, onNavigateContact}: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('subscribed');
    setNewsletterEmail('');
  };

  return (
    <footer className="border-t border-white/10 bg-[#121110] py-16 text-[#BFB7AC]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Logo & Dhaka Locations */}
          <div className="md:col-span-4">
            <button
              type="button"
              onClick={() => onNavigateHomeSection()}
              className="inline-block text-left"
            >
              <img
                src={BRAND_LOGO}
                alt="Purnima Restaurant (পূর্ণিমা রেস্টুরেন্ট)"
                className="h-11 w-auto rounded-sm object-contain"
              />
            </button>
            <p className="mt-4 text-sm leading-relaxed">
              Authentic Bangladeshi cuisine, morning breakfast, Kacchi Biryani, and live charcoal
              kebabs in Gulshan and Shajadpur, Dhaka.
            </p>
            <div className="mt-4 space-y-1 text-xs text-[#E6B873]">
              <p>Gulshan Branch: 01912-102538 (50 Habib Super Market, Opp. Navana Tower)</p>
              <p>Shajadpur Branch: 01849-785074</p>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onNavigateContact}
                className="inline-flex min-h-[38px] items-center rounded-md bg-[#B5191A] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#8E1213]"
              >
                Book a Table
              </button>
              <a
                href="https://www.facebook.com/purnimarestaurantbd/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center rounded-md border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#C88A2E] hover:text-[#E6B873]"
              >
                Facebook Page
              </a>
            </div>
          </div>

          {/* Hours & Links */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-white">
              Service Hours &amp; Navigation
            </h3>
            <div className="mt-3 space-y-1.5 text-sm tabular-nums">
              <p>Morning Paratha &amp; Paya: 7:30 AM – 11:30 AM</p>
              <p>Bangla Lunch &amp; Kacchi: 12:00 PM – 4:00 PM</p>
              <p>Evening Kebab &amp; Dinner: 4:00 PM – 11:30 PM</p>
            </div>
            <nav aria-label="Footer" className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs">
              <button
                type="button"
                onClick={() => onNavigateHomeSection('menu')}
                className="hover:text-white"
              >
                Menu
              </button>
              <button
                type="button"
                onClick={() => onNavigateHomeSection('specialties')}
                className="hover:text-white"
              >
                Specialties
              </button>
              <button
                type="button"
                onClick={() => onNavigateHomeSection('gallery')}
                className="hover:text-white"
              >
                Gallery
              </button>
              <button
                type="button"
                onClick={() => onNavigateHomeSection('reviews')}
                className="hover:text-white"
              >
                Reviews
              </button>
              <button
                type="button"
                onClick={onNavigateContact}
                className="hover:text-white"
              >
                Contact &amp; Reservations
              </button>
            </nav>
          </div>

          {/* Festive & Catering Updates */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-white">
              Festive &amp; Catering Updates
            </h3>
            <p className="mt-3 text-sm leading-relaxed">
              Receive Ramadan Iftar platters, seasonal duck bhuna specials, and weekend kacchi
              updates.
            </p>
            <form onSubmit={handleNewsletterSubmit} noValidate className="mt-4 flex gap-2">
              <label htmlFor="footer-newsletter" className="sr-only">
                Email address for restaurant updates
              </label>
              <input
                id="footer-newsletter"
                type="email"
                placeholder="your@email.com"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  if (newsletterStatus !== 'idle') setNewsletterStatus('idle');
                }}
                className="h-10 min-w-0 flex-1 rounded-md border border-white/15 bg-[#1B1816] px-3 text-sm text-white placeholder:text-[#7D756C] focus:border-[#B5191A] focus:outline-none"
              />
              <button
                type="submit"
                className="h-10 shrink-0 rounded-md bg-[#B5191A] px-4 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#8E1213]"
              >
                Subscribe
              </button>
            </form>
            {newsletterStatus === 'error' && (
              <p className="mt-2 text-xs text-[#E57373]">
                Please enter a valid email address.
              </p>
            )}
            {newsletterStatus === 'subscribed' && (
              <p className="mt-2 text-xs text-[#E6B873]">
                Subscribed to Purnima Restaurant Dhaka updates.
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#7D756C] sm:flex-row sm:items-center">
          <p>© 2026 Purnima Restaurant (পূর্ণিমা রেস্টুরেন্ট). All rights reserved.</p>
          <p>Gulshan Branch (01912-102538) · Shajadpur Branch (01849-785074)</p>
        </div>
      </div>
    </footer>
  );
}
