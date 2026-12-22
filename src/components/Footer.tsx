import { MapPin, Phone, Clock } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Footer() {
  const { state, navigate, currentUser, logoutDemoUser } = useStore();
  const { config } = state;

  return (
    <footer className="bandhani-band text-[#FFF9F0] mt-20">
      <div className="toran-ribbon" aria-hidden="true" />
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#E0A31D]/25">
          {/* Brand */}
          <div className="space-y-3">
            <p className="font-gujarati text-lg text-[#F7D15C] tracking-wide">
              {config.gujaratiBrand}
            </p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-[#FFF9F0]">
              {config.name}
            </h2>
            <p className="text-sm text-[#F1C99B]/85 leading-relaxed">
              Serving warm Punjabi, Gujarati, and authentic Kathiyawadi pure-vegetarian meals to families and travelers in Surendranagar.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-display text-xl font-semibold text-[#F7D15C] mb-4">Explore</h3>
            <ul className="space-y-2.5 text-sm text-[#F1C99B]">
              <li>
                <button type="button" onClick={() => navigate('home')} className="hover:text-[#FFF9F0] transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('menu')} className="hover:text-[#FFF9F0] transition-colors cursor-pointer">
                  Our Food Menu
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('daily-menu')} className="hover:text-[#FFF9F0] transition-colors cursor-pointer">
                  Daily Special
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('gallery')} className="hover:text-[#FFF9F0] transition-colors cursor-pointer">
                  Gallery
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('about')} className="hover:text-[#FFF9F0] transition-colors cursor-pointer">
                  About Us
                </button>
              </li>
            </ul>
          </div>

          {/* Guest & Management */}
          <div>
            <h3 className="font-display text-xl font-semibold text-[#F7D15C] mb-4">Ordering</h3>
            <ul className="space-y-2.5 text-sm text-[#F1C99B]">
              <li>
                <button type="button" onClick={() => navigate('cart')} className="hover:text-[#FFF9F0] transition-colors cursor-pointer">
                  View Cart
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('checkout')} className="hover:text-[#FFF9F0] transition-colors cursor-pointer">
                  Checkout & Delivery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate(currentUser ? 'account' : 'login')}
                  className="hover:text-[#FFF9F0] transition-colors cursor-pointer"
                >
                  {currentUser ? 'My Account & Orders' : 'Login / Register'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('order-confirmation')} className="hover:text-[#FFF9F0] transition-colors cursor-pointer">
                  Track Demo Order
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('admin')} className="hover:text-[#FFF9F0] transition-colors cursor-pointer">
                  Admin Dashboard (Demo)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    logoutDemoUser();
                    navigate('logout');
                  }}
                  className="hover:text-[#FFF9F0] transition-colors cursor-pointer"
                >
                  Logout Page
                </button>
              </li>
            </ul>
          </div>

          {/* Verified Contact */}
          <div className="space-y-3">
            <h3 className="font-display text-xl font-semibold text-[#F7D15C] mb-4">Visit Us</h3>
            <p className="flex items-start gap-2.5 text-sm text-[#F1C99B]/90 leading-relaxed">
              <MapPin className="w-4 h-4 mt-0.5 text-[#F7D15C] shrink-0" aria-hidden="true" />
              <span>{config.address}</span>
            </p>
            <p className="flex items-center gap-2.5 text-sm text-[#F1C99B]/90 tabular-nums">
              <Phone className="w-4 h-4 text-[#F7D15C] shrink-0" aria-hidden="true" />
              <a href={`tel:${config.phone.replace(/\s+/g, '')}`} className="hover:text-[#FFF9F0] transition-colors">
                {config.phone}
              </a>
            </p>
            <p className="flex items-center gap-2.5 text-sm text-[#F1C99B]/90">
              <Clock className="w-4 h-4 text-[#F7D15C] shrink-0" aria-hidden="true" />
              <span>{config.openingHours}</span>
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={config.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#F7D15C]/60 text-xs font-medium text-[#FFF9F0] hover:bg-[#E0A31D]/20 transition-colors"
              >
                Google Maps
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F1C99B]/75">
          <p>
            © {new Date().getFullYear()} {config.name}, Wadhwan, Surendranagar. Demo ordering data is stored locally in your browser.
          </p>
          <div className="flex items-center gap-5">
            <button type="button" onClick={() => navigate('privacy')} className="hover:text-[#FFF9F0] transition-colors cursor-pointer">
              Privacy Policy
            </button>
            <button type="button" onClick={() => navigate('terms')} className="hover:text-[#FFF9F0] transition-colors cursor-pointer">
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
