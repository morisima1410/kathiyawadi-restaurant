import { useMemo, useState } from 'react';
import { Check, RotateCcw, ShoppingBag, Sparkles, Trophy } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/storage';
import { ChefLogo, HeritageDivider } from './Icons';

interface DishChoice {
  id: string;
  label: string;
  gujarati: string;
  thaliId: 'thali-kathiyawadi' | 'thali-gujarati' | 'thali-punjabi';
  tip: string;
}

const ALL_DISHES: DishChoice[] = [
  {
    id: 'bajra-rotla',
    label: 'Bajra Rotla',
    gujarati: 'બાજરાનો રોટલો',
    thaliId: 'thali-kathiyawadi',
    tip: 'Hand-patted millet flatbread brushed with warm pure ghee.',
  },
  {
    id: 'sev-tameta',
    label: 'Sev Tameta',
    gujarati: 'સેવ ટમેટા',
    thaliId: 'thali-kathiyawadi',
    tip: 'Tangy ripe tomato curry topped with crisp thick besan sev.',
  },
  {
    id: 'ringan-oro',
    label: 'Ringan no Oro',
    gujarati: 'રીંગણનો ઓળો',
    thaliId: 'thali-kathiyawadi',
    tip: 'Smoky fire-roasted brinjal mashed with garlic and peas.',
  },
  {
    id: 'lasaniya-bataka',
    label: 'Lasaniya Bataka',
    gujarati: 'લસણીયા બટાકા',
    thaliId: 'thali-kathiyawadi',
    tip: 'Baby potatoes tossed in fiery Saurashtra red garlic masala.',
  },
  {
    id: 'gujarati-dal',
    label: 'Gujarati Dal',
    gujarati: 'ગુજરાતી દાળ',
    thaliId: 'thali-gujarati',
    tip: 'Light sweet-and-tangy dal tempered with curry leaves.',
  },
  {
    id: 'gujarati-kadhi',
    label: 'Gujarati Kadhi',
    gujarati: 'ગુજરાતી કઢી',
    thaliId: 'thali-gujarati',
    tip: 'Soothing spiced buttermilk kadhi poured warm over khichdi.',
  },
  {
    id: 'phulka-rotli',
    label: 'Phulka Rotli',
    gujarati: 'ફુલકા રોટલી',
    thaliId: 'thali-gujarati',
    tip: 'Soft, thin wheat rotlis puffed fresh on the flame.',
  },
  {
    id: 'khichdi',
    label: 'Moong Khichdi',
    gujarati: 'મગ ખીચડી',
    thaliId: 'thali-gujarati',
    tip: 'Comforting yellow rice and lentil dish finished with ghee.',
  },
  {
    id: 'paneer-bm',
    label: 'Paneer Butter Masala',
    gujarati: 'પનીર બટર મસાલા',
    thaliId: 'thali-punjabi',
    tip: 'Soft paneer simmered in rich tomato-cashew butter gravy.',
  },
  {
    id: 'dal-makhani',
    label: 'Dal Makhani',
    gujarati: 'દાળ મખની',
    thaliId: 'thali-punjabi',
    tip: 'Slow-cooked black lentils finished with butter and cream.',
  },
  {
    id: 'butter-naan',
    label: 'Butter Naan',
    gujarati: 'બટર નાન',
    thaliId: 'thali-punjabi',
    tip: 'Tandoor-style crisp leavened flatbread brushed with butter.',
  },
  {
    id: 'jeera-rice',
    label: 'Jeera Rice',
    gujarati: 'જીરા રાઈસ',
    thaliId: 'thali-punjabi',
    tip: 'Fluffy long-grain rice fragrant with roasted cumin seeds.',
  },
];

