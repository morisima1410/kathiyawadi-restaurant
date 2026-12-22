import { useStore } from '../context/StoreContext';
import { IMAGES } from '../data/seed';
import { HeritageDivider, SafeImage } from '../components/Icons';

export function AboutPage() {
  const { state, navigate } = useStore();
  const { config } = state;

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-20">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="font-gujarati text-[#E06D06] text-base mb-2">{config.gujaratiBrand}</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#7A1230] leading-[1.1] mb-5">
            About Pakwaan Kathiyawadi Restaurant
          </h1>
          <p className="text-base text-[#2F111A]/85 leading-relaxed mb-4">
            Located near the Railway Under Bridge on Tower Road in Wadhwan, Surendranagar, Pakwaan Kathiyawadi Restaurant celebrates the generous, heartfelt flavors of Saurashtra alongside everyday Gujarati comfort and rich Punjabi favourites.
          </p>
          <p className="text-sm sm:text-base text-[#6E4350] leading-relaxed mb-8">
            Our kitchen prepares every meal fresh in pure vegetarian tradition — from thick hand-patted bajra rotla and tangy sev tameta to soothing Gujarati dal-khichdi, creamy paneer butter masala, and chilled masala chaas. Whether you are dining with family or picking up a warm parcel near the railway junction, hospitality always comes first.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => navigate('menu')}
              className="px-6 py-3 bg-[#7A1230] text-[#FFF9F0] text-sm font-semibold hover:bg-[#540A22] transition-colors cursor-pointer"
            >
              Explore Our Menu
            </button>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="px-6 py-3 border border-[#7A1230] text-[#7A1230] text-sm font-medium hover:bg-[#7A1230]/5 transition-colors cursor-pointer"
            >
              Visit Us
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 border border-[#F1C99B] overflow-hidden min-h-[360px] relative bg-[#FFEED8]">
          <SafeImage
            src={IMAGES.interior}
            alt="Traditional Gujarati family dining hall interior aesthetic"
            objectPosition="left center"
            className="w-full h-full object-cover lg:absolute lg:inset-0"
          />
        </div>
      </div>

      <HeritageDivider className="mb-16" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="border-t border-[#E0A31D]/60 pt-5">
          <h2 className="font-display text-2xl font-semibold text-[#7A1230] mb-2">
            Kathiyawadi Heritage
          </h2>
          <p className="text-sm text-[#6E4350] leading-relaxed">
            Signature Saurashtra dishes including Ringan no Oro, Lasaniya Bataka, Dahi Tikhari, and freshly ground red garlic chutney served with organic jaggery.
          </p>
        </div>
        <div className="border-t border-[#E0A31D]/60 pt-5">
          <h2 className="font-display text-2xl font-semibold text-[#7A1230] mb-2">
            Pure Vegetarian &amp; Jain Care
          </h2>
          <p className="text-sm text-[#6E4350] leading-relaxed">
            100% vegetarian kitchen offering dedicated Jain preparation without onion or garlic across selected Gujarati and Punjabi dishes upon request.
          </p>
        </div>
        <div className="border-t border-[#E0A31D]/60 pt-5">
          <h2 className="font-display text-2xl font-semibold text-[#7A1230] mb-2">
            Convenient Local Access
          </h2>
          <p className="text-sm text-[#6E4350] leading-relaxed">
            Situated {config.landmark.toLowerCase()}, serving Wadhwan and Surendranagar families daily from {config.openingHours}.
          </p>
        </div>
      </div>
    </div>
  );
}
