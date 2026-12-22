import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = '',
  objectPosition = 'center',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FFEED8] via-[#EAE0CC] to-[#DFCEB3] text-[#7A1230]/75 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="w-8 h-8 mb-2 stroke-[1.5]" aria-hidden="true" />
        <span className="font-display text-base leading-snug max-w-[200px]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      style={{ objectPosition }}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function HeritageDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-[#E0A31D]/60" />
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-[#E0A31D] shrink-0">
        <path d="M10 1L13.5 6.5L19 10L13.5 13.5L10 19L6.5 13.5L1 10L6.5 6.5L10 1Z" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="10" cy="10" r="2.2" fill="currentColor" />
      </svg>
      <div className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-[#E0A31D]/60" />
    </div>
  );
}

export function VegMark({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center w-3.5 h-3.5 border border-[#1E7A46] shrink-0 ${className}`}
      title="Pure Vegetarian"
      aria-label="Pure Vegetarian"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#1E7A46]" />
    </span>
  );
}

interface ChefLogoProps {
  className?: string;
  size?: number;
  variant?: 'light' | 'dark';
}

export function ChefLogo({ className = '', size = 36, variant = 'dark' }: ChefLogoProps) {
  const ringColor = variant === 'light' ? '#F7D15C' : '#7A1230';
  const fillBg = variant === 'light' ? '#540A22' : '#FFF9F0';
  const accent = '#E0A31D';
  const saffron = '#E06D06';
  const chefCoat = variant === 'light' ? '#FFF9F0' : '#7A1230';
  const faceFill = variant === 'light' ? '#F2E0C4' : '#F6E5CC';
  const strokeMain = variant === 'light' ? '#FFF9F0' : '#7A1230';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      {/* Heritage circular medallion frame */}
      <circle cx="32" cy="32" r="30" fill={fillBg} stroke={ringColor} strokeWidth="2" />
      <circle cx="32" cy="32" r="26.5" stroke={accent} strokeWidth="0.9" strokeDasharray="2.5 2.5" />

      {/* Puffy Chef Hat (Toque) */}
      <path
        d="M20 21C18.2 18.5 19 14.5 22.5 13.8C23.5 10.2 27.2 8.2 32 8.2C36.8 8.2 40.5 10.2 41.5 13.8C45 14.5 45.8 18.5 44 21L42.5 26H21.5L20 21Z"
        fill="#FFFFFF"
        stroke={strokeMain}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Saffron headband on chef hat */}
      <path d="M21.2 23.2H42.8V26.2H21.2V23.2Z" fill={saffron} />
      <path d="M26 15.5V21.5M32 14V21.5M38 15.5V21.5" stroke={accent} strokeWidth="1" strokeLinecap="round" opacity="0.7" />

      {/* Warm Smiling Face */}
      <path
        d="M22.5 26.2H41.5V33.5C41.5 39 37.3 42.5 32 42.5C26.7 42.5 22.5 39 22.5 33.5V26.2Z"
        fill={faceFill}
        stroke={strokeMain}
        strokeWidth="1.6"
      />

      {/* Friendly Eyes */}
      <circle cx="27.8" cy="31.5" r="1.4" fill="#2F111A" />
      <circle cx="36.2" cy="31.5" r="1.4" fill="#2F111A" />
      {/* Subtle warm smile cheeks */}
      <circle cx="25.2" cy="34.2" r="1.4" fill="#D98A6C" opacity="0.45" />
      <circle cx="38.8" cy="34.2" r="1.4" fill="#D98A6C" opacity="0.45" />

      {/* Classic Curled Hospitality Mustache */}
      <path
        d="M32 36.2C30.4 34.8 27.6 34.4 25.4 35.8C24.4 36.4 24.4 37.8 25.6 38C27.8 38.4 30.2 37.5 32 36.2Z"
        fill="#2F111A"
      />
      <path
        d="M32 36.2C33.6 34.8 36.4 34.4 38.6 35.8C39.6 36.4 39.6 37.8 38.4 38C36.2 38.4 33.8 37.5 32 36.2Z"
        fill="#2F111A"
      />

      {/* Welcoming Shoulders / Traditional Jacket */}
      <path
        d="M15.5 53C16.8 46.2 22.8 43 32 43C41.2 43 47.2 46.2 48.5 53C44.2 56.8 38.4 59 32 59C25.6 59 19.8 56.8 15.5 53Z"
        fill={chefCoat}
        stroke={ringColor}
        strokeWidth="1.2"
      />
      {/* Saffron Collar Sash */}
      <path d="M27.5 43L32 48.5L36.5 43" stroke={accent} strokeWidth="1.8" strokeLinejoin="round" />

      {/* Welcoming Namaste Hands */}
      <path
        d="M27.2 52.8C27.6 49.4 29.8 46.6 32 45.8C34.2 46.6 36.4 49.4 36.8 52.8L32 54.4L27.2 52.8Z"
        fill={faceFill}
        stroke={strokeMain}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M32 45.8V54.2" stroke={strokeMain} strokeWidth="1.2" />
    </svg>
  );
}

