import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import type {
  AppState,
  ContactInquiry,
  DailySlot,
  DayKey,
  DemoUser,
  DiscountOffer,
  GalleryItem,
  MenuItem,
  OrderRecord,
  OrderStatus,
  RestaurantConfig,
  RouteView,
  SavedAddress,
} from '../types';
import { clearAndResetState, loadState, saveState } from '../utils/storage';

interface CartTotals {
  itemCount: number;
  subtotal: number;
  discountAmount: number;
  appliedOffer: DiscountOffer | null;
  deliveryCharge: number;
  total: number;
  freeDeliveryRemaining: number;
  meetsMinOrder: boolean;
}

interface StoreContextValue {
  state: AppState;
  route: RouteView;
  navigate: (view: RouteView) => void;
  cartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  lastOrderId: string | null;
  setLastOrderId: (id: string | null) => void;
  toast: string | null;
  showToast: (msg: string) => void;
  currentUser: DemoUser | null;
  cartTotals: CartTotals;
  addToCart: (item: MenuItem, qty?: number, openDrawer?: boolean) => void;
  updateCartQty: (itemId: string, qty: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;
  placeDemoOrder: (payload: {
    customerName: string;
    phone: string;
    fulfillment: 'delivery' | 'pickup';
    address?: { street: string; landmark?: string; city: string; pincode: string };
    notes?: string;
  }) => OrderRecord;
  reorderItems: (order: OrderRecord) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  registerDemoUser: (data: { name: string; phone: string; email: string }) => { ok: boolean; message: string };
  loginDemoUser: (phoneOrEmail: string) => { ok: boolean; message: string };
  completeIntroLogin: (data: { fullName: string; phone: string; city: string }) => void;
  logoutDemoUser: () => void;
  updateDemoProfile: (data: { name: string; phone: string; email: string }) => void;
  addSavedAddress: (addr: Omit<SavedAddress, 'id'>) => void;
  deleteSavedAddress: (addrId: string) => void;
  addInquiry: (data: Omit<ContactInquiry, 'id' | 'createdAt'>) => void;
  // Admin actions
  upsertMenuItem: (item: MenuItem) => void;
  deleteMenuItem: (itemId: string) => void;
  updateDailyMenu: (day: DayKey, themeTitle: string, themeNote: string, slots: Record<DailySlot, string[]>) => void;
  updateConfig: (patch: Partial<RestaurantConfig>) => void;
  upsertOffer: (offer: DiscountOffer) => void;
  deleteOffer: (code: string) => void;
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  deleteGalleryItem: (id: string) => void;
  resetAllDemoData: () => void;
}

const VALID_ROUTES: RouteView[] = [
  'home',
  'menu',
  'daily-menu',
  'gallery',
  'about',
  'contact',
  'cart',
  'checkout',
  'order-confirmation',
  'login',
  'register',
  'account',
  'logout',
  'admin',
  'privacy',
  'terms',
];

function parseHashRoute(): RouteView {
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0] as RouteView;
  return VALID_ROUTES.includes(raw) ? raw : 'home';
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(() => loadState());
  const [route, setRoute] = useState<RouteView>(() => parseHashRoute());
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [lastOrderId, setLastOrderId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    const onHashChange = () => setRoute(parseHashRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(t);
  }, [toast]);

