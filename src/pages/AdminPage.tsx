import React, { useMemo, useState } from 'react';
import { Pencil, Plus, RotateCcw, Trash2, Upload } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DAYS_OF_WEEK, IMAGES, MENU_CATEGORIES, ORDER_STATUSES } from '../data/seed';
import type { DailySlot, DayKey, DiscountOffer, GalleryItem, MenuCategory, MenuItem, OrderStatus } from '../types';
import { formatINR, formatOrderDate } from '../utils/storage';
import { SafeImage } from '../components/Icons';

type AdminTab = 'overview' | 'menu' | 'daily' | 'orders' | 'settings';

export function AdminPage() {
  const {
    state,
    upsertMenuItem,
    deleteMenuItem,
    updateDailyMenu,
    updateOrderStatus,
    updateConfig,
    upsertOffer,
    deleteOffer,
    addGalleryItem,
    deleteGalleryItem,
    resetAllDemoData,
    setLastOrderId,
    navigate,
  } = useStore();

  const [tab, setTab] = useState<AdminTab>('overview');

  // Menu form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [itemName, setItemName] = useState('');
  const [itemGujarati, setItemGujarati] = useState('');
  const [itemCategory, setItemCategory] = useState<MenuCategory>('Kathiyawadi Sabzi');
  const [itemPrice, setItemPrice] = useState('120');
  const [itemDesc, setItemDesc] = useState('');
  const [itemIncludes, setItemIncludes] = useState('');
  const [itemImage, setItemImage] = useState<string>(IMAGES.kathiyawadiThali);
  const [itemAvailable, setItemAvailable] = useState(true);
  const [itemJain, setItemJain] = useState(false);

  // Daily menu state
  const [selectedDay, setSelectedDay] = useState<DayKey>('Sunday');
  const currentDayData = state.dailySchedule[selectedDay];

  // Offers form state
  const [offerCode, setOfferCode] = useState('');
  const [offerLabel, setOfferLabel] = useState('');
  const [offerType, setOfferType] = useState<'percent' | 'flat'>('percent');
  const [offerValue, setOfferValue] = useState('10');
  const [offerMin, setOfferMin] = useState('250');

  // Gallery upload state
  const [galTitle, setGalTitle] = useState('');
  const [galCategory, setGalCategory] = useState<GalleryItem['category']>('Dining Space');
  const [galCaption, setGalCaption] = useState('');
  const [galImage, setGalImage] = useState('');

  // Settings form state
  const [cfgPhone, setCfgPhone] = useState(state.config.phone);
  const [cfgAddress, setCfgAddress] = useState(state.config.address);
  const [cfgHours, setCfgHours] = useState(state.config.openingHours);
  const [cfgDelivery, setCfgDelivery] = useState(String(state.config.deliveryCharge));
  const [cfgFreeAbove, setCfgFreeAbove] = useState(String(state.config.freeDeliveryAbove));
  const [cfgMinOrder, setCfgMinOrder] = useState(String(state.config.minOrderAmount));
  const [cfgPincodes, setCfgPincodes] = useState(state.config.servicePincodes.join(', '));
  const [cfgInsta, setCfgInsta] = useState(state.config.instagramUrl);
  const [cfgFb, setCfgFb] = useState(state.config.facebookUrl);

  const metrics = useMemo(() => {
    const activeOrders = state.orders.filter((o) => o.status !== 'Cancelled');
    const revenue = activeOrders.reduce((sum, o) => sum + o.total, 0);
    const avgOrder = activeOrders.length > 0 ? Math.round(revenue / activeOrders.length) : 0;

    const dishCounts = new Map<string, number>();
    activeOrders.forEach((o) =>
      o.items.forEach((i) => dishCounts.set(i.name, (dishCounts.get(i.name) || 0) + i.quantity))
    );
    const topDishes = Array.from(dishCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
    const maxCount = topDishes[0]?.[1] || 1;

    return {
      totalOrders: state.orders.length,
      activeCount: activeOrders.length,
      revenue,
      avgOrder,
      topDishes,
      maxCount,
    };
  }, [state.orders]);

  const handleFileToDataUrl = (file: File | undefined, onLoad: (url: string) => void) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') onLoad(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const resetMenuForm = () => {
    setEditingId(null);
    setItemName('');
    setItemGujarati('');
    setItemCategory('Kathiyawadi Sabzi');
    setItemPrice('120');
    setItemDesc('');
    setItemIncludes('');
    setItemImage(IMAGES.kathiyawadiThali);
    setItemAvailable(true);
    setItemJain(false);
  };

  const startEditItem = (item: MenuItem) => {
    setEditingId(item.id);
    setItemName(item.name);
    setItemGujarati(item.gujaratiName || '');
    setItemCategory(item.category);
    setItemPrice(String(item.price));
    setItemDesc(item.description);
    setItemIncludes((item.includes || []).join(', '));
    setItemImage(item.image);
    setItemAvailable(item.available);
    setItemJain(Boolean(item.isJainAvailable));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveMenuItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName.trim()) return;
    const parsedPrice = Math.max(1, Number(itemPrice) || 0);
    const item: MenuItem = {
      id: editingId || `dish-${Date.now()}`,
      name: itemName.trim(),
      gujaratiName: itemGujarati.trim() || undefined,
      category: itemCategory,
      price: parsedPrice,
      description: itemDesc.trim() || 'Freshly prepared pure vegetarian dish.',
      includes: itemIncludes
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      image: itemImage.trim() || IMAGES.kathiyawadiThali,
      available: itemAvailable,
      isJainAvailable: itemJain,
      spiceLevel: 'Medium',
    };
    upsertMenuItem(item);
    resetMenuForm();
  };

  const toggleDailyDish = (slot: DailySlot, itemId: string) => {
    const existing = currentDayData[slot] || [];
    const next = existing.includes(itemId)
      ? existing.filter((id) => id !== itemId)
      : [...existing, itemId];
    updateDailyMenu(selectedDay, currentDayData.themeTitle, currentDayData.themeNote, {
      special: slot === 'special' ? next : currentDayData.special,
      breakfast: slot === 'breakfast' ? next : currentDayData.breakfast,
      lunch: slot === 'lunch' ? next : currentDayData.lunch,
      dinner: slot === 'dinner' ? next : currentDayData.dinner,
    });
  };

  const handleSaveOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!offerCode.trim() || !offerLabel.trim()) return;
    const offer: DiscountOffer = {
      code: offerCode.trim().toUpperCase(),
      label: offerLabel.trim(),
      type: offerType,
      value: Math.max(1, Number(offerValue) || 1),
      minOrder: Math.max(0, Number(offerMin) || 0),
      active: true,
    };
    upsertOffer(offer);
    setOfferCode('');
    setOfferLabel('');
  };

  const handleSaveGallery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!galTitle.trim() || !galImage.trim()) return;
    addGalleryItem({
      title: galTitle.trim(),
      category: galCategory,
      caption: galCaption.trim() || 'Uploaded by restaurant owner.',
      image: galImage.trim(),
      isOwnerUploaded: true,
    });
    setGalTitle('');
    setGalCaption('');
    setGalImage('');
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateConfig({
      phone: cfgPhone.trim(),
      address: cfgAddress.trim(),
      openingHours: cfgHours.trim(),
      deliveryCharge: Math.max(0, Number(cfgDelivery) || 0),
      freeDeliveryAbove: Math.max(0, Number(cfgFreeAbove) || 0),
      minOrderAmount: Math.max(0, Number(cfgMinOrder) || 0),
      servicePincodes: cfgPincodes
        .split(',')
        .map((p) => p.trim())
        .filter((p) => /^\d{6}$/.test(p)),
      instagramUrl: cfgInsta.trim(),
      facebookUrl: cfgFb.trim(),
    });
  };

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#E06D06] mb-1">
            Frontend Demo · No Server Authentication
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#7A1230]">
            Admin Dashboard
          </h1>
        </div>
        <button
          type="button"
          onClick={resetAllDemoData}
          className="inline-flex items-center gap-2 px-4 py-2 border border-[#7A1230] text-xs font-semibold text-[#7A1230] hover:bg-[#7A1230]/5 cursor-pointer self-start md:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset Demo Data</span>
        </button>
      </div>

      <div className="mb-8 p-4 bg-[#FFEED8] border border-[#F1C99B] text-xs text-[#2F111A] leading-relaxed">
        <strong>Demo Notice:</strong> Changes made here (thali prices, menu items, daily specials, orders, delivery charges, promo codes, and uploaded photos) are saved in browser LocalStorage and reflect immediately across the website. Because this is a frontend-only demo, there is no secure server-side admin authentication.
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-[#F1C99B]">
        {(
          [
            { key: 'overview', label: 'Overview & Reports' },
            { key: 'menu', label: `Menu & Thali Prices (${state.menuItems.length})` },
            { key: 'daily', label: 'Daily Menus' },
            { key: 'orders', label: `Demo Orders (${state.orders.length})` },
            { key: 'settings', label: 'Delivery, Offers & Photos' },
          ] as const
        ).map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`px-4 py-2.5 text-xs font-semibold border whitespace-nowrap shrink-0 cursor-pointer ${
              tab === t.key
                ? 'bg-[#7A1230] text-[#FFF9F0] border-[#7A1230]'
                : 'bg-[#FFF9F0] text-[#6E4350] border-[#F1C99B] hover:border-[#E0A31D]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB: OVERVIEW */}
      {tab === 'overview' && (
        <div className="space-y-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-5 bg-[#FFF9F0] border border-[#F1C99B]">
              <p className="text-xs text-[#6E4350] mb-1">Demo Revenue</p>
              <p className="font-display text-3xl font-semibold text-[#7A1230] tabular-nums">
                {formatINR(metrics.revenue)}
              </p>
            </div>
            <div className="p-5 bg-[#FFF9F0] border border-[#F1C99B]">
              <p className="text-xs text-[#6E4350] mb-1">Total Orders</p>
              <p className="font-display text-3xl font-semibold text-[#7A1230] tabular-nums">
                {metrics.totalOrders}
              </p>
            </div>
            <div className="p-5 bg-[#FFF9F0] border border-[#F1C99B]">
              <p className="text-xs text-[#6E4350] mb-1">Avg Order Value</p>
              <p className="font-display text-3xl font-semibold text-[#E06D06] tabular-nums">
                {formatINR(metrics.avgOrder)}
              </p>
            </div>
            <div className="p-5 bg-[#FFF9F0] border border-[#F1C99B]">
              <p className="text-xs text-[#6E4350] mb-1">Menu Dishes</p>
              <p className="font-display text-3xl font-semibold text-[#7A1230] tabular-nums">
                {state.menuItems.length}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-6 bg-[#FFF9F0] border border-[#F1C99B]">
              <h2 className="font-display text-2xl font-semibold text-[#7A1230] mb-4">
                Top Ordered Dishes (Demo)
              </h2>
              {metrics.topDishes.length === 0 ? (
                <p className="text-sm text-[#6E4350]">No active orders yet.</p>
              ) : (
                <div className="space-y-3">
                  {metrics.topDishes.map(([dish, count]) => (
                    <div key={dish}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium text-[#2F111A]">{dish}</span>
                        <span className="tabular-nums text-[#6E4350]">{count} sold</span>
                      </div>
                      <div className="h-2.5 bg-[#FFEED8] overflow-hidden">
                        <div
                          className="h-full bg-[#E06D06]"
                          style={{ width: `${Math.round((count / metrics.maxCount) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 bg-[#FFF9F0] border border-[#F1C99B]">
              <h2 className="font-display text-2xl font-semibold text-[#7A1230] mb-4">
                Contact Inquiries ({state.inquiries.length})
              </h2>
              {state.inquiries.length === 0 ? (
                <p className="text-sm text-[#6E4350]">
                  Messages sent from the Contact page appear here locally.
                </p>
              ) : (
                <ul className="divide-y divide-[#F1C99B] text-sm max-h-64 overflow-y-auto">
                  {state.inquiries.map((inq) => (
                    <li key={inq.id} className="py-3">
                      <p className="font-semibold text-[#7A1230]">
                        {inq.name} · <span className="tabular-nums font-normal">{inq.phone}</span>
                      </p>
                      <p className="text-xs text-[#E06D06] mb-1">{inq.topic}</p>
                      <p className="text-xs text-[#2F111A]">{inq.message}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB: MENU */}
      {tab === 'menu' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form onSubmit={handleSaveMenuItem} className="lg:col-span-5 bg-[#FFEED8] border border-[#F1C99B] p-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#7A1230]">
              {editingId ? 'Edit Dish / Thali Price' : 'Add New Menu Item'}
            </h2>
            <div>
              <label className="block text-xs font-medium mb-1">Dish Name *</label>
              <input
                type="text"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                required
                className="w-full px-3 py-2 bg-[#FFF9F0] border border-[#E8B785] text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Gujarati Label</label>
                <input
                  type="text"
                  value={itemGujarati}
                  onChange={(e) => setItemGujarati(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FFF9F0] border border-[#E8B785] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Price (₹) *</label>
                <input
                  type="number"
                  min={1}
                  value={itemPrice}
                  onChange={(e) => setItemPrice(e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-[#FFF9F0] border border-[#E8B785] text-sm tabular-nums"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Category</label>
              <select
                value={itemCategory}
                onChange={(e) => setItemCategory(e.target.value as MenuCategory)}
                className="w-full px-3 py-2 bg-[#FFF9F0] border border-[#E8B785] text-sm"
              >
                {MENU_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Description</label>
              <textarea
                rows={2}
                value={itemDesc}
                onChange={(e) => setItemDesc(e.target.value)}
                className="w-full px-3 py-2 bg-[#FFF9F0] border border-[#E8B785] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Included Items (comma-separated, for Thalis)</label>
              <input
                type="text"
                value={itemIncludes}
                onChange={(e) => setItemIncludes(e.target.value)}
                className="w-full px-3 py-2 bg-[#FFF9F0] border border-[#E8B785] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Image URL or Upload Photo</label>
              <input
                type="text"
                value={itemImage}
                onChange={(e) => setItemImage(e.target.value)}
                className="w-full px-3 py-2 bg-[#FFF9F0] border border-[#E8B785] text-xs mb-2"
              />
              <label className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#7A1230] text-xs text-[#7A1230] cursor-pointer hover:bg-[#FFF9F0]">
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Upload Local Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFileToDataUrl(e.target.files?.[0], setItemImage)}
                />
              </label>
            </div>
            <div className="flex gap-5 text-xs">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={itemAvailable}
                  onChange={(e) => setItemAvailable(e.target.checked)}
                  className="accent-[#7A1230]"
                />
                Available
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={itemJain}
                  onChange={(e) => setItemJain(e.target.checked)}
                  className="accent-[#7A1230]"
                />
                Jain Option
              </label>
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 py-2.5 bg-[#7A1230] text-[#FFF9F0] text-xs font-semibold cursor-pointer"
              >
                {editingId ? 'Save Changes' : 'Add Dish'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetMenuForm}
                  className="px-4 py-2.5 border border-[#7A1230] text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-7 divide-y divide-[#F1C99B] border-y border-[#F1C99B]">
            {state.menuItems.map((item) => (
              <div key={item.id} className="py-4 flex items-center gap-4">
                <SafeImage
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover border border-[#F1C99B] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-display text-xl font-semibold text-[#7A1230] truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#6E4350] tabular-nums">
                    {item.category} · <strong>{formatINR(item.price)}</strong> ·{' '}
                    <span className={item.available ? 'text-[#1E7A46]' : 'text-[#B01E3A]'}>
                      {item.available ? 'Available' : 'Unavailable'}
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => upsertMenuItem({ ...item, available: !item.available })}
                    className="px-2.5 py-1.5 border border-[#E8B785] text-[11px] font-medium hover:border-[#7A1230] cursor-pointer"
                  >
                    {item.available ? 'Mark Off' : 'Mark On'}
                  </button>
                  <button
                    type="button"
                    onClick={() => startEditItem(item)}
                    className="p-2 text-[#7A1230] hover:bg-[#FFEED8] cursor-pointer"
                    aria-label={`Edit ${item.name}`}
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteMenuItem(item.id)}
                    className="p-2 text-[#6E4350] hover:text-[#B01E3A] cursor-pointer"
                    aria-label={`Delete ${item.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: DAILY MENU */}
      {tab === 'daily' && (
        <div className="space-y-6">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {DAYS_OF_WEEK.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setSelectedDay(d)}
                className={`px-4 py-2 text-xs font-semibold border whitespace-nowrap cursor-pointer ${
                  selectedDay === d
                    ? 'bg-[#7A1230] text-[#FFF9F0] border-[#7A1230]'
                    : 'bg-[#FFF9F0] text-[#6E4350] border-[#F1C99B]'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {(['special', 'breakfast', 'lunch', 'dinner'] as DailySlot[]).map((slot) => (
              <div key={slot} className="p-5 bg-[#FFF9F0] border border-[#F1C99B]">
                <h3 className="font-display text-2xl font-semibold text-[#7A1230] capitalize mb-3">
                  {slot === 'special' ? "Today's Special" : `${slot} Menu`}
                </h3>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {state.menuItems.map((item) => {
                    const checked = currentDayData[slot].includes(item.id);
                    return (
                      <label key={item.id} className="flex items-center gap-2.5 text-sm cursor-pointer">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleDailyDish(slot, item.id)}
                          className="accent-[#7A1230]"
                        />
                        <span className="flex-1 truncate">{item.name}</span>
                        <span className="text-xs text-[#6E4350] tabular-nums">{formatINR(item.price)}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: ORDERS */}
      {tab === 'orders' && (
        <div className="overflow-x-auto border border-[#F1C99B] bg-[#FFF9F0]">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#FFEED8] text-xs text-[#7A1230] border-b border-[#F1C99B]">
              <tr>
                <th className="py-3 px-4 font-semibold">Order</th>
                <th className="py-3 px-4 font-semibold">Customer</th>
                <th className="py-3 px-4 font-semibold">Items</th>
                <th className="py-3 px-4 font-semibold">Total</th>
                <th className="py-3 px-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1C99B]">
              {state.orders.map((order) => (
                <tr key={order.id} className="align-top">
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => {
                        setLastOrderId(order.id);
                        navigate('order-confirmation');
                      }}
                      className="font-semibold text-[#7A1230] underline cursor-pointer tabular-nums"
                    >
                      {order.id}
                    </button>
                    <p className="text-[11px] text-[#6E4350] tabular-nums">
                      {formatOrderDate(order.createdAt)}
                    </p>
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="font-medium text-[#2F111A]">{order.customerName}</p>
                    <p className="text-xs text-[#6E4350] tabular-nums">{order.phone}</p>
                    {order.address && (
                      <p className="text-[11px] text-[#6E4350]">
                        {order.address.pincode} · {order.fulfillment}
                      </p>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#2F111A] max-w-xs">
                    {order.items.map((i) => `${i.quantity}× ${i.name}`).join(', ')}
                  </td>
                  <td className="py-3.5 px-4 font-semibold tabular-nums whitespace-nowrap">
                    {formatINR(order.total)}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                      className="px-2.5 py-1.5 bg-[#FFF9F0] border border-[#E8B785] text-xs font-medium focus:outline-none focus:border-[#E06D06]"
                      aria-label={`Update status for ${order.id}`}
                    >
                      {ORDER_STATUSES.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB: SETTINGS, OFFERS & GALLERY */}
      {tab === 'settings' && (
        <div className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <form onSubmit={handleSaveSettings} className="bg-[#FFF9F0] border border-[#F1C99B] p-6 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#7A1230]">
                Restaurant &amp; Delivery Settings
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1">Phone Number</label>
                  <input value={cfgPhone} onChange={(e) => setCfgPhone(e.target.value)} className="w-full px-3 py-2 border border-[#E8B785] text-sm tabular-nums" />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Opening Hours</label>
                  <input value={cfgHours} onChange={(e) => setCfgHours(e.target.value)} className="w-full px-3 py-2 border border-[#E8B785] text-sm" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Full Address</label>
                <input value={cfgAddress} onChange={(e) => setCfgAddress(e.target.value)} className="w-full px-3 py-2 border border-[#E8B785] text-sm" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1">Delivery Fee (₹)</label>
                  <input type="number" value={cfgDelivery} onChange={(e) => setCfgDelivery(e.target.value)} className="w-full px-3 py-2 border border-[#E8B785] text-sm tabular-nums" />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Free Above (₹)</label>
                  <input type="number" value={cfgFreeAbove} onChange={(e) => setCfgFreeAbove(e.target.value)} className="w-full px-3 py-2 border border-[#E8B785] text-sm tabular-nums" />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Min Order (₹)</label>
                  <input type="number" value={cfgMinOrder} onChange={(e) => setCfgMinOrder(e.target.value)} className="w-full px-3 py-2 border border-[#E8B785] text-sm tabular-nums" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Serviceable Pincodes (comma-separated)</label>
                <input value={cfgPincodes} onChange={(e) => setCfgPincodes(e.target.value)} className="w-full px-3 py-2 border border-[#E8B785] text-sm tabular-nums" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1">Instagram URL (optional)</label>
                  <input value={cfgInsta} onChange={(e) => setCfgInsta(e.target.value)} placeholder="https://instagram.com/..." className="w-full px-3 py-2 border border-[#E8B785] text-xs" />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Facebook URL (optional)</label>
                  <input value={cfgFb} onChange={(e) => setCfgFb(e.target.value)} placeholder="https://facebook.com/..." className="w-full px-3 py-2 border border-[#E8B785] text-xs" />
                </div>
              </div>
              <button type="submit" className="px-6 py-2.5 bg-[#7A1230] text-[#FFF9F0] text-xs font-semibold cursor-pointer">
                Save Settings
              </button>
            </form>

            {/* Offers */}
            <div className="bg-[#FFF9F0] border border-[#F1C99B] p-6 space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#7A1230]">
                Discounts &amp; Offers
              </h2>
              <form onSubmit={handleSaveOffer} className="space-y-3 border-b border-[#F1C99B] pb-5">
                <div className="grid grid-cols-2 gap-3">
                  <input value={offerCode} onChange={(e) => setOfferCode(e.target.value)} placeholder="CODE (e.g. FEST15)" className="px-3 py-2 border border-[#E8B785] text-sm uppercase" />
                  <select value={offerType} onChange={(e) => setOfferType(e.target.value as 'percent' | 'flat')} className="px-3 py-2 border border-[#E8B785] text-sm">
                    <option value="percent">Percent (%)</option>
                    <option value="flat">Flat (₹)</option>
                  </select>
                </div>
                <input value={offerLabel} onChange={(e) => setOfferLabel(e.target.value)} placeholder="Short offer description" className="w-full px-3 py-2 border border-[#E8B785] text-sm" />
                <div className="grid grid-cols-2 gap-3">
                  <input type="number" value={offerValue} onChange={(e) => setOfferValue(e.target.value)} placeholder="Value" className="px-3 py-2 border border-[#E8B785] text-sm tabular-nums" />
                  <input type="number" value={offerMin} onChange={(e) => setOfferMin(e.target.value)} placeholder="Min Order (₹)" className="px-3 py-2 border border-[#E8B785] text-sm tabular-nums" />
                </div>
                <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#7A1230] text-[#FFF9F0] text-xs font-semibold cursor-pointer">
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add / Update Offer</span>
                </button>
              </form>

              <ul className="divide-y divide-[#F1C99B] text-sm">
                {state.offers.map((offer) => (
                  <li key={offer.code} className="py-3 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-[#7A1230]">
                        {offer.code}{' '}
                        <span className="text-xs font-normal text-[#6E4350]">
                          · {offer.active ? 'Active' : 'Paused'}
                        </span>
                      </p>
                      <p className="text-xs text-[#6E4350]">{offer.label}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => upsertOffer({ ...offer, active: !offer.active })}
                        className="px-2.5 py-1 border border-[#E8B785] text-xs cursor-pointer"
                      >
                        {offer.active ? 'Pause' : 'Enable'}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteOffer(offer.code)}
                        className="p-1.5 text-[#6E4350] hover:text-[#B01E3A] cursor-pointer"
                        aria-label={`Delete offer ${offer.code}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Owner Real Restaurant Photo Uploader */}
          <div className="bg-[#FFEED8] border border-[#F1C99B] p-6">
            <h2 className="font-display text-2xl font-semibold text-[#7A1230] mb-1">
              Upload Real Restaurant Photos to Gallery
            </h2>
            <p className="text-xs text-[#6E4350] mb-5">
              Replace or add actual storefront exterior, interior, or dish photos directly from your device (stored locally in this browser).
            </p>
            <form onSubmit={handleSaveGallery} className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
              <input value={galTitle} onChange={(e) => setGalTitle(e.target.value)} placeholder="Photo title" className="px-3 py-2 bg-[#FFF9F0] border border-[#E8B785] text-sm" />
              <select value={galCategory} onChange={(e) => setGalCategory(e.target.value as GalleryItem['category'])} className="px-3 py-2 bg-[#FFF9F0] border border-[#E8B785] text-sm">
                <option value="Dining Space">Dining Space</option>
                <option value="Thalis">Thalis</option>
                <option value="Kitchen Dishes">Kitchen Dishes</option>
              </select>
              <input value={galCaption} onChange={(e) => setGalCaption(e.target.value)} placeholder="Short caption" className="px-3 py-2 bg-[#FFF9F0] border border-[#E8B785] text-sm" />
              <div className="flex gap-2">
                <label className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-[#7A1230] bg-[#FFF9F0] text-xs font-medium cursor-pointer">
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{galImage ? 'Ready' : 'Choose'}</span>
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileToDataUrl(e.target.files?.[0], setGalImage)} />
                </label>
                <button type="submit" className="px-4 py-2 bg-[#7A1230] text-[#FFF9F0] text-xs font-semibold cursor-pointer">
                  Add
                </button>
              </div>
            </form>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {state.gallery.map((g) => (
                <div key={g.id} className="bg-[#FFF9F0] border border-[#F1C99B] p-2">
                  <SafeImage src={g.image} alt={g.title} className="w-full h-20 object-cover mb-1.5" />
                  <p className="text-[11px] font-medium truncate">{g.title}</p>
                  <button
                    type="button"
                    onClick={() => deleteGalleryItem(g.id)}
                    className="text-[11px] text-[#B01E3A] hover:underline mt-0.5 cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
