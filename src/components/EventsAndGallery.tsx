import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {CULINARY_EVENTS, GALLERY_PHOTOS} from '../data/restaurantData';
import {ResilientImage} from './ResilientImage';

interface EventsAndGalleryProps {
  onSelectEventBooking: (eventTitle: string) => void;
}

const GALLERY_CATEGORIES = ['All', 'Kebab & Grill', 'Bangla & Fish', 'Rice & Polao', 'Breakfast'];

export function EventsAndGallery({onSelectEventBooking}: EventsAndGalleryProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos =
    activeCategory === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const activePhoto = lightboxIndex !== null ? visiblePhotos[lightboxIndex] : null;

  return (
    <section id="gallery" className="bg-[#FAF9F7] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Purnima Dish Gallery — Compact 5-Column Grid Matching Native 200x200 Resolution */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-lg">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B5191A]">
              Purnima Dish Gallery
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#171513] sm:text-4xl [text-wrap:balance]">
              Fresh plates from our Gulshan &amp; Shajadpur kitchens
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter dish gallery"
            className="flex max-w-full items-center gap-1 self-start overflow-x-auto rounded-lg border border-[#171513]/10 bg-[#F4F1EC] p-1 lg:self-end lg:shrink-0"
          >
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5191A] ${
                  activeCategory === category
                    ? 'bg-[#B5191A] text-white'
                    : 'text-[#5C554E] hover:text-[#171513]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {visiblePhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group relative flex flex-col overflow-hidden rounded-lg border border-[#171513]/10 bg-[#141210] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5191A]"
            >
              <div className="aspect-square w-full overflow-hidden bg-[#B5191A]">
                <ResilientImage
                  src={photo.image}
                  alt={photo.title}
                  fallbackTitle={photo.title}
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="flex w-full items-center justify-between gap-2 bg-[#181614] px-3 py-2.5">
                <div className="min-w-0">
                  <span className="block truncate text-[11px] font-medium text-[#E6B873]">
                    {photo.category}
                  </span>
                  <span className="mt-0.5 block truncate font-display text-xs font-medium text-white">
                    {photo.title}
                  </span>
                </div>
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/10 text-white transition-colors group-hover:bg-[#B5191A]">
                  <Expand className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Mezban Spreads, Office Lunches & Private Celebrations with Compact High-Res Thumbnails */}
        <div className="mt-20 border-t border-[#171513]/10 pt-16">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B5191A]">
              Family Feasts &amp; Corporate Catering
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#171513] sm:text-4xl [text-wrap:balance]">
              Mezban spreads, office lunches &amp; private celebrations
            </h2>
          </div>

          <div className="mt-10 space-y-5">
            {CULINARY_EVENTS.map((ev) => (
              <article
                key={ev.id}
                className="flex flex-col justify-between gap-6 rounded-lg border border-[#171513]/10 bg-[#F4F1EC] p-6 sm:flex-row sm:items-center"
              >
                {/* Left Content & CTA */}
                <div className="min-w-0 flex-1">
                  <span className="block text-xs text-[#6B645C]">{ev.schedule}</span>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[#171513]">
                    {ev.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium text-[#B5191A]">
                    {ev.capacity} · ৳{ev.pricePerGuest} per guest
                  </p>
                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#4F4942]">
                    {ev.summary}
                  </p>

                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => onSelectEventBooking(ev.title)}
                      className="inline-flex min-h-[40px] items-center justify-center rounded-md border border-[#171513]/20 bg-[#FAF9F7] px-4 py-2 text-xs font-semibold text-[#171513] whitespace-nowrap transition-colors duration-150 hover:border-[#B5191A] hover:bg-[#B5191A] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5191A]"
                    >
                      Inquire About Event
                    </button>
                  </div>
                </div>

                {/* Right Compact High-Resolution Image */}
                <div className="aspect-[4/3] w-full shrink-0 overflow-hidden rounded-md border border-[#171513]/10 sm:w-52">
                  <ResilientImage
                    src={ev.image}
                    alt={ev.title}
                    fallbackTitle={ev.title}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Photo Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#121110]/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-lg border border-white/15 bg-[#181614]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-white">
              <div>
                <p className="text-xs font-medium text-[#E6B873]">{activePhoto.category}</p>
                <p className="font-display text-lg font-medium">{activePhoto.title}</p>
              </div>
              <button
                type="button"
                aria-label="Close gallery lightbox"
                onClick={() => setLightboxIndex(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center justify-center bg-[#121110] p-6">
              <ResilientImage
                src={activePhoto.image}
                alt={activePhoto.title}
                fallbackTitle={activePhoto.title}
                className="max-h-[55vh] w-auto rounded object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-4 text-sm text-[#BFB7AC]">
              <p>{activePhoto.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                    )
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white hover:border-[#C88A2E]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="px-2 text-xs tabular-nums text-white">
                  {lightboxIndex + 1} / {visiblePhotos.length}
                </span>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white hover:border-[#C88A2E]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
