import { useState } from 'react';
import { Calendar } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DAYS_OF_WEEK } from '../data/seed';
import type { DailySlot, DayKey } from '../types';
import { formatINR, getTodayDayKey } from '../utils/storage';
import { SafeImage, VegMark } from '../components/Icons';

const SLOTS: { key: DailySlot; label: string; time: string }[] = [
  { key: 'special', label: "Today's Special", time: 'Featured all day' },
  { key: 'breakfast', label: 'Morning Refreshments', time: '11:00 AM – 12:30 PM' },
  { key: 'lunch', label: 'Daily Lunch Menu', time: '12:00 PM – 3:30 PM' },
  { key: 'dinner', label: 'Daily Dinner Menu', time: '7:00 PM – 11:00 PM' },
];

export function DailyMenuPage() {
  const { state, addToCart } = useStore();
  const todayKey = getTodayDayKey();
  const [selectedDay, setSelectedDay] = useState<DayKey>(todayKey);

  const todayDateInput = new Date().toISOString().split('T')[0];
  const [dateValue, setDateValue] = useState(todayDateInput);

  const handleDateChange = (val: string) => {
    setDateValue(val);
    if (!val) return;
    const parsed = new Date(`${val}T12:00:00`);
    if (!Number.isNaN(parsed.getTime())) {
      setSelectedDay(DAYS_OF_WEEK[parsed.getDay()] || 'Sunday');
    }
  };

  const daySchedule = state.dailySchedule[selectedDay];

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#E06D06] mb-2">
            Dynamic Kitchen Schedule
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#7A1230] mb-3">
            Daily Special Menu
          </h1>
          <p className="text-sm sm:text-base text-[#6E4350] leading-relaxed">
            Automatically displays the menu for today ({todayKey}). Choose any date or day below to preview our rotating kitchen specials.
          </p>
        </div>

        <label className="flex items-center gap-3 border border-[#E8B785] bg-[#FFF9F0] px-4 py-2.5 shrink-0">
          <Calendar className="w-4 h-4 text-[#E06D06]" aria-hidden="true" />
          <input
            type="date"
            value={dateValue}
            onChange={(e) => handleDateChange(e.target.value)}
            className="text-sm text-[#2F111A] bg-transparent focus:outline-none tabular-nums"
            aria-label="Select date for daily menu"
          />
        </label>
      </div>

      {/* Day Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 border-b border-[#F1C99B]">
        {DAYS_OF_WEEK.map((day) => {
          const active = selectedDay === day;
          const isToday = day === todayKey;
          return (
            <button
              key={day}
              type="button"
              onClick={() => setSelectedDay(day)}
              className={`px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 border cursor-pointer ${
                active
                  ? 'bg-[#7A1230] text-[#FFF9F0] border-[#7A1230]'
                  : 'bg-[#FFF9F0] text-[#6E4350] border-[#F1C99B] hover:border-[#E0A31D] hover:text-[#7A1230]'
              }`}
            >
              {day}
              {isToday ? ' (Today)' : ''}
            </button>
          );
        })}
      </div>

      {/* Day Theme Header */}
      <div className="bg-[#FFEED8] border border-[#F1C99B] p-6 sm:p-8 mb-12">
        <p className="text-xs text-[#E06D06] font-medium mb-1">
          {selectedDay} Feature {selectedDay === todayKey ? '· Serving Today' : ''}
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#7A1230] mb-2">
          {daySchedule?.themeTitle || `${selectedDay} Kitchen Menu`}
        </h2>
        <p className="text-sm text-[#6E4350] max-w-2xl">
          {daySchedule?.themeNote || 'Freshly prepared pure vegetarian dishes.'}
        </p>
      </div>

      {/* Slots */}
      <div className="space-y-14">
        {SLOTS.map((slot) => {
          const ids = daySchedule?.[slot.key] || [];
          const items = ids
            .map((id) => state.menuItems.find((m) => m.id === id))
            .filter((x): x is NonNullable<typeof x> => Boolean(x));

          return (
            <section key={slot.key}>
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-6 border-b border-[#F1C99B]">
                <h3 className="font-display text-3xl font-semibold text-[#7A1230]">{slot.label}</h3>
                <span className="text-xs text-[#6E4350]">{slot.time}</span>
              </div>

              {items.length === 0 ? (
                <p className="text-sm text-[#6E4350] italic py-4">
                  No dishes assigned for this slot yet. Edit daily menus inside the Admin Dashboard (Demo).
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                  {items.map((item) => (
                    <article
                      key={`${slot.key}-${item.id}`}
                      className="flex gap-4 p-4 bg-[#FFF9F0] border border-[#F1C99B] hover:border-[#E0A31D] transition-colors"
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        className="w-24 h-24 object-cover shrink-0 border border-[#F1C99B]"
                      />
                      <div className="flex-1 min-w-0 flex flex-col">
                        <div className="flex items-center gap-1.5 text-xs text-[#6E4350] mb-1">
                          <VegMark />
                          <span className={item.available ? 'text-[#1E7A46]' : 'text-[#B01E3A]'}>
                            {item.available ? 'Available' : 'Unavailable'}
                          </span>
                        </div>
                        <h4 className="font-display text-xl font-semibold text-[#7A1230] leading-snug mb-1">
                          {item.name}
                        </h4>
                        <p className="text-xs text-[#6E4350] line-clamp-2 mb-3 flex-1">
                          {item.description}
                        </p>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-sm text-[#E06D06] tabular-nums">
                            {formatINR(item.price)}
                          </span>
                          <button
                            type="button"
                            disabled={!item.available}
                            onClick={() => addToCart(item, 1, false)}
                            className={`px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                              item.available
                                ? 'bg-[#7A1230] text-[#FFF9F0] hover:bg-[#540A22]'
                                : 'bg-[#F1C99B] text-[#6E4350] cursor-not-allowed'
                            }`}
                          >
                            {item.available ? 'Add' : 'Closed'}
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
