import { useCallback, useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { WelcomeLogin } from './components/WelcomeLogin';
import { ChefLoadingScreen } from './components/ChefLoadingScreen';
import { LogoutPage } from './pages/LogoutPage';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { DailyMenuPage } from './pages/DailyMenuPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { AccountPage, LoginPage, RegisterPage } from './pages/AuthPages';
import { AdminPage } from './pages/AdminPage';
import { PrivacyPage, TermsPage } from './pages/LegalPages';

type EntryStage = 'logout' | 'intro-login' | 'loading' | 'app';

function AppShell() {
  const { state, currentUser, route, toast, completeIntroLogin, navigate } = useStore();
  // Always begin at the Logout page whenever entering/reloading the restaurant website
  const [entryStage, setEntryStage] = useState<EntryStage>('logout');
  const [lastGuestName, setLastGuestName] = useState<string>('');
  const [wasJustLoggedOut, setWasJustLoggedOut] = useState(false);

  const handleOpenIntroLogin = useCallback(() => {
    if (route === 'logout') navigate('home');
    setWasJustLoggedOut(false);
    setEntryStage('intro-login');
  }, [route, navigate]);

  const handleIntroComplete = useCallback(
    (data: { fullName: string; phone: string; city: string }) => {
      setLastGuestName(data.fullName);
      setWasJustLoggedOut(false);
      completeIntroLogin(data);
      setEntryStage('loading');
      navigate('home');
    },
    [completeIntroLogin, navigate]
  );

  const handleLoaderFinished = useCallback(() => {
    setEntryStage('app');
  }, []);

  // Show Logout page on fresh website entry or whenever user clicks Logout
  if (entryStage === 'logout' || route === 'logout') {
    const loggedOutByAction = route === 'logout';
    return (
      <LogoutPage
        restaurantName={state.config.name}
        gujaratiBrand={state.config.gujaratiBrand}
        lastGuestName={lastGuestName || currentUser?.name || ''}
        wasJustLoggedOut={wasJustLoggedOut || loggedOutByAction}
        onLoginClick={handleOpenIntroLogin}
      />
    );
  }

  // Show Guest Introduction Login (Full Name, Phone Number, City Name)
  if (entryStage === 'intro-login') {
    return (
      <WelcomeLogin
        restaurantName={state.config.name}
        gujaratiBrand={state.config.gujaratiBrand}
        initialName={currentUser?.name || ''}
        initialPhone={currentUser?.phone || ''}
        initialCity={currentUser?.city || ''}
        onComplete={handleIntroComplete}
      />
    );
  }

  const renderPage = () => {
    switch (route) {
      case 'menu':
        return <MenuPage />;
      case 'daily-menu':
        return <DailyMenuPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'cart':
        return <CartPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'order-confirmation':
        return <OrderConfirmationPage />;
      case 'login':
        return <LoginPage />;
      case 'register':
        return <RegisterPage />;
      case 'account':
        return <AccountPage />;
      case 'admin':
        return <AdminPage />;
      case 'privacy':
        return <PrivacyPage />;
      case 'terms':
        return <TermsPage />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col text-[#2F111A]">
      {entryStage === 'loading' && (
        <ChefLoadingScreen
          guestName={currentUser?.name || lastGuestName}
          guestCity={currentUser?.city}
          gujaratiBrand={state.config.gujaratiBrand}
          onFinished={handleLoaderFinished}
        />
      )}

      <Header />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <CartDrawer />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 bg-[#7A1230] text-[#FFF9F0] text-xs font-medium border border-[#E0A31D]/60 shadow-lg whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}
