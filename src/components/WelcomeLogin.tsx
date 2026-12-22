import React, { useState } from 'react';
import { ArrowRight, MapPin, Phone, User } from 'lucide-react';
import { IMAGES } from '../data/seed';
import { isValidIndianPhone } from '../utils/storage';
import { ChefLogo, HeritageDivider, SafeImage } from './Icons';

interface WelcomeLoginProps {
  restaurantName: string;
  gujaratiBrand: string;
  initialName?: string;
  initialPhone?: string;
  initialCity?: string;
  onComplete: (data: { fullName: string; phone: string; city: string }) => void;
}

export function WelcomeLogin({
  restaurantName,
  gujaratiBrand,
  initialName = '',
  initialPhone = '',
  initialCity = '',
  onComplete,
}: WelcomeLoginProps) {
  const [fullName, setFullName] = useState(initialName);
  const [phone, setPhone] = useState(initialPhone);
  const [city, setCity] = useState(initialCity);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!isValidIndianPhone(phone)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (city.trim().length < 2) {
      setError('Please enter your city name.');
      return;
    }

    onComplete({
      fullName: fullName.trim(),
      phone: phone.trim(),
      city: city.trim(),
    });
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-[#3B0617] px-5 py-10 overflow-hidden">
      {/* Authentic Kathiyawadi food backdrop with deep maroon editorial scrim */}
      <SafeImage
        src={IMAGES.heroThali}
        alt="Kathiyawadi thali welcome background"
        loading="eager"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
      />
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#4D0820]/90 via-[#7A1230]/76 to-[#0E4F54]/80"
        aria-hidden="true"
      />

      {/* Centered Heritage Welcome Card */}
      <div className="relative z-10 w-full max-w-[960px] grid grid-cols-1 lg:grid-cols-12 border border-[#E0A31D]/55 bg-[#FFF9F0] shadow-2xl overflow-hidden heritage-card-frame animate-hero-fade-up">
        {/* Left: Welcoming Chef Greeting */}
        <div className="lg:col-span-5 bandhani-band text-[#FFF9F0] p-8 sm:p-10 flex flex-col items-center justify-center text-center border-b lg:border-b-0 lg:border-r border-[#E0A31D]/35">
          <div className="mb-4 animate-chef-welcome">
            <ChefLogo size={96} variant="light" />
          </div>
          <p className="font-gujarati text-lg text-[#F7D15C] mb-1.5 tracking-wide">
            {gujaratiBrand}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-[#FFF9F0] mb-3 text-balance">
            Welcome to {restaurantName}
          </h1>
          <HeritageDivider className="w-full max-w-[180px] my-3" />
          <p className="text-sm text-[#FFEED8]/88 leading-relaxed max-w-xs">
            Authentic Punjabi, Gujarati &amp; Kathiyawadi pure-vegetarian dining from Wadhwan, Surendranagar.
          </p>
        </div>

        {/* Right: Quick Guest Login Form */}
        <div className="lg:col-span-7 p-8 sm:p-10 bg-[#FFF9F0] flex flex-col justify-center">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#E06D06] mb-1.5">
            Guest Introduction
          </p>
          <h2 className="font-display text-3xl sm:text-[34px] font-semibold text-[#7A1230] leading-tight mb-2">
            Please introduce yourself
          </h2>
          <p className="text-sm text-[#6E4350] mb-7">
            Share your name, phone number, and city to enter our kitchen menu and order seamlessly.
          </p>

          {error && (
            <div className="mb-5 p-3 border border-[#B01E3A]/40 bg-[#FFEED8] text-sm text-[#B01E3A]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="intro-name" className="block text-xs font-semibold text-[#2F111A] mb-1.5">
                Full Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#6E4350] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  id="intro-name"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full pl-10 pr-4 py-3 bg-[#FFF9F0] border border-[#E8B785] text-sm text-[#2F111A] placeholder:text-[#6E4350]/70 focus:outline-none focus:border-[#E06D06]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="intro-phone" className="block text-xs font-semibold text-[#2F111A] mb-1.5">
                Phone Number *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#6E4350] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  id="intro-phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full pl-10 pr-4 py-3 bg-[#FFF9F0] border border-[#E8B785] text-sm text-[#2F111A] tabular-nums placeholder:text-[#6E4350]/70 focus:outline-none focus:border-[#E06D06]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="intro-city" className="block text-xs font-semibold text-[#2F111A] mb-1.5">
                City Name *
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-[#6E4350] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  id="intro-city"
                  type="text"
                  autoComplete="address-level2"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Surendranagar, Wadhwan, Rajkot"
                  className="w-full pl-10 pr-4 py-3 bg-[#FFF9F0] border border-[#E8B785] text-sm text-[#2F111A] placeholder:text-[#6E4350]/70 focus:outline-none focus:border-[#E06D06]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-heritage w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-[#7A1230] text-[#FFF9F0] text-sm font-semibold hover:bg-[#540A22] cursor-pointer"
            >
              <span>Login &amp; Enter Restaurant</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>

          <p className="text-[11px] text-[#6E4350] mt-5 leading-relaxed">
            No password required. Your details are saved only inside your browser’s local storage to personalize your visit and pre-fill delivery checkout.
          </p>
        </div>
      </div>
    </div>
  );
}
