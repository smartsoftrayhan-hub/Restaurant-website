import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {BRAND_LOGO} from '../data/restaurantData';

export type PageView = 'home' | 'contact';

interface NavbarProps {
  activePage: PageView;
  onNavigateHomeSection: (sectionId?: string) => void;
  onNavigateContact: () => void;
}

const HOME_LINKS = [
  {label: 'Menu', sectionId: 'menu'},
  {label: 'Specialties', sectionId: 'specialties'},
  {label: 'Gallery', sectionId: 'gallery'},
  {label: 'Reviews', sectionId: 'reviews'},
];

export function Navbar({
  activePage,
  onNavigateHomeSection,
  onNavigateContact,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#171513]/10 bg-[#FAF9F7]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
        {/* Zone 1: Single-element Brand Logo */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigateHomeSection();
          }}
          aria-label="Purnima Restaurant Home"
          className="flex items-center shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5191A]"
        >
          <img
            src={BRAND_LOGO}
            alt="Purnima Restaurant (পূর্ণিমা রেস্টুরেন্ট)"
            className="h-10 w-auto rounded-sm object-contain shadow-xs"
          />
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#544E48]"
        >
          {HOME_LINKS.map((link) => (
            <button
              key={link.sectionId}
              type="button"
              onClick={() => onNavigateHomeSection(link.sectionId)}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#171513] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#B5191A] after:transition-all after:duration-150 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5191A]"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={onNavigateContact}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:absolute after:bottom-0 after:left-0 after:h-px after:bg-[#B5191A] after:transition-all after:duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5191A] ${
              activePage === 'contact'
                ? 'text-[#B5191A] font-semibold after:w-full'
                : 'hover:text-[#171513] after:w-0 hover:after:w-full'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onNavigateContact}
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#B5191A] px-5 py-2 text-xs font-semibold tracking-wide text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#8E1213] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5191A] focus-visible:ring-offset-2"
          >
            Reserve Table
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#171513]/15 text-[#171513] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5191A]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#171513]/10 bg-[#FAF9F7] px-6 py-4 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-3">
            {HOME_LINKS.map((link) => (
              <button
                key={link.sectionId}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigateHomeSection(link.sectionId);
                }}
                className="flex min-h-[44px] items-center text-left text-sm font-medium text-[#171513] whitespace-nowrap"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateContact();
              }}
              className="flex min-h-[44px] items-center text-left text-sm font-medium text-[#B5191A] whitespace-nowrap"
            >
              Contact &amp; Reservations
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateContact();
              }}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#B5191A] px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap"
            >
              Reserve Table
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
