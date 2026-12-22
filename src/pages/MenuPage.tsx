import { useMemo, useState } from 'react';
import { Minus, Plus, Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MENU_CATEGORIES } from '../data/seed';
import type { MenuCategory } from '../types';
import { formatINR } from '../utils/storage';
import { SafeImage, VegMark } from '../components/Icons';

export function MenuPage() {
  const { state, addToCart, updateCartQty } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategory>('All');
  const [query, setQuery] = useState('');
  const [jainOnly, setJainOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.menuItems.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (jainOnly && !item.isJainAvailable) return false;
      if (!q) return true;
      const inIncludes = item.includes?.some((inc) => inc.toLowerCase().includes(q));
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.gujaratiName || '').toLowerCase().includes(q) ||
        Boolean(inIncludes)
      );
    });
  }, [state.menuItems, selectedCategory, query, jainOnly]);

  const getCartQty = (itemId: string) =>
    state.cart.find((c) => c.itemId === itemId)?.quantity || 0;

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
      <div className="max-w-2xl mb-10">
        <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#E06D06] mb-2">
          Pure Vegetarian Kitchen
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#7A1230] mb-3">
          Our Food Menu
        </h1>
        <p className="text-sm sm:text-base text-[#6E4350] leading-relaxed">
          Browse signature thalis, authentic Kathiyawadi sabzis, homestyle Gujarati classics, and Punjabi favourites. Sample prices and availability update live from the Admin Demo panel.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="border-y border-[#F1C99B] py-5 mb-10 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#6E4350] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search thali, dahi tikhari, rotla..."
              className="w-full pl-10 pr-9 py-2.5 bg-[#FFF9F0] border border-[#E8B785] text-sm text-[#2F111A] placeholder:text-[#6E4350]/70 focus:outline-none focus:border-[#E06D06]"
              aria-label="Search menu items"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6E4350] hover:text-[#7A1230] cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <label className="inline-flex items-center gap-2 text-sm text-[#2F111A] cursor-pointer select-none whitespace-nowrap">
            <input
              type="checkbox"
              checked={jainOnly}
              onChange={(e) => setJainOnly(e.target.checked)}
              className="w-4 h-4 accent-[#7A1230]"
            />
            <span>Jain option available only</span>
          </label>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {(['All', ...MENU_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  active
                    ? 'bg-[#7A1230] text-[#FFF9F0] border-[#7A1230]'
                    : 'bg-[#FFF9F0] text-[#6E4350] border-[#F1C99B] hover:border-[#E0A31D] hover:text-[#7A1230]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-16 text-center border border-[#F1C99B] bg-[#FFEED8]/50">
          <p className="font-display text-2xl text-[#7A1230] mb-2">No matching dishes found</p>
          <p className="text-sm text-[#6E4350] mb-5">Try clearing your search or choosing another category.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('All');
              setJainOnly(false);
            }}
            className="px-5 py-2 border border-[#7A1230] text-sm font-medium text-[#7A1230] hover:bg-[#7A1230]/5 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {filtered.map((item) => {
            const qty = getCartQty(item.id);
            return (
              <article
                key={item.id}
                className="flex flex-col bg-[#FFF9F0] border border-[#F1C99B] hover:border-[#E0A31D] transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#FFEED8]">
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    className={`w-full h-full object-cover ${!item.available ? 'grayscale opacity-70' : ''}`}
                  />
                </div>
                <div className="flex-1 flex flex-col p-5">
                  <div className="flex items-center gap-2 text-xs text-[#6E4350] mb-1.5">
                    <VegMark />
                    <span>{item.category}</span>
                    {item.spiceLevel && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{item.spiceLevel}</span>
                      </>
                    )}
                    {item.isJainAvailable && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Jain</span>
                      </>
                    )}
                  </div>

                  <div className="flex items-baseline justify-between gap-3 mb-1.5">
                    <h2 className="font-display text-2xl font-semibold text-[#7A1230] leading-snug">
                      {item.name}
                    </h2>
                    <span className="font-display text-xl font-semibold text-[#E06D06] tabular-nums shrink-0">
                      {formatINR(item.price)}
                    </span>
                  </div>

                  {item.gujaratiName && (
                    <p className="font-gujarati text-xs text-[#6E4350] mb-2">{item.gujaratiName}</p>
                  )}

                  <p className="text-sm text-[#2F111A]/85 leading-relaxed mb-4 flex-1">
                    {item.description}
                  </p>

                  {item.includes && item.includes.length > 0 && (
                    <p className="text-xs text-[#6E4350] border-t border-[#F1C99B]/70 pt-2.5 mb-4">
                      Includes: {item.includes.join(', ')}
                    </p>
                  )}

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <span className={`text-xs font-medium ${item.available ? 'text-[#1E7A46]' : 'text-[#B01E3A]'}`}>
                      {item.available ? 'Available' : 'Unavailable'}
                    </span>

                    {!item.available ? (
                      <button
                        type="button"
                        disabled
                        className="px-4 py-2 text-xs font-medium bg-[#F1C99B] text-[#6E4350] cursor-not-allowed"
                      >
                        Sold Out
                      </button>
                    ) : qty > 0 ? (
                      <div className="inline-flex items-center border border-[#7A1230] bg-[#FFF9F0]">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, qty - 1)}
                          className="w-8 h-8 inline-flex items-center justify-center text-[#7A1230] hover:bg-[#FFEED8] cursor-pointer"
                          aria-label={`Decrease ${item.name}`}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold tabular-nums">{qty}</span>
                        <button
                          type="button"
                          onClick={() => addToCart(item, 1, false)}
                          className="w-8 h-8 inline-flex items-center justify-center text-[#7A1230] hover:bg-[#FFEED8] cursor-pointer"
                          aria-label={`Increase ${item.name}`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => addToCart(item, 1, false)}
                        className="px-5 py-2 bg-[#7A1230] text-[#FFF9F0] text-xs font-semibold hover:bg-[#540A22] transition-colors cursor-pointer"
                      >
                        Add to Cart
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