  const navigate = useCallback((view: RouteView) => {
    setRoute(view);
    window.location.hash = view === 'home' ? '' : `#/${view}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const currentUser = useMemo(
    () => state.users.find((u) => u.id === state.currentUserId) || null,
    [state.users, state.currentUserId]
  );

  const cartTotals = useMemo<CartTotals>(() => {
    const itemCount = state.cart.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const appliedOffer =
      state.appliedPromo
        ? state.offers.find(
            (o) =>
              o.active &&
              o.code.toUpperCase() === state.appliedPromo?.toUpperCase() &&
              subtotal >= o.minOrder
          ) || null
        : null;

    const discountAmount = appliedOffer
      ? appliedOffer.type === 'percent'
        ? Math.round((subtotal * appliedOffer.value) / 100)
        : Math.min(subtotal, appliedOffer.value)
      : 0;

    const afterDiscount = Math.max(0, subtotal - discountAmount);
    const qualifiesFree = subtotal >= state.config.freeDeliveryAbove || subtotal === 0;
    const deliveryCharge = qualifiesFree ? 0 : state.config.deliveryCharge;
    const freeDeliveryRemaining = Math.max(0, state.config.freeDeliveryAbove - subtotal);
    const meetsMinOrder = subtotal >= state.config.minOrderAmount;

    return {
      itemCount,
      subtotal,
      discountAmount,
      appliedOffer,
      deliveryCharge,
      total: afterDiscount + deliveryCharge,
      freeDeliveryRemaining,
      meetsMinOrder,
    };
  }, [state.cart, state.offers, state.appliedPromo, state.config]);

  const addToCart = useCallback(
    (item: MenuItem, qty = 1, openDrawer = false) => {
      if (!item.available) {
        showToast(`${item.name} is currently unavailable`);
        return;
      }
      setState((prev) => {
        const existing = prev.cart.find((c) => c.itemId === item.id);
        const nextCart = existing
          ? prev.cart.map((c) =>
              c.itemId === item.id ? { ...c, quantity: c.quantity + qty, price: item.price } : c
            )
          : [
              ...prev.cart,
              {
                itemId: item.id,
                name: item.name,
                price: item.price,
                quantity: qty,
                image: item.image,
                category: item.category,
              },
            ];
        return { ...prev, cart: nextCart };
      });
      showToast(`Added ${item.name} to cart`);
      if (openDrawer) setCartDrawerOpen(true);
    },
    [showToast]
  );

  const updateCartQty = useCallback((itemId: string, qty: number) => {
    setState((prev) => ({
      ...prev,
      cart:
        qty <= 0
          ? prev.cart.filter((c) => c.itemId !== itemId)
          : prev.cart.map((c) => (c.itemId === itemId ? { ...c, quantity: qty } : c)),
    }));
  }, []);

  const removeFromCart = useCallback((itemId: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((c) => c.itemId !== itemId),
    }));
  }, []);

  const clearCart = useCallback(() => {
    setState((prev) => ({ ...prev, cart: [], appliedPromo: null }));
  }, []);

  const applyPromoCode = useCallback(
    (code: string) => {
      const normalized = code.trim().toUpperCase();
      const offer = state.offers.find((o) => o.code.toUpperCase() === normalized && o.active);
      if (!offer) {
        return { ok: false, message: 'Code not found or inactive.' };
      }
      const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
      if (subtotal < offer.minOrder) {
        return {
          ok: false,
          message: `Minimum order of ₹${offer.minOrder} required for ${offer.code}.`,
        };
      }
      setState((prev) => ({ ...prev, appliedPromo: offer.code }));
      return { ok: true, message: `Offer ${offer.code} applied.` };
    },
    [state.offers, state.cart]
  );

  const removePromoCode = useCallback(() => {
    setState((prev) => ({ ...prev, appliedPromo: null }));
  }, []);

  const placeDemoOrder = useCallback(
    (payload: {
      customerName: string;
      phone: string;
      fulfillment: 'delivery' | 'pickup';
      address?: { street: string; landmark?: string; city: string; pincode: string };
      notes?: string;
    }) => {
      const id = `PKW-${Math.floor(2100 + Math.random() * 7800)}`;
      const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
      const offer = state.appliedPromo
        ? state.offers.find(
            (o) =>
              o.active &&
              o.code.toUpperCase() === state.appliedPromo?.toUpperCase() &&
              subtotal >= o.minOrder
          ) || null
        : null;
      const discountAmount = offer
        ? offer.type === 'percent'
          ? Math.round((subtotal * offer.value) / 100)
          : Math.min(subtotal, offer.value)
        : 0;
      const deliveryCharge =
        payload.fulfillment === 'pickup' || subtotal >= state.config.freeDeliveryAbove
          ? 0
          : state.config.deliveryCharge;
      const total = Math.max(0, subtotal - discountAmount) + deliveryCharge;

      const order: OrderRecord = {
        id,
        createdAt: new Date().toISOString(),
        customerId: state.currentUserId || undefined,
        customerName: payload.customerName.trim(),
        phone: payload.phone.trim(),
        fulfillment: payload.fulfillment,
        address: payload.address,
        notes: payload.notes?.trim() || undefined,
        paymentMethod: 'Cash on Delivery',
        items: state.cart.map((c) => ({ ...c })),
        subtotal,
        discountCode: offer?.code,
        discountAmount,
        deliveryCharge,
        total,
        status: 'Confirmed',
        estimatedMinutes: payload.fulfillment === 'pickup' ? 20 : 35,
      };

      setState((prev) => ({
        ...prev,
        orders: [order, ...prev.orders],
        cart: [],
        appliedPromo: null,
      }));
      setLastOrderId(order.id);
      return order;
    },
    [state.cart, state.appliedPromo, state.offers, state.config, state.currentUserId]
  );

  const reorderItems = useCallback(
    (order: OrderRecord) => {
      setState((prev) => {
        const nextCart = [...prev.cart];
        order.items.forEach((oi) => {
          const liveItem = prev.menuItems.find((m) => m.id === oi.itemId);
          if (!liveItem || !liveItem.available) return;
          const idx = nextCart.findIndex((c) => c.itemId === oi.itemId);
          if (idx >= 0) {
            nextCart[idx] = {
              ...nextCart[idx],
              quantity: nextCart[idx].quantity + oi.quantity,
              price: liveItem.price,
            };
          } else {
            nextCart.push({
              itemId: liveItem.id,
              name: liveItem.name,
              price: liveItem.price,
              quantity: oi.quantity,
              image: liveItem.image,
              category: liveItem.category,
            });
          }
        });
        return { ...prev, cart: nextCart };
      });
      showToast('Available items added to your cart');
      setCartDrawerOpen(true);
    },
    [showToast]
  );

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus) => {
      setState((prev) => ({
        ...prev,
        orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
      }));
      showToast(`Order ${orderId} marked as ${status}`);
    },
    [showToast]
  );

  const registerDemoUser = useCallback(
    (data: { name: string; phone: string; email: string }) => {
      const exists = state.users.find(
        (u) =>
          u.phone.replace(/\D/g, '') === data.phone.replace(/\D/g, '') ||
          (data.email && u.email.toLowerCase() === data.email.toLowerCase())
      );
      if (exists) {
        return { ok: false, message: 'A demo profile with this mobile or email already exists.' };
      }
      const user: DemoUser = {
        id: `usr-${Date.now()}`,
        name: data.name.trim(),
        phone: data.phone.trim(),
        email: data.email.trim(),
        joinedAt: new Date().toISOString(),
        addresses: [],
      };
      setState((prev) => ({
        ...prev,
        users: [...prev.users, user],
        currentUserId: user.id,
      }));
      showToast(`Welcome, ${user.name}`);
      return { ok: true, message: 'Demo profile created.' };
    },
    [state.users, showToast]
  );

  const loginDemoUser = useCallback(
    (phoneOrEmail: string) => {
      const cleaned = phoneOrEmail.trim().toLowerCase();
      const digits = cleaned.replace(/\D/g, '');
      const user = state.users.find(
        (u) =>
          (digits.length >= 10 && u.phone.replace(/\D/g, '') === digits) ||
          (u.email && u.email.toLowerCase() === cleaned)
      );
      if (!user) {
        return {
          ok: false,
          message: 'No demo profile found. Register a new demo profile first.',
        };
      }
      setState((prev) => ({ ...prev, currentUserId: user.id }));
      showToast(`Signed in as ${user.name}`);
      return { ok: true, message: 'Signed in.' };
    },
    [state.users, showToast]
  );

  const completeIntroLogin = useCallback(
    (data: { fullName: string; phone: string; city: string }) => {
      const digits = data.phone.replace(/\D/g, '');
      setState((prev) => {
        const existing = prev.users.find((u) => u.phone.replace(/\D/g, '') === digits);
        if (existing) {
          const updated: DemoUser = {
            ...existing,
            name: data.fullName.trim(),
            phone: data.phone.trim(),
            city: data.city.trim(),
          };
          return {
            ...prev,
            users: prev.users.map((u) => (u.id === existing.id ? updated : u)),
            currentUserId: existing.id,
            hasCompletedIntro: true,
          };
        }
        const user: DemoUser = {
          id: `usr-${Date.now()}`,
          name: data.fullName.trim(),
          phone: data.phone.trim(),
          email: '',
          city: data.city.trim(),
          joinedAt: new Date().toISOString(),
          addresses: [],
        };
        return {
          ...prev,
          users: [...prev.users, user],
          currentUserId: user.id,
          hasCompletedIntro: true,
        };
      });
    },
    []
  );

  const logoutDemoUser = useCallback(() => {
    setState((prev) => ({ ...prev, currentUserId: null, hasCompletedIntro: false }));
    showToast('Signed out of demo profile');
  }, [showToast]);

  const updateDemoProfile = useCallback(
    (data: { name: string; phone: string; email: string }) => {
      if (!state.currentUserId) return;
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) =>
          u.id === prev.currentUserId
            ? { ...u, name: data.name.trim(), phone: data.phone.trim(), email: data.email.trim() }
            : u
        ),
      }));
      showToast('Profile updated');
    },
    [state.currentUserId, showToast]
  );

  const addSavedAddress = useCallback(
    (addr: Omit<SavedAddress, 'id'>) => {
      if (!state.currentUserId) return;
      const newAddr: SavedAddress = { ...addr, id: `addr-${Date.now()}` };
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) =>
          u.id === prev.currentUserId ? { ...u, addresses: [newAddr, ...u.addresses] } : u
        ),
      }));
      showToast('Address saved');
    },
    [state.currentUserId, showToast]
  );

  const deleteSavedAddress = useCallback(
    (addrId: string) => {
      if (!state.currentUserId) return;
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) =>
          u.id === prev.currentUserId
            ? { ...u, addresses: u.addresses.filter((a) => a.id !== addrId) }
            : u
        ),
      }));
      showToast('Address removed');
    },
    [state.currentUserId, showToast]
  );

  const addInquiry = useCallback(
    (data: Omit<ContactInquiry, 'id' | 'createdAt'>) => {
      const record: ContactInquiry = {
        ...data,
        id: `INQ-${Date.now().toString().slice(-5)}`,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({ ...prev, inquiries: [record, ...prev.inquiries] }));
      showToast('Message saved (demo contact log)');
    },
    [showToast]
  );

  const upsertMenuItem = useCallback(
    (item: MenuItem) => {
      setState((prev) => {
        const exists = prev.menuItems.some((m) => m.id === item.id);
        const menuItems = exists
          ? prev.menuItems.map((m) => (m.id === item.id ? item : m))
          : [item, ...prev.menuItems];
        const cart = prev.cart.map((c) =>
          c.itemId === item.id ? { ...c, name: item.name, price: item.price, image: item.image } : c
        );
        return { ...prev, menuItems, cart };
      });
      showToast(`Saved ${item.name}`);
    },
    [showToast]
  );

  const deleteMenuItem = useCallback(
    (itemId: string) => {
      setState((prev) => ({
        ...prev,
        menuItems: prev.menuItems.filter((m) => m.id !== itemId),
        cart: prev.cart.filter((c) => c.itemId !== itemId),
      }));
      showToast('Menu item deleted');
    },
    [showToast]
  );

  const updateDailyMenu = useCallback(
    (day: DayKey, themeTitle: string, themeNote: string, slots: Record<DailySlot, string[]>) => {
      setState((prev) => ({
        ...prev,
        dailySchedule: {
          ...prev.dailySchedule,
          [day]: { themeTitle, themeNote, ...slots },
        },
      }));
      showToast(`Updated ${day} menu`);
    },
    [showToast]
  );

  const updateConfig = useCallback(
    (patch: Partial<RestaurantConfig>) => {
      setState((prev) => ({
        ...prev,
        config: { ...prev.config, ...patch },
      }));
      showToast('Restaurant settings saved');
    },
    [showToast]
  );

  const upsertOffer = useCallback(
    (offer: DiscountOffer) => {
      const code = offer.code.trim().toUpperCase();
      setState((prev) => {
        const exists = prev.offers.some((o) => o.code.toUpperCase() === code);
        const offers = exists
          ? prev.offers.map((o) => (o.code.toUpperCase() === code ? { ...offer, code } : o))
          : [...prev.offers, { ...offer, code }];
        return { ...prev, offers };
      });
      showToast(`Saved offer ${code}`);
    },
    [showToast]
  );

  const deleteOffer = useCallback(
    (code: string) => {
      setState((prev) => ({
        ...prev,
        offers: prev.offers.filter((o) => o.code.toUpperCase() !== code.toUpperCase()),
        appliedPromo:
          prev.appliedPromo?.toUpperCase() === code.toUpperCase() ? null : prev.appliedPromo,
      }));
      showToast(`Removed offer ${code}`);
    },
    [showToast]
  );

  const addGalleryItem = useCallback(
    (item: Omit<GalleryItem, 'id'>) => {
      setState((prev) => ({
        ...prev,
        gallery: [{ ...item, id: `gal-${Date.now()}` }, ...prev.gallery],
      }));
      showToast('Photo added to gallery');
    },
    [showToast]
  );

  const deleteGalleryItem = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        gallery: prev.gallery.filter((g) => g.id !== id),
      }));
      showToast('Gallery photo removed');
    },
    [showToast]
  );

  const resetAllDemoData = useCallback(() => {
    const fresh = clearAndResetState();
    setState(fresh);
    setLastOrderId(null);
    showToast('Demo data restored to defaults');
  }, [showToast]);

  return (
    <StoreContext.Provider
      value={{
        state,
        route,
        navigate,
        cartDrawerOpen,
        setCartDrawerOpen,
        lastOrderId,
        setLastOrderId,
        toast,
        showToast,
        currentUser,
        cartTotals,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        applyPromoCode,
        removePromoCode,
        placeDemoOrder,
        reorderItems,
        updateOrderStatus,
        registerDemoUser,
        loginDemoUser,
        completeIntroLogin,
        logoutDemoUser,
        updateDemoProfile,
        addSavedAddress,
        deleteSavedAddress,
        addInquiry,
        upsertMenuItem,
        deleteMenuItem,
        updateDailyMenu,
        updateConfig,
        upsertOffer,
        deleteOffer,
        addGalleryItem,
        deleteGalleryItem,
        resetAllDemoData,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
