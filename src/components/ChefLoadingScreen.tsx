import { useEffect, useState } from 'react';
import { ChefLogo, HeritageDivider } from './Icons';

interface ChefLoadingScreenProps {
  guestName?: string;
  guestCity?: string;
  gujaratiBrand: string;
  onFinished: () => void;
}

const PETALS = [
  { left: '16%', size: 'w-3 h-2', delay: '0s', duration: '2.9s' },
  { left: '28%', size: 'w-2.5 h-2', delay: '0.4s', duration: '2.6s' },
  { left: '44%', size: 'w-3.5 h-2.5', delay: '0.2s', duration: '3.1s' },
  { left: '62%', size: 'w-3 h-2', delay: '0.55s', duration: '2.7s' },
  { left: '76%', size: 'w-2.5 h-2', delay: '0.15s', duration: '3.0s' },
  { left: '86%', size: 'w-3 h-2', delay: '0.65s', duration: '2.8s' },
];

export function ChefLoadingScreen({
  guestName,
  guestCity,
  gujaratiBrand,
  onFinished,
}: ChefLoadingScreenProps) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setFading(true), 2450);
    const doneTimer = window.setTimeout(() => onFinished(), 3000);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onFinished]);

  return (
    <div
      className={`fixed inset-0 z-50 bandhani-band text-[#FFF9F0] flex flex-col items-center justify-center px-6 text-center overflow-hidden transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="status"
      aria-live="polite"
      aria-label="Opening Pakwaan Kathiyawadi Restaurant"
    >
      {/* Floating Saffron / Marigold Welcome Petals */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {PETALS.map((petal, idx) => (
          <span
            key={idx}
            className={`petal-float ${petal.size}`}
            style={{
              left: petal.left,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
            }}
          />
        ))}
      </div>

      {/* Animated Chef Stage with Double Rotating Heritage Rings & Warm Aura */}
      <div className="relative flex flex-col items-center mb-7">
        <div
          className="absolute -inset-9 rounded-full bg-[#E0A31D]/20 blur-2xl animate-aura-pulse"
          aria-hidden="true"
        />
        <div
          className="absolute -inset-7 rounded-full border border-[#F7D15C]/25 animate-spin-reverse-slow"
          aria-hidden="true"
        />
        <div
          className="absolute -inset-4 rounded-full border border-[#E0A31D]/45 border-dashed animate-spin-slow"
          aria-hidden="true"
        />
        <div className="relative animate-chef-welcome">
          <ChefLogo size={116} variant="light" />
        </div>
      </div>

      {/* Animated Steaming Brass Handi */}
      <div className="relative w-40 h-16 flex flex-col items-center justify-end mb-6" aria-hidden="true">
        <div className="flex items-end justify-center gap-3 mb-1">
          <span className="steam-wisp w-1 h-7 rounded-full bg-[#F7D15C]/80" />
          <span className="steam-wisp steam-delay-1 w-1.5 h-10 rounded-full bg-[#FFF9F0]/85" />
          <span className="steam-wisp steam-delay-2 w-1 h-7 rounded-full bg-[#F7D15C]/80" />
        </div>

        <div className="relative flex flex-col items-center animate-lid-lift">
          <div className="w-4 h-2 rounded-t-full bg-[#F7D15C] border border-[#E0A31D]" />
          <div className="w-24 h-4 rounded-t-full bg-gradient-to-b from-[#F7D15C] to-[#E06D06] border border-[#FFF9F0]/35" />
        </div>
        <div className="w-28 h-5 rounded-b-full bg-gradient-to-b from-[#E0A31D] to-[#B5720C] border-t border-[#FFF9F0]/45 shadow-lg flex items-center justify-center">
          <div className="w-16 h-0.5 bg-[#FFF9F0]/40 rounded-full" />
        </div>
      </div>

      {/* Staggered Personalized Greeting Reveal */}
      <p className="font-gujarati text-lg text-[#F7D15C] mb-1 tracking-wide animate-hero-fade-up">
        {gujaratiBrand}
      </p>
      <h2 className="font-display text-4xl sm:text-5xl font-semibold mb-2 animate-hero-fade-up animate-delay-100 gold-shimmer-text leading-tight">
        {guestName ? `Namaste, ${guestName}!` : 'Namaste & Welcome!'}
      </h2>
      <p className="text-sm sm:text-base text-[#FFEED8]/90 mb-5 max-w-md animate-hero-fade-up animate-delay-220">
        {guestCity
          ? `Welcome from ${guestCity} — preparing our Kathiyawadi kitchen for you...`
          : 'Serving fresh Punjabi, Gujarati & Kathiyawadi thalis...'}
      </p>

      <HeritageDivider className="w-full max-w-[220px] mb-5 animate-hero-fade-up animate-delay-340" />

      <div className="w-60 h-1 bg-[#FFF9F0]/15 overflow-hidden animate-hero-fade-up animate-delay-340">
        <div className="h-full bg-gradient-to-r from-[#E0A31D] via-[#FFF1CC] to-[#F7D15C] origin-left animate-load-progress" />
      </div>
    </div>
  );
}