const ROUNDS: {
  thaliId: 'thali-kathiyawadi' | 'thali-gujarati' | 'thali-punjabi';
  title: string;
  gujarati: string;
  clue: string;
}[] = [
  {
    thaliId: 'thali-kathiyawadi',
    title: 'Kathiyawadi Special Thali',
    gujarati: 'કાઠિયાવાડી સ્પેશિયલ થાળી',
    clue: 'Pick the 4 authentic Saurashtra dishes that belong on our signature brass kansa thali.',
  },
  {
    thaliId: 'thali-gujarati',
    title: 'Gujarati Special Thali',
    gujarati: 'ગુજરાતી સ્પેશિયલ થાળી',
    clue: 'Select the 4 classic everyday Gujarati comfort dishes for this balanced platter.',
  },
  {
    thaliId: 'thali-punjabi',
    title: 'Punjabi Special Thali',
    gujarati: 'પંજાબી સ્પેશિયલ થાળી',
    clue: 'Choose the 4 rich North Indian vegetarian favourites for our Punjabi platter.',
  },
];

const BEST_SCORE_KEY = 'pakwaan_thali_game_best_v1';

function readBestScore(): number {
  try {
    const val = Number(window.localStorage.getItem(BEST_SCORE_KEY));
    return Number.isFinite(val) ? val : 0;
  } catch {
    return 0;
  }
}

