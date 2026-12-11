import {SIGNATURE_DISHES, SignatureDish} from '../data/restaurantData';
import {ResilientImage} from './ResilientImage';

interface SignatureDishesProps {
  onReserveDish: (dishName: string) => void;
}

function DishMotifIllustration({motif}: {motif: SignatureDish['accentMotif']}) {
  return (
    <div className="relative flex aspect-square w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#231F1B] via-[#1A1714] to-[#12100E] p-6">
      <svg
        viewBox="0 0 180 120"
        className="h-28 w-40 text-[#E6B873]/80"
        fill="none"
        aria-hidden="true"
      >
        <ellipse
          cx="90"
          cy="64"
          rx="62"
          ry="34"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.45"
        />
        <ellipse
          cx="90"
          cy="64"
          rx="44"
          ry="22"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 4"
          strokeOpacity="0.35"
        />
        {motif === 'duck' && (
          <>
            <path
              d="M64 62C72 52 104 50 116 62C108 72 74 74 64 62Z"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path d="M74 56L104 66M84 54L110 62" stroke="currentColor" strokeWidth="1" />
          </>
        )}
      </svg>
      <span className="mt-2 text-xs font-medium tracking-[0.12em] text-[#E6B873]">
        Purnima House Specialty
      </span>
    </div>
  );
}

export function SignatureDishes({onReserveDish}: SignatureDishesProps) {
  return (
    <section id="specialties" className="bg-[#141210] py-20 lg:py-24 text-[#FAF9F7]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#E6B873]">
              Signature Specialties
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl [text-wrap:balance]">
              Six signature plates loved across Dhaka
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#BFB7AC]">
            From Kacchi Biryani and Morog Polao to live charcoal kebabs and Boal Fish Bhuna. Select
            any dish to note it on your table booking.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {SIGNATURE_DISHES.map((dish) => (
            <article
              key={dish.id}
              className="flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#1B1816] transition-transform duration-200 hover:-translate-y-0.5"
            >
              {dish.image ? (
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#181614]">
                  <ResilientImage
                    src={dish.image}
                    alt={`${dish.name} — ${dish.course}`}
                    fallbackTitle={dish.name}
                    className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-[1.03]"
                  />
                </div>
              ) : (
                <DishMotifIllustration motif={dish.accentMotif} />
              )}

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-xs font-medium text-[#E6B873]">{dish.course}</span>
                    <span className="text-sm font-semibold tabular-nums text-white">
                      ৳{dish.price}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-white">
                    {dish.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#BFB7AC]">
                    {dish.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => onReserveDish(dish.name)}
                    className="inline-flex min-h-[40px] items-center text-xs font-semibold tracking-wide text-[#E6B873] transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A2E]"
                  >
                    Reserve With This Dish →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
