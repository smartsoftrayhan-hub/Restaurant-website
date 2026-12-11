import {useState} from 'react';
import {ArrowRight, ChevronLeft, ChevronRight} from 'lucide-react';
import {HERO_SLIDES} from '../data/restaurantData';
import {ResilientImage} from './ResilientImage';

interface HeroWithQuickBookingProps {
  onNavigateSection: (sectionId: string) => void;
  onNavigateContact: () => void;
}

export function HeroWithQuickBooking({
  onNavigateSection,
  onNavigateContact,
}: HeroWithQuickBookingProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const currentSlide = HERO_SLIDES[slideIndex];

  const prevSlide = () => {
    setSlideIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setSlideIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  const handleCtaClick = () => {
    if (currentSlide.ctaTarget === '#reservations') {
      onNavigateContact();
      return;
    }
    onNavigateSection(currentSlide.ctaTarget.replace('#', ''));
  };

  return (
    <section id="top" className="relative bg-[#121110] text-[#FAF9F7]">
      {/* Full-Width High-Resolution 16:9 Culinary Slider (without quick reservation bar) */}
      <div className="relative min-h-[560px] lg:min-h-[640px] w-full overflow-hidden">
        <ResilientImage
          src={currentSlide.image}
          alt={currentSlide.alt}
          fallbackTitle={currentSlide.headline}
          className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500"
        />

        {/* Measured Contrast Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#121110]/95 via-[#121110]/55 to-[#121110]/25"
        />

        <div className="relative mx-auto flex min-h-[560px] lg:min-h-[640px] max-w-6xl flex-col justify-end px-6 pb-16 pt-20">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#E6B873]">
              {currentSlide.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              {currentSlide.headline}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E7E1D8]">
              {currentSlide.subcopy}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={handleCtaClick}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#B5191A] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#8E1213] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{currentSlide.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-2" aria-label="Hero slide controls">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous featured dish"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/25 bg-[#121110]/55 text-white transition-colors duration-150 hover:border-[#C88A2E] hover:text-[#E6B873] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A2E]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="px-2 text-xs font-medium tabular-nums text-[#E7E1D8]">
                  0{slideIndex + 1} / 0{HERO_SLIDES.length}
                </span>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next featured dish"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/25 bg-[#121110]/55 text-white transition-colors duration-150 hover:border-[#C88A2E] hover:text-[#E6B873] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A2E]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