export function ThaliBuilderGame() {
  const { state, addToCart, currentUser } = useStore();
  const [roundIdx, setRoundIdx] = useState(0);
  const [pickedIds, setPickedIds] = useState<string[]>([]);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [bestScore, setBestScore] = useState<number>(() => readBestScore());
  const [chefMessage, setChefMessage] = useState(
    'Tap the 4 right dishes to plate our signature thali!'
  );

  const activeRound = ROUNDS[roundIdx];
  const liveThaliItem = state.menuItems.find((m) => m.id === activeRound.thaliId);

  const roundChoices = useMemo(() => {
    const correct = ALL_DISHES.filter((d) => d.thaliId === activeRound.thaliId);
    const distractors = ALL_DISHES.filter((d) => d.thaliId !== activeRound.thaliId);
    // Deterministic balanced shuffle per round
    const pickedDistractors = [
      distractors[roundIdx % distractors.length],
      distractors[(roundIdx + 2) % distractors.length],
      distractors[(roundIdx + 4) % distractors.length],
      distractors[(roundIdx + 6) % distractors.length],
    ];
    return [...correct, ...pickedDistractors].sort((a, b) =>
      ((a.id.charCodeAt(0) + roundIdx * 7) % 13) - ((b.id.charCodeAt(0) + roundIdx * 7) % 13)
    );
  }, [activeRound.thaliId, roundIdx]);

  const completed = pickedIds.length === 4;

  const handlePick = (dish: DishChoice) => {
    if (completed || pickedIds.includes(dish.id)) return;

    if (dish.thaliId === activeRound.thaliId) {
      const nextPicked = [...pickedIds, dish.id];
      const nextScore = score + 25;
      setPickedIds(nextPicked);
      setScore(nextScore);
      setWrongId(null);

      if (nextScore > bestScore) {
        setBestScore(nextScore);
        try {
          window.localStorage.setItem(BEST_SCORE_KEY, String(nextScore));
        } catch {
          // Ignore storage quota errors
        }
      }

      if (nextPicked.length === 4) {
        setChefMessage(
          `Wah ${currentUser?.name ? currentUser.name.split(' ')[0] : 'friend'}! Your ${activeRound.title} is ready to serve.`
        );
      } else {
        setChefMessage(`${dish.label}: ${dish.tip}`);
      }
    } else {
      const belonging = ROUNDS.find((r) => r.thaliId === dish.thaliId)?.title || 'another thali';
      setWrongId(dish.id);
      setMistakes((m) => m + 1);
      setChefMessage(`Nice try! ${dish.label} belongs on our ${belonging}.`);
      window.setTimeout(() => setWrongId((curr) => (curr === dish.id ? null : curr)), 650);
    }
  };

  const startRound = (idx: number) => {
    setRoundIdx(idx);
    setPickedIds([]);
    setWrongId(null);
    setChefMessage('Tap the 4 right dishes to plate our signature thali!');
  };

  const resetGame = () => {
    setRoundIdx(0);
    setPickedIds([]);
    setWrongId(null);
    setScore(0);
    setMistakes(0);
    setChefMessage('Tap the 4 right dishes to plate our signature thali!');
  };

  return (
    <section
      className="festive-game-wash heritage-card-frame border border-[#F1C99B] p-6 sm:p-10 shadow-[0_18px_40px_-26px_rgba(122,18,48,0.28)]"
      aria-labelledby="thali-game-heading"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#0F6B6B] mb-1.5">
            Taste Quiz · Mini Game
          </p>
          <h2
            id="thali-game-heading"
            className="font-display text-3xl sm:text-4xl font-semibold text-[#7A1230] leading-tight"
          >
            Plate the Perfect Pakwaan Thali
          </h2>
          <p className="text-sm text-[#6E4350] mt-1.5">
            Discover the authentic dishes across our Kathiyawadi, Gujarati, and Punjabi kitchens in one quick game.
          </p>
        </div>

        <div className="flex items-center gap-5 text-xs shrink-0">
          <div>
            <span className="text-[#6E4350] block">Score</span>
            <strong className="font-display text-2xl text-[#7A1230] tabular-nums">{score}</strong>
          </div>
          <div className="h-8 w-px bg-[#E8B785]" aria-hidden="true" />
          <div>
            <span className="text-[#6E4350] inline-flex items-center gap-1">
              <Trophy className="w-3.5 h-3.5 text-[#E06D06]" aria-hidden="true" />
              Best
            </span>
            <strong className="font-display text-2xl text-[#E06D06] tabular-nums block">{bestScore}</strong>
          </div>
        </div>
      </div>

      {/* Round Switcher */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 border-b border-[#E8B785]">
        {ROUNDS.map((round, idx) => (
          <button
            key={round.thaliId}
            type="button"
            onClick={() => startRound(idx)}
            className={`px-4 py-2 text-xs font-semibold border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              idx === roundIdx
                ? 'bg-[#7A1230] text-[#FFF9F0] border-[#7A1230]'
                : 'bg-[#FFF9F0] text-[#6E4350] border-[#E8B785] hover:border-[#E0A31D]'
            }`}
          >
            {idx + 1}. {round.title.replace(' Special Thali', '')}
          </button>
        ))}
        <button
          type="button"
          onClick={resetGame}
          className="ml-auto inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#7A1230] hover:text-[#E06D06] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Chef Host & Brass Thali Progress Plate */}
        <div className="lg:col-span-5 flex flex-col items-center text-center bg-[#FFF9F0] border border-[#F1C99B] p-6">
          <div className="flex items-center gap-3 mb-4 text-left w-full border-b border-[#F1C99B] pb-4">
            <ChefLogo size={52} variant="dark" className={completed ? 'animate-chef-welcome' : ''} />
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#E06D06]">
                Chef’s Tip
              </p>
              <p className="text-xs text-[#2F111A] leading-snug">{chefMessage}</p>
            </div>
          </div>

          <p className="font-gujarati text-xs text-[#6E4350] mb-0.5">{activeRound.gujarati}</p>
          <h3 className="font-display text-2xl font-semibold text-[#7A1230] mb-1">
            {activeRound.title}
          </h3>
          <p className="text-xs text-[#6E4350] mb-5">{activeRound.clue}</p>

          {/* Brass Thali Platter (4 slots) */}
          <div className="relative w-56 h-56 rounded-full border-4 border-[#E0A31D] bg-gradient-to-br from-[#FFEFC7] via-[#FBD885] to-[#EEB84D] p-5 flex items-center justify-center shadow-inner mb-4">
            <div className="grid grid-cols-2 gap-3 w-full h-full">
              {[0, 1, 2, 3].map((slotIdx) => {
                const pickedDish = ALL_DISHES.find((d) => d.id === pickedIds[slotIdx]);
                return (
                  <div
                    key={slotIdx}
                    className={`rounded-full border flex flex-col items-center justify-center p-2 text-center transition-all duration-200 ${
                      pickedDish
                        ? 'bg-[#7A1230] border-[#F7D15C] text-[#FFF9F0] scale-100'
                        : 'bg-[#FFF9F0]/55 border-dashed border-[#B5720C]/50 text-[#6E4350]'
                    }`}
                  >
                    {pickedDish ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#F7D15C] mb-0.5" aria-hidden="true" />
                        <span className="text-[10px] font-semibold leading-tight">
                          {pickedDish.label}
                        </span>
                      </>
                    ) : (
                      <span className="text-[10px] font-medium opacity-75">Dish {slotIdx + 1}</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-xs text-[#6E4350] tabular-nums">
            {pickedIds.length} of 4 placed · {mistakes} {mistakes === 1 ? 'miss' : 'misses'}
          </p>
        </div>

        {/* Right: Dish Choice Grid / Win Panel */}
        <div className="lg:col-span-7">
          {completed ? (
            <div className="bg-[#FFF9F0] border border-[#E0A31D] p-7 text-center">
              <Sparkles className="w-7 h-7 text-[#E06D06] mx-auto mb-2" aria-hidden="true" />
              <h3 className="font-display text-3xl font-semibold text-[#7A1230] mb-2">
                {activeRound.title} Complete!
              </h3>
              <p className="text-sm text-[#6E4350] max-w-md mx-auto mb-5">
                Every platter at Pakwaan Kathiyawadi Restaurant is cooked fresh to order in pure vegetarian tradition — right here near Railway Under Bridge, Wadhwan.
              </p>

              <HeritageDivider className="max-w-[180px] mx-auto mb-5" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left mb-6">
                {ALL_DISHES.filter((d) => d.thaliId === activeRound.thaliId).map((d) => (
                  <div key={d.id} className="p-3 bg-[#FFEED8] border border-[#F1C99B]">
                    <p className="text-xs font-semibold text-[#7A1230]">
                      {d.label} <span className="font-gujarati font-normal text-[#6E4350]">· {d.gujarati}</span>
                    </p>
                    <p className="text-[11px] text-[#6E4350] mt-0.5">{d.tip}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                {liveThaliItem && (
                  <button
                    type="button"
                    onClick={() => addToCart(liveThaliItem, 1, true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#E06D06] text-[#FFF9F0] text-xs font-semibold hover:bg-[#BA5600] transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Order This Thali ({formatINR(liveThaliItem.price)})</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => startRound((roundIdx + 1) % ROUNDS.length)}
                  className="px-5 py-2.5 bg-[#7A1230] text-[#FFF9F0] text-xs font-semibold hover:bg-[#540A22] transition-colors cursor-pointer"
                >
                  {roundIdx < ROUNDS.length - 1 ? 'Play Next Thali' : 'Replay from Kathiyawadi'}
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3.5">
              {roundChoices.map((dish) => {
                const isPicked = pickedIds.includes(dish.id);
                const isWrong = wrongId === dish.id;
                return (
                  <button
                    key={dish.id}
                    type="button"
                    onClick={() => handlePick(dish)}
                    disabled={isPicked}
                    className={`p-4 text-left border transition-all duration-150 cursor-pointer ${
                      isPicked
                        ? 'bg-[#7A1230] border-[#7A1230] text-[#FFF9F0] cursor-default'
                        : isWrong
                        ? 'bg-[#FFF9F0] border-[#B01E3A] text-[#B01E3A] -translate-x-0.5'
                        : 'bg-[#FFF9F0] border-[#E8B785] text-[#2F111A] hover:border-[#E06D06] hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-display text-xl font-semibold leading-snug">
                        {dish.label}
                      </span>
                      {isPicked && <Check className="w-4 h-4 text-[#F7D15C] shrink-0 mt-1" />}
                    </div>
                    <span
                      className={`font-gujarati text-xs block mt-0.5 ${
                        isPicked ? 'text-[#F7D15C]' : 'text-[#6E4350]'
                      }`}
                    >
                      {dish.gujarati}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
