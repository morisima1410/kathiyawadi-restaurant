import { INITIAL_STATE } from '../data/seed';
import type { AppState, DayKey } from '../types';
import { DAYS_OF_WEEK } from '../data/seed';

const STORAGE_KEY = 'pakwaan_kathiyawadi_state_v1';

export function loadState(): AppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...INITIAL_STATE,
      ...parsed,
      config: { ...INITIAL_STATE.config, ...(parsed.config || {}) },
      menuItems: Array.isArray(parsed.menuItems) && parsed.menuItems.length > 0
        ? parsed.menuItems
        : INITIAL_STATE.menuItems,
      dailySchedule: parsed.dailySchedule || INITIAL_STATE.dailySchedule,
      offers: Array.isArray(parsed.offers) ? parsed.offers : INITIAL_STATE.offers,
      cart: Array.isArray(parsed.cart) ? parsed.cart : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : INITIAL_STATE.orders,
      gallery: Array.isArray(parsed.gallery) && parsed.gallery.length > 0
        ? parsed.gallery
        : INITIAL_STATE.gallery,
      users: Array.isArray(parsed.users) ? parsed.users : [],
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
    };
  } catch {
    return INITIAL_STATE;
  }
}

export function saveState(state: AppState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function clearAndResetState(): AppState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return INITIAL_STATE;
}

export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `₹${safe.toLocaleString('en-IN')}`;
}

export function getTodayDayKey(): DayKey {
  return DAYS_OF_WEEK[new Date().getDay()] || 'Sunday';
}

export function formatOrderDate(iso: string): string {
  try {
    return new Date(iso).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export function isValidIndianPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 || (digits.length === 12 && digits.startsWith('91'));
}

export function isValidPincode(pin: string): boolean {
  return /^\d{6}$/.test(pin.trim());
}
