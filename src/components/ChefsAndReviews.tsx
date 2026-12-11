import {Quote, Star} from 'lucide-react';
import {GUEST_REVIEWS} from '../data/restaurantData';
import {ResilientImage} from './ResilientImage';

export function ChefsAndReviews() {
  return (
    <section id="reviews" className="border-t border-[#171513]/10 bg-[#F4F1EC] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B5191A]">
              Guest Perspectives
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#171513] sm:text-4xl [text-wrap:balance]">
              Reviews from our Gulshan &amp; Shajadpur guests
            </h2>
          </div>

          <div className="inline-flex w-fit shrink-0 flex-wrap items-center gap-x-2.5 gap-y-1 rounded-lg border border-[#171513]/10 bg-white px-4 py-2.5 text-sm shadow-xs sm:flex-nowrap">
            <div className="flex items-center gap-0.5 text-[#C88A2E]" aria-hidden="true">
              {Array.from({length: 5}).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span className="font-semibold tabular-nums whitespace-nowrap text-[#171513]">
              4.9 / 5.0
            </span>
            <span className="text-[#171513]/25" aria-hidden="true">
              ·
            </span>
            <span className="whitespace-nowrap text-[#5C554E]">
              across 640+ verified visits
            </span>
          </div>
        </div>

        {/* Clean Editorial Testimonial Cards */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {GUEST_REVIEWS.map((review) => {
            const fullStars = Math.round(review.rating);
            return (
              <article
                key={review.id}
                className="group flex flex-col justify-between rounded-xl border border-[#171513]/10 bg-white p-7 shadow-[0_2px_12px_-4px_rgba(23,21,19,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B5191A]/30 hover:shadow-[0_12px_28px_-10px_rgba(23,21,19,0.12)]"
              >
                <div>
                  {/* 5-Star Rating + Quote Accent Row */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <div
                        className="flex items-center gap-1 text-[#C88A2E]"
                        aria-label={`Rated ${review.rating} out of 5 stars`}
                      >
                        {Array.from({length: 5}).map((_, idx) => (
                          <Star
                            key={idx}
                            className={`h-4 w-4 ${
                              idx < fullStars ? 'fill-current' : 'text-[#171513]/20'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="text-xs font-semibold tabular-nums text-[#5C554E]">
                        {review.rating.toFixed(1)}
                      </span>
                    </div>

                    <Quote
                      className="h-5 w-5 text-[#B5191A]/20 transition-colors duration-200 group-hover:text-[#B5191A]/40"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Quote Text */}
                  <blockquote className="mt-5 text-[15px] leading-[1.7] text-[#2D2925]">
                    “{review.quote}”
                  </blockquote>
                </div>

                {/* Reviewer Avatar + Name + Role + Visit Context */}
                <footer className="mt-7 flex items-center gap-3.5 border-t border-[#171513]/10 pt-5">
                  <div className="h-13 w-13 shrink-0 overflow-hidden rounded-full border border-[#171513]/10 ring-2 ring-[#F4F1EC]">
                    <ResilientImage
                      src={review.image}
                      alt={review.imageAlt}
                      fallbackTitle={review.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-base font-semibold leading-snug text-[#171513]">
                      {review.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5C554E]">{review.role}</p>
                    <p className="mt-1 text-xs font-medium text-[#B5191A]">
                      {review.occasion} · {review.date}
                    </p>
                  </div>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
