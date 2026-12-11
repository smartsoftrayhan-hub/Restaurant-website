import {useState} from 'react';
import {X} from 'lucide-react';
import {MENU_ITEMS, MenuItem} from '../data/restaurantData';
import {ResilientImage} from './ResilientImage';

const CATEGORIES: Array<MenuItem['category']> = [
  'Morning Breakfast',
  'Bangla & Fish',
  'Kebab & Grill',
  'Rice & Polao',
  'Desserts & Drinks',
];

type DietaryFilter = 'All' | 'Vegetarian' | 'Gluten-Free';

interface MenuSectionProps {
  onSelectDishForBooking: (dishName: string) => void;
}

export function MenuSection({onSelectDishForBooking}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuItem['category']>('Kebab & Grill');
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('All');
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  const filteredItems = MENU_ITEMS.filter((item) => {
    if (item.category !== activeCategory) return false;
    if (dietaryFilter === 'All') return true;
    return item.tags.includes(dietaryFilter);
  });

  return (
    <section id="menu" className="border-t border-[#171513]/10 bg-[#F4F1EC] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B5191A]">
              Purnima Kitchen Menu
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#171513] sm:text-4xl [text-wrap:balance]">
              Morning breakfast, Bangla curries &amp; live charcoal kebabs
            </h2>
          </div>

          {/* Dietary Filter Controls */}
          <div
            role="group"
            aria-label="Filter menu by dietary preference"
            className="inline-flex items-center gap-1 self-start rounded-lg border border-[#171513]/10 bg-[#FAF9F7] p-1 shrink-0"
          >
            {(['All', 'Vegetarian', 'Gluten-Free'] as DietaryFilter[]).map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setDietaryFilter(filter)}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5191A] ${
                  dietaryFilter === filter
                    ? 'bg-[#171513] text-[#FAF9F7]'
                    : 'text-[#5C554E] hover:text-[#171513]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#171513]/15 pb-4"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] rounded-md px-5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5191A] ${
                  isActive
                    ? 'bg-[#B5191A] text-white font-semibold'
                    : 'bg-transparent text-[#4F4942] hover:bg-[#171513]/5 hover:text-[#171513]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Uniform Balanced Menu Cards */}
        {filteredItems.length === 0 ? (
          <div className="mt-10 rounded-lg border border-[#171513]/10 bg-[#FAF9F7] p-10 text-center">
            <p className="font-display text-xl font-medium text-[#171513]">
              No {dietaryFilter.toLowerCase()} selections listed under {activeCategory}.
            </p>
            <p className="mt-2 text-sm text-[#5C554E]">
              Our kitchen prepares fresh vegetarian and gluten-free dishes across other categories.
            </p>
            <button
              type="button"
              onClick={() => setDietaryFilter('All')}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-md bg-[#B5191A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#8E1213]"
            >
              Show All {activeCategory} Dishes
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col justify-between rounded-lg border border-[#171513]/10 bg-[#FAF9F7] p-5 transition-colors duration-150 hover:border-[#B5191A]/40"
              >
                <div className="flex items-start gap-4">
                  {item.image && (
                    <button
                      type="button"
                      onClick={() => setSelectedDish(item)}
                      aria-label={`Inspect photo of ${item.name}`}
                      className="h-20 w-20 shrink-0 overflow-hidden rounded-md border border-[#171513]/10 bg-[#B5191A]"
                    >
                      <ResilientImage
                        src={item.image}
                        alt={item.name}
                        fallbackTitle={item.name}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedDish(item)}
                        className="text-left font-display text-lg font-semibold leading-snug text-[#171513] transition-colors duration-150 group-hover:text-[#B5191A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5191A]"
                      >
                        {item.name}
                      </button>
                      <span className="shrink-0 font-sans text-base font-semibold tabular-nums text-[#B5191A]">
                        ৳{item.price}
                      </span>
                    </div>

                    <p className="mt-1.5 text-sm leading-relaxed text-[#4F4942]">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Aligned Single-Line Footer Row */}
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#171513]/10 pt-3 text-xs text-[#6B645C]">
                  <div className="min-w-0 truncate">
                    {item.isChefSpecial && (
                      <>
                        <span className="font-semibold text-[#B5191A]">House Favorite</span>
                        <span aria-hidden="true"> · </span>
                      </>
                    )}
                    <span>{item.tags.join(' · ')}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedDish(item)}
                    className="inline-flex min-h-[36px] shrink-0 items-center justify-center rounded-md bg-[#B5191A] px-3.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#8E1213] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5191A] focus-visible:ring-offset-2"
                  >
                    View Dish &amp; Pairing
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Dish Photo & Pairing Modal */}
      {selectedDish && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#121110]/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedDish(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-lg border border-[#171513]/15 bg-[#FAF9F7] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedDish.image && (
              <div className="aspect-square max-h-72 w-full bg-[#B5191A]">
                <ResilientImage
                  src={selectedDish.image}
                  alt={selectedDish.name}
                  fallbackTitle={selectedDish.name}
                  className="h-full w-full object-contain"
                />
              </div>
            )}

            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#B5191A]">
                    {selectedDish.category} · {selectedDish.tags.join(' · ')}
                  </p>
                  <h3
                    id="dish-modal-title"
                    className="mt-1 font-display text-2xl font-semibold text-[#171513]"
                  >
                    {selectedDish.name}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close dish details"
                  onClick={() => setSelectedDish(null)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#171513]/15 text-[#171513] hover:bg-[#171513]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5191A]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#4F4942]">
                {selectedDish.description}
              </p>

              <div className="mt-5 border-t border-[#171513]/10 pt-4">
                <p className="text-xs font-semibold text-[#6B645C]">Best Served With</p>
                <p className="mt-1 text-sm font-medium text-[#171513]">{selectedDish.pairing}</p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#171513]/10 pt-5">
                <span className="text-lg font-semibold tabular-nums text-[#171513]">
                  ৳{selectedDish.price}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const dishName = selectedDish.name;
                    setSelectedDish(null);
                    onSelectDishForBooking(dishName);
                  }}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#B5191A] px-5 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#8E1213]"
                >
                  Request With Table Booking
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
