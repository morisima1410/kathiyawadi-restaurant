import { useState } from 'react';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { GalleryItem } from '../types';
import { SafeImage } from '../components/Icons';

const FILTERS: ('All' | GalleryItem['category'])[] = ['All', 'Thalis', 'Kitchen Dishes', 'Dining Space'];

export function GalleryPage() {
  const { state, navigate } = useStore();
  const [filter, setFilter] = useState<'All' | GalleryItem['category']>('All');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const items = state.gallery.filter((g) => filter === 'All' || g.category === filter);

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
      <div className="max-w-2xl mb-8">
        <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#E06D06] mb-2">
          Kitchen &amp; Hospitality
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#7A1230] mb-3">
          Photo Gallery
        </h1>
        <p className="text-sm sm:text-base text-[#6E4350] leading-relaxed">
          Representative photography of Kathiyawadi, Gujarati, and Punjabi dining. Restaurant owners can upload their own exterior, interior, and dish photographs anytime in the{' '}
          <button
            type="button"
            onClick={() => navigate('admin')}
            className="underline text-[#7A1230] hover:text-[#E06D06] cursor-pointer"
          >
            Admin Dashboard (Demo)
          </button>
          .
        </p>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 border-b border-[#F1C99B]">
        {FILTERS.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === cat
                ? 'bg-[#7A1230] text-[#FFF9F0] border-[#7A1230]'
                : 'bg-[#FFF9F0] text-[#6E4350] border-[#F1C99B] hover:border-[#E0A31D]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {items.map((item) => (
          <figure key={item.id} className="group border border-[#F1C99B] bg-[#FFF9F0] flex flex-col">
            <button
              type="button"
              onClick={() => setActiveItem(item)}
              className="aspect-[4/3] overflow-hidden bg-[#FFEED8] text-left cursor-pointer"
            >
              <SafeImage
                src={item.image}
                alt={item.title}
                objectPosition={item.objectPosition}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </button>
            <figcaption className="p-5">
              <p className="text-xs text-[#E06D06] mb-1">
                {item.category}
                {item.isOwnerUploaded ? ' · Owner Upload' : ''}
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#7A1230] mb-1">
                {item.title}
              </h2>
              <p className="text-xs text-[#6E4350] leading-relaxed">{item.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-[#2F111A]/85 flex items-center justify-center p-5"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveItem(null)}
        >
          <div
            className="max-w-3xl w-full bg-[#FFF9F0] border border-[#F1C99B]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#F1C99B]">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#7A1230]">{activeItem.title}</h3>
                <p className="text-xs text-[#6E4350]">{activeItem.category}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="w-9 h-9 inline-flex items-center justify-center text-[#7A1230] hover:bg-[#FFEED8] cursor-pointer"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#2F111A]">
              <SafeImage
                src={activeItem.image}
                alt={activeItem.title}
                objectPosition={activeItem.objectPosition}
                className="w-full max-h-[68vh] object-contain mx-auto"
              />
            </div>
            <p className="px-5 py-4 text-sm text-[#2F111A]">{activeItem.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
