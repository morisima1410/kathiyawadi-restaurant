export type RouteView =
  | 'home'
  | 'menu'
  | 'daily-menu'
  | 'gallery'
  | 'about'
  | 'contact'
  | 'cart'
  | 'checkout'
  | 'order-confirmation'
  | 'login'
  | 'register'
  | 'account'
  | 'logout'
  | 'admin'
  | 'privacy'
  | 'terms';

export type MenuCategory =
  | 'Special Thalis'
  | 'Kathiyawadi Sabzi'
  | 'Gujarati Classics'
  | 'Punjabi Main'
  | 'Breads & Sides'
  | 'Sweets & Drinks';

export type DailySlot = 'special' | 'breakfast' | 'lunch' | 'dinner';

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Preparing'
  | 'Ready for Delivery'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

export type DayKey =
  | 'Sunday'
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday';

export interface MenuItem {
  id: string;
  name: string;
  gujaratiName?: string;
  category: MenuCategory;
  price: number;
  description: string;
  includes?: string[];
  image: string;
  available: boolean;
  featured?: boolean;
  isJainAvailable?: boolean;
  spiceLevel?: 'Mild' | 'Medium' | 'Spicy';
  servingNote?: string;
  objectPosition?: string;
}

export interface DailyMenuSchedule {
  [day: string]: {
    themeTitle: string;
    themeNote: string;
    special: string[];
    breakfast: string[];
    lunch: string[];
    dinner: string[];
  };
}

export interface CartItem {
  itemId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  category: MenuCategory;
}

export interface SavedAddress {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  street: string;
  landmark?: string;
  city: string;
  pincode: string;
}

export interface DemoUser {
  id: string;
  name: string;
  phone: string;
  email: string;
  city?: string;
  joinedAt: string;
  addresses: SavedAddress[];
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerId?: string;
  customerName: string;
  phone: string;
  fulfillment: 'delivery' | 'pickup';
  address?: {
    street: string;
    landmark?: string;
    city: string;
    pincode: string;
  };
  notes?: string;
  paymentMethod: 'Cash on Delivery';
  items: CartItem[];
  subtotal: number;
  discountCode?: string;
  discountAmount: number;
  deliveryCharge: number;
  total: number;
  status: OrderStatus;
  estimatedMinutes: number;
}

export interface DiscountOffer {
  code: string;
  label: string;
  type: 'percent' | 'flat';
  value: number;
  minOrder: number;
  active: boolean;
}

export interface RestaurantConfig {
  name: string;
  gujaratiBrand: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  landmark: string;
  openingHours: string;
  mapsUrl: string;
  mapsDirectionsUrl: string;
  mapsEmbedUrl: string;
  instagramUrl: string;
  facebookUrl: string;
  deliveryCharge: number;
  freeDeliveryAbove: number;
  minOrderAmount: number;
  servicePincodes: string[];
  announcement: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Thalis' | 'Kitchen Dishes' | 'Dining Space';
  caption: string;
  image: string;
  objectPosition?: string;
  isOwnerUploaded?: boolean;
}

export interface ContactInquiry {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  topic: string;
  message: string;
}

export interface AppState {
  config: RestaurantConfig;
  menuItems: MenuItem[];
  dailySchedule: DailyMenuSchedule;
  offers: DiscountOffer[];
  cart: CartItem[];
  orders: OrderRecord[];
  gallery: GalleryItem[];
  users: DemoUser[];
  currentUserId: string | null;
  inquiries: ContactInquiry[];
  appliedPromo: string | null;
  hasCompletedIntro?: boolean;
}
