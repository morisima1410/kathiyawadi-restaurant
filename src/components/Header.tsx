import { useState } from 'react';
import { LogOut, Menu, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { RouteView } from '../types';
import { ChefLogo } from './Icons';

const PRIMARY_NAV: { label: string; view: RouteView }[] = [
  { label: 'Home', view: 'home' },
  { label: 'Menu', view: 'menu' },
  { label: 'Daily Special', view: 'daily-menu' },
  { label: 'Gallery', view: 'gallery' },
  { label: 'Contact', view: 'contact' },
];

export function Header() {
  const { route, navigate, cartTotals, setCartDrawerOpen, currentUser, logoutDemoUser } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (view: RouteView) => {
    setMobileOpen(false);
    navigate(view);
  };

  const handleLogout = () => {
    setMobileOpen(false);
    logoutDemoUser();
    navigate('logout');
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFF9F0]/92 backdrop-blur-md border-b border-[#F1C99B] shadow-[0_4px_20px_-14px_rgba(122,18,48,0.28)]">
      <div className="toran-ribbon" aria-hidden="true" />
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Welcoming Chef Logo + Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="inline-flex items-center gap-2.5 font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-[#7A1230] hover:text-[#E06D06] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="Pakwaan Kathiyawadi Restaurant home"
        >
          <ChefLogo size={38} variant="dark" />
          <span>Pakwaan</span>
        </button>

        {/* Zone 2: 5 Concise Single-Line Nav Links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {PRIMARY_NAV.map((item) => {
            const active = route === item.view;
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => handleNav(item.view)}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 pb-0.5 cursor-pointer border-b ${
                  active
                    ? 'text-[#7A1230] border-[#E06D06]'
                    : 'text-[#6E4350] border-transparent hover:text-[#7A1230] hover:border-[#E0A31D]/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Cart & Logout */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleLogout}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#6E4350] hover:text-[#7A1230] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="Logout"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Logout</span>
          </button>

          <button
            type="button"
            onClick={() => setCartDrawerOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#7A1230] text-[#FFF9F0] text-xs font-semibold tracking-wide hover:bg-[#540A22] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={`Open cart with ${cartTotals.itemCount} items`}
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            <span>Cart</span>
            <span className="tabular-nums text-[#F7D15C]">({cartTotals.itemCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#7A1230] border border-[#F1C99B] hover:bg-[#FFEED8] transition-colors shrink-0 cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FFF9F0] border-t border-[#F1C99B] px-5 py-4 space-y-1">
          {PRIMARY_NAV.map((item) => (
            <button
              key={item.view}
              type="button"
              onClick={() => handleNav(item.view)}
              className={`block w-full text-left py-2.5 px-2 text-base font-medium border-b border-[#F1C99B]/60 transition-colors cursor-pointer ${
                route === item.view ? 'text-[#E06D06]' : 'text-[#2F111A] hover:text-[#7A1230]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNav('about')}
            className="block w-full text-left py-2.5 px-2 text-base font-medium text-[#2F111A] border-b border-[#F1C99B]/60 cursor-pointer"
          >
            About Us
          </button>
          <button
            type="button"
            onClick={() => handleNav(currentUser ? 'account' : 'login')}
            className="block w-full text-left py-2.5 px-2 text-base font-medium text-[#2F111A] border-b border-[#F1C99B]/60 cursor-pointer"
          >
            {currentUser ? `My Account (${currentUser.name.split(' ')[0]})` : 'Login / Register'}
          </button>
          <button
            type="button"
            onClick={() => handleNav('admin')}
            className="block w-full text-left py-2.5 px-2 text-base font-medium text-[#6E4350] border-b border-[#F1C99B]/60 cursor-pointer"
          >
            Admin Dashboard (Demo)
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-2 w-full text-left py-2.5 px-2 text-base font-medium text-[#B01E3A] cursor-pointer"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      )}
    </header>
  );
}
