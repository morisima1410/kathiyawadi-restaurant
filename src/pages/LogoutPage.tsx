import { LogIn, LogOut } from 'lucide-react';
import { IMAGES } from '../data/seed';
import { ChefLogo, HeritageDivider, SafeImage } from '../components/Icons';

interface LogoutPageProps {
  restaurantName: string;
  gujaratiBrand: string;
  lastGuestName?: string;
  wasJustLoggedOut?: boolean;
  onLoginClick: () => void;
}

export function LogoutPage({
  restaurantName,
  gujaratiBrand,
  lastGuestName,
  wasJustLoggedOut = false,
  onLoginClick,
}: LogoutPageProps) {
  return (
    <div className="min-h-screen relative flex items-center justify-center bg-[#3B0617] px-5 py-12 overflow-hidden">
      {/* Subtle authentic Kathiyawadi thali background */}
      <SafeImage
        src={IMAGES.heroThali}
        alt="Kathiyawadi thali background"
        loading="eager"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-45"
      />
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#4D0820]/90 via-[#7A1230]/78 to-[#0E4F54]/82"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[540px] border border-[#E0A31D]/60 bg-[#FFF9F0] shadow-2xl overflow-hidden text-center heritage-card-frame animate-hero-fade-up">
        {/* Top Heritage Band */}
        <div className="bandhani-band px-8 py-8 border-b border-[#E0A31D]/40">
          <div className="flex justify-center mb-3">
            <ChefLogo size={88} variant="light" className="animate-chef-welcome" />
          </div>
          <p className="font-gujarati text-base text-[#F7D15C] tracking-wide mb-1">
            {gujaratiBrand}
          </p>
          <p className="font-display text-2xl sm:text-3xl font-semibold text-[#FFF9F0] leading-tight">
            {restaurantName}
          </p>
        </div>

        {/* Logout Body */}
        <div className="px-8 py-9 sm:px-10">
          <div className="inline-flex items-center justify-center w-11 h-11 border border-[#E0A31D] bg-[#FFEED8] text-[#7A1230] mb-4">
            <LogOut className="w-5 h-5" aria-hidden="true" />
          </div>

          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#E06D06] mb-1.5">
            {wasJustLoggedOut ? 'Session Ended' : 'Logout Screen'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#7A1230] mb-3 text-balance">
            {wasJustLoggedOut && lastGuestName
              ? `Thank you for visiting, ${lastGuestName}`
              : 'You are currently logged out'}
          </h1>

          <p className="text-sm text-[#6E4350] leading-relaxed max-w-sm mx-auto mb-6">
            {wasJustLoggedOut
              ? 'You have safely logged out of your visit. Log in again with your name, phone number, and city whenever you wish to order.'
              : 'Please log in with your full name, phone number, and city to welcome yourself into our kitchen and explore the menu.'}
          </p>

          <HeritageDivider className="max-w-[180px] mx-auto mb-6" />

          <button
            type="button"
            onClick={onLoginClick}
            className="btn-heritage w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-[#7A1230] text-[#FFF9F0] text-sm font-semibold hover:bg-[#540A22] cursor-pointer"
          >
            <LogIn className="w-4 h-4" aria-hidden="true" />
            <span>Login to Enter Restaurant</span>
          </button>

          <p className="text-[11px] text-[#6E4350] mt-5 leading-relaxed">
            Your cart, demo orders, and saved menu updates remain safely stored in this browser.
          </p>
        </div>
      </div>
    </div>
  );
}
