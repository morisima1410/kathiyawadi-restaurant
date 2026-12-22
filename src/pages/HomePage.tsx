import { ArrowRight, ExternalLink, MapPin, Navigation, Phone, Clock } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { IMAGES } from '../data/seed';
import { formatINR, getTodayDayKey } from '../utils/storage';
import { HeritageDivider, SafeImage, VegMark } from '../components/Icons';
import { ThaliBuilderGame } from '../components/ThaliBuilderGame';

export function HomePage() {
  const { state, currentUser, navigate, addToCart } = useStore();
  const { config, menuItems, dailySchedule } = state;

  const specialThalis = menuItems.filter((m) => m.category === 'Special Thalis').slice(0, 3);
  const todayKey = getTodayDayKey();
  const todaySchedule = dailySchedule[todayKey];
  const todaySpecialDish = menuItems.find((m) => m.id === todaySchedule?.special?.[0]);

  return (
    <div>
      {/* 1. Full-Bleed Heritage Hero */}
      <section className="relative min-h-[580px] lg:min-h-[650px] flex items-center bg-[#45081B] overflow-hidden">
        <SafeImage
          src={IMAGES.heroThali}
          alt="Authentic Kathiyawadi Thali with bajra rotla, sev tameta, ringan no oro, jaggery, and buttermilk at Pakwaan Kathiyawadi Restaurant"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center hero-bg-zoom"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#3D071B]/92 via-[#640E2C]/76 to-[#0B4A4A]/32"
          aria-hidden="true"
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#3B0617]/70 to-transparent" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 toran-ribbon z-20" aria-hidden="true" />

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 sm:px-8 py-20 lg:py-24">
          <div className="max-w-2xl">
            {currentUser?.name && (
              <div className="mb-4 pb-3 border-b border-[#E0A31D]/45 inline-flex flex-wrap items-center gap-x-2.5 gap-y-0.5 animate-hero-fade-up">
                <span className="text-sm sm:text-base font-medium gold-shimmer-text">
                  Namaste, {currentUser.name}
                </span>
                {currentUser.city && (
                  <>
                    <span className="text-[#F7D15C]/60" aria-hidden="true">·</span>
                    <span className="text-xs sm:text-sm text-[#FFEED8]/85">
                      Welcome from {currentUser.city}
                    </span>
                  </>
                )}
              </div>
            )}

            <p className="font-gujarati text-[#F7D15C] text-lg sm:text-xl mb-3 tracking-wide animate-hero-fade-up animate-delay-100">
              {config.gujaratiBrand}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] font-semibold leading-[1.06] text-[#FFF9F0] mb-5 text-balance animate-hero-fade-up animate-delay-220">
              Authentic Taste of Gujarat
            </h1>
            <p className="text-base sm:text-xl text-[#FFEED8]/92 font-normal leading-relaxed mb-8 max-w-xl animate-hero-fade-up animate-delay-340">
              Punjabi, Gujarati &amp; Kathiyawadi Delicious Food — prepared fresh daily in pure vegetarian tradition near Tower Road, Wadhwan.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10 animate-hero-fade-up animate-delay-460">
              <button
                type="button"
                onClick={() => navigate('menu')}
                className="btn-heritage inline-flex items-center gap-2 px-7 py-3.5 bg-[#E06D06] text-[#FFF9F0] text-sm font-semibold hover:bg-[#BA5600] cursor-pointer whitespace-nowrap"
              >
                <span>Order Now</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('daily-menu')}
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#FFF9F0]/75 text-[#FFF9F0] text-sm font-medium hover:bg-[#FFF9F0]/12 transition-colors cursor-pointer whitespace-nowrap"
              >
                Explore Menu
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#F1C99B]/90 animate-hero-fade-up animate-delay-460">
              <span>Pure Vegetarian</span>
              <span aria-hidden="true">·</span>
              <span>Jain Options Available</span>
              <span aria-hidden="true">·</span>
              <span>{config.openingHours}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Signature Special Thalis */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#E06D06] mb-2">
            Signature Platters
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#7A1230] mb-4 text-balance">
            Our Three Special Thalis
          </h2>
          <p className="text-sm sm:text-base text-[#6E4350] leading-relaxed">
            Balanced, wholesome platters cooked in pure ghee and hand-ground spices. Sample prices shown below are editable anytime from the Admin Demo dashboard.
          </p>
          <HeritageDivider className="mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {specialThalis.map((thali) => (
            <article
              key={thali.id}
              className="thali-card heritage-card-frame flex flex-col bg-[#FFF9F0] border border-[#F1C99B] hover:border-[#E0A31D]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#FFEED8]">
                <SafeImage
                  src={thali.image}
                  alt={`${thali.name} served fresh at Pakwaan Kathiyawadi Restaurant`}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 flex flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-[#6E4350] mb-2">
                  <VegMark />
                  <span>{thali.spiceLevel} Spice</span>
                  {thali.isJainAvailable && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>Jain Available</span>
                    </>
                  )}
                </div>

                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <h3 className="font-display text-[26px] font-semibold text-[#7A1230] leading-tight">
                    {thali.name}
                  </h3>
                  <span className="font-display text-2xl font-semibold text-[#E06D06] tabular-nums shrink-0">
                    {formatINR(thali.price)}
                  </span>
                </div>

                {thali.gujaratiName && (
                  <p className="font-gujarati text-xs text-[#6E4350] mb-3">{thali.gujaratiName}</p>
                )}

                {thali.includes && thali.includes.length > 0 && (
                  <ul className="space-y-1.5 text-sm text-[#2F111A]/90 mb-6 flex-1 border-t border-[#F1C99B]/80 pt-3">
                    {thali.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <span className="text-[#E0A31D] mt-0.5 shrink-0" aria-hidden="true">•</span>
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <button
                  type="button"
                  disabled={!thali.available}
                  onClick={() => addToCart(thali, 1, true)}
                  className={`w-full py-3 text-sm font-semibold cursor-pointer ${
                    thali.available
                      ? 'btn-heritage bg-[#7A1230] text-[#FFF9F0] hover:bg-[#540A22]'
                      : 'bg-[#F1C99B] text-[#6E4350] cursor-not-allowed'
                  }`}
                >
                  {thali.available ? `Add to Cart · ${formatINR(thali.price)}` : 'Currently Unavailable'}
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-10">
          <button
            type="button"
            onClick={() => navigate('menu')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#7A1230] border-b border-[#E06D06] pb-1 hover:text-[#E06D06] transition-colors cursor-pointer"
          >
            <span>View Full Food Menu &amp; Sabzis</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* 3. Heritage Kitchen & Today's Special Split */}
      <section className="festive-section-wash border-y border-[#F1C99B]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-full overflow-hidden border border-[#F1C99B] bg-[#FFF9F0]">
              <SafeImage
                src={IMAGES.dahiTikhari}
                alt="Traditional Kathiyawadi Dahi Tikhari and Lasaniya Bataka served in brass bowls"
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#0F6B6B] mb-2">
                {todayKey} Kitchen Feature
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#7A1230] leading-[1.12] mb-4 text-balance">
                {todaySchedule?.themeTitle || 'Rooted in Saurashtra Hospitality'}
              </h2>
              <p className="text-sm sm:text-base text-[#2F111A]/85 leading-relaxed mb-6">
                {todaySchedule?.themeNote}
              </p>

              <div className="border-t border-b border-[#E8B785] py-5 mb-7 space-y-3">
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#6E4350] mb-0.5">Today’s Highlight</p>
                    <p className="font-display text-2xl font-semibold text-[#7A1230]">
                      {todaySpecialDish?.name || 'Kathiyawadi Special Thali'}
                    </p>
                  </div>
                  {todaySpecialDish && (
                    <span className="font-display text-2xl font-semibold text-[#E06D06] tabular-nums">
                      {formatINR(todaySpecialDish.price)}
                    </span>
                  )}
                </div>
                <p className="text-sm text-[#6E4350]">
                  {todaySpecialDish?.description ||
                    'Served warm with hand-patted bajra rotla, homemade garlic chutney, and chilled masala chaas.'}
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => navigate('daily-menu')}
                  className="px-6 py-3 bg-[#7A1230] text-[#FFF9F0] text-sm font-semibold hover:bg-[#540A22] transition-colors cursor-pointer"
                >
                  View Daily Menu
                </button>
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="px-6 py-3 border border-[#7A1230] text-[#7A1230] text-sm font-medium hover:bg-[#7A1230]/5 transition-colors cursor-pointer"
                >
                  Our Story
                </button>
              </div>
            </div>
          </div>

          {/* 3-Column Quiet Dining Values Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-14 mt-14 border-t border-[#E8B785]">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#7A1230] mb-1.5">
                Hand-Ground Kathiyawadi Spices
              </h3>
              <p className="text-sm text-[#6E4350] leading-relaxed">
                Fresh garlic chutney, roasted cumin buttermilk, and homestyle tadka made in small batches each shift.
              </p>
            </div>
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#7A1230] mb-1.5">
                Pure Veg &amp; Jain Friendly
              </h3>
              <p className="text-sm text-[#6E4350] leading-relaxed">
                Dedicated preparation on request for Jain thalis and milder spice preferences for families and children.
              </p>
            </div>
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#7A1230] mb-1.5">
                Local Wadhwan Delivery
              </h3>
              <p className="text-sm text-[#6E4350] leading-relaxed">
                Convenient packing for nearby homes, offices, and travelers passing through Surendranagar junction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Real Location, Contact & Google Maps Embed */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#FFF9F0] border border-[#F1C99B] p-7 sm:p-8">
            <div>
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#E06D06] mb-2">
                Find Our Dining Hall
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#7A1230] mb-6 leading-tight">
                Visit Pakwaan in Wadhwan
              </h2>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#E06D06] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#2F111A] mb-0.5">{config.name}</p>
                    <p className="text-[#6E4350] leading-relaxed">{config.address}</p>
                    <p className="text-xs text-[#6E4350] mt-1">{config.landmark}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#E06D06] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <a
                      href={`tel:${config.phone.replace(/\s+/g, '')}`}
                      className="font-semibold text-[#2F111A] hover:text-[#E06D06] tabular-nums transition-colors"
                    >
                      {config.phone}
                    </a>
                    <p className="text-xs text-[#6E4350]">Call for dining table or takeaway inquiry</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#E06D06] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#2F111A]">{config.openingHours}</p>
                    <p className="text-xs text-[#6E4350]">Lunch &amp; dinner service all week</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-[#F1C99B] flex flex-wrap gap-3">
              <a
                href={config.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#7A1230] text-[#FFF9F0] text-xs font-semibold hover:bg-[#540A22] transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
              <a
                href={config.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#7A1230] text-[#7A1230] text-xs font-semibold hover:bg-[#7A1230]/5 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>View on Google Maps</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 border border-[#F1C99B] bg-[#FFEED8] min-h-[360px] flex flex-col">
            <iframe
              title="Pakwaan Kathiyawadi Restaurant location on Google Maps"
              src={config.mapsEmbedUrl}
              className="w-full flex-1 min-h-[360px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>

        {/* Interactive Brand Story Game right after Contact Number & Location */}
        <div className="mt-16">
          <ThaliBuilderGame />
        </div>
      </section>
    </div>
  );
}
