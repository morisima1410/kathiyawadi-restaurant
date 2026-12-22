import React, { useState } from 'react';
import { LogOut, Plus, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR, formatOrderDate, isValidIndianPhone, isValidPincode } from '../utils/storage';

export function LoginPage() {
  const { loginDemoUser, navigate } = useStore();
  const [identifier, setIdentifier] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!identifier.trim()) {
      setError('Enter your registered mobile number or email.');
      return;
    }
    const res = loginDemoUser(identifier);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    navigate('account');
  };

  return (
    <div className="max-w-md mx-auto px-5 py-20">
      <div className="bg-[#FFF9F0] border border-[#F1C99B] p-8">
        <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#E06D06] mb-2">
          Customer Demo Profile
        </p>
        <h1 className="font-display text-4xl font-semibold text-[#7A1230] mb-2">Sign In</h1>
        <p className="text-xs text-[#6E4350] leading-relaxed mb-6">
          Demonstration only: no passwords are collected or stored in LocalStorage. Real authentication requires a secure backend.
        </p>

        {error && (
          <div className="mb-4 p-3 border border-[#B01E3A]/40 bg-[#FFEED8] text-xs text-[#B01E3A]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#2F111A] mb-1.5">
              Mobile Number or Email
            </label>
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="e.g. 9825012345"
              className="w-full px-3.5 py-2.5 bg-[#FFF9F0] border border-[#E8B785] text-sm focus:outline-none focus:border-[#E06D06]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#7A1230] text-[#FFF9F0] text-sm font-semibold hover:bg-[#540A22] cursor-pointer"
          >
            Continue to Demo Profile
          </button>
        </form>

        <p className="text-xs text-[#6E4350] mt-6 text-center">
          New here?{' '}
          <button
            type="button"
            onClick={() => navigate('register')}
            className="underline font-semibold text-[#7A1230] cursor-pointer"
          >
            Create a demo profile
          </button>
        </p>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const { registerDemoUser, navigate } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!isValidIndianPhone(phone)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    const res = registerDemoUser({ name, phone, email });
    if (!res.ok) {
      setError(res.message);
      return;
    }
    navigate('account');
  };

  return (
    <div className="max-w-md mx-auto px-5 py-20">
      <div className="bg-[#FFF9F0] border border-[#F1C99B] p-8">
        <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#E06D06] mb-2">
          Customer Demo Profile
        </p>
        <h1 className="font-display text-4xl font-semibold text-[#7A1230] mb-2">Register</h1>
        <p className="text-xs text-[#6E4350] leading-relaxed mb-6">
          Creates a local browser demo profile to save delivery addresses and browse order history. Do not enter real passwords or sensitive data.
        </p>

        {error && (
          <div className="mb-4 p-3 border border-[#B01E3A]/40 bg-[#FFEED8] text-xs text-[#B01E3A]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#2F111A] mb-1.5">Full Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#FFF9F0] border border-[#E8B785] text-sm focus:outline-none focus:border-[#E06D06]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#2F111A] mb-1.5">Mobile Number *</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#FFF9F0] border border-[#E8B785] text-sm tabular-nums focus:outline-none focus:border-[#E06D06]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#2F111A] mb-1.5">Email (optional)</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#FFF9F0] border border-[#E8B785] text-sm focus:outline-none focus:border-[#E06D06]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#7A1230] text-[#FFF9F0] text-sm font-semibold hover:bg-[#540A22] cursor-pointer"
          >
            Create Demo Profile
          </button>
        </form>

        <p className="text-xs text-[#6E4350] mt-6 text-center">
          Already created a demo profile?{' '}
          <button
            type="button"
            onClick={() => navigate('login')}
            className="underline font-semibold text-[#7A1230] cursor-pointer"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}

export function AccountPage() {
  const {
    state,
    currentUser,
    logoutDemoUser,
    updateDemoProfile,
    addSavedAddress,
    deleteSavedAddress,
    reorderItems,
    setLastOrderId,
    navigate,
  } = useStore();

  const [tab, setTab] = useState<'orders' | 'addresses' | 'profile'>('orders');
  const [name, setName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [email, setEmail] = useState(currentUser?.email || '');

  const [addrLabel, setAddrLabel] = useState('Home');
  const [addrStreet, setAddrStreet] = useState('');
  const [addrLandmark, setAddrLandmark] = useState('');
  const [addrPin, setAddrPin] = useState('363001');
  const [addrError, setAddrError] = useState('');

  if (!currentUser) {
    return (
      <div className="max-w-lg mx-auto px-5 py-24 text-center">
        <h1 className="font-display text-4xl text-[#7A1230] mb-3">Customer Account (Demo)</h1>
        <p className="text-sm text-[#6E4350] mb-6">
          Sign in or register a local demo profile to manage saved addresses and order history.
        </p>
        <div className="flex justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate('login')}
            className="px-6 py-2.5 bg-[#7A1230] text-[#FFF9F0] text-sm font-semibold cursor-pointer"
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => navigate('register')}
            className="px-6 py-2.5 border border-[#7A1230] text-[#7A1230] text-sm font-semibold cursor-pointer"
          >
            Register
          </button>
        </div>
      </div>
    );
  }

  const myOrders = state.orders.filter(
    (o) => o.customerId === currentUser.id || o.phone.replace(/\D/g, '') === currentUser.phone.replace(/\D/g, '')
  );

  const handleAddAddr = (e: React.FormEvent) => {
    e.preventDefault();
    setAddrError('');
    if (addrStreet.trim().length < 5) {
      setAddrError('Please enter a street address.');
      return;
    }
    if (!isValidPincode(addrPin)) {
      setAddrError('Enter a valid 6-digit pincode.');
      return;
    }
    addSavedAddress({
      label: addrLabel.trim() || 'Home',
      fullName: currentUser.name,
      phone: currentUser.phone,
      street: addrStreet.trim(),
      landmark: addrLandmark.trim() || undefined,
      city: 'Wadhwan, Surendranagar',
      pincode: addrPin.trim(),
    });
    setAddrStreet('');
    setAddrLandmark('');
  };

  return (
    <div className="max-w-[1100px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8 pb-5 border-b border-[#F1C99B]">
        <div>
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#E06D06] mb-1">
            Demo Profile · LocalStorage Only
          </p>
          <h1 className="font-display text-4xl font-semibold text-[#7A1230]">
            Namaste, {currentUser.name}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            logoutDemoUser();
            navigate('logout');
          }}
          className="inline-flex items-center gap-2 px-4 py-2 border border-[#7A1230] text-xs font-semibold text-[#7A1230] hover:bg-[#7A1230]/5 cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Logout</span>
        </button>
      </div>

      <div className="flex gap-2 mb-8 border-b border-[#F1C99B] pb-4 overflow-x-auto">
        {(
          [
            { key: 'orders', label: `My Orders (${myOrders.length})` },
            { key: 'addresses', label: `Saved Addresses (${currentUser.addresses.length})` },
            { key: 'profile', label: 'Profile Details' },
          ] as const
        ).map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 text-xs font-semibold border whitespace-nowrap cursor-pointer ${
              tab === t.key
                ? 'bg-[#7A1230] text-[#FFF9F0] border-[#7A1230]'
                : 'bg-[#FFF9F0] text-[#6E4350] border-[#F1C99B]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'orders' && (
        <div className="space-y-4">
          {myOrders.length === 0 ? (
            <div className="p-10 text-center bg-[#FFEED8]/50 border border-[#F1C99B]">
              <p className="text-sm text-[#6E4350] mb-4">You have not placed any demo orders under this profile yet.</p>
              <button
                type="button"
                onClick={() => navigate('menu')}
                className="px-5 py-2.5 bg-[#7A1230] text-[#FFF9F0] text-xs font-semibold cursor-pointer"
              >
                Order Now
              </button>
            </div>
          ) : (
            myOrders.map((order) => (
              <div key={order.id} className="p-6 bg-[#FFF9F0] border border-[#F1C99B] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#6E4350] tabular-nums mb-1">
                    {formatOrderDate(order.createdAt)} · {order.status}
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#7A1230]">
                    Order #{order.id} — <span className="tabular-nums text-[#E06D06]">{formatINR(order.total)}</span>
                  </h2>
                  <p className="text-xs text-[#2F111A] mt-1">
                    {order.items.map((i) => `${i.quantity}× ${i.name}`).join(', ')}
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setLastOrderId(order.id);
                      navigate('order-confirmation');
                    }}
                    className="px-4 py-2 border border-[#7A1230] text-xs font-semibold text-[#7A1230] cursor-pointer"
                  >
                    Track
                  </button>
                  <button
                    type="button"
                    onClick={() => reorderItems(order)}
                    className="px-4 py-2 bg-[#7A1230] text-[#FFF9F0] text-xs font-semibold cursor-pointer"
                  >
                    Reorder
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'addresses' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-4">
            {currentUser.addresses.length === 0 ? (
              <p className="text-sm text-[#6E4350]">No saved delivery addresses yet.</p>
            ) : (
              currentUser.addresses.map((addr) => (
                <div key={addr.id} className="p-5 bg-[#FFF9F0] border border-[#F1C99B] flex justify-between gap-4">
                  <div className="text-sm">
                    <p className="font-semibold text-[#7A1230]">{addr.label}</p>
                    <p className="text-[#2F111A]">{addr.street}</p>
                    {addr.landmark && <p className="text-xs text-[#6E4350]">{addr.landmark}</p>}
                    <p className="text-xs text-[#6E4350] tabular-nums">
                      {addr.city} — {addr.pincode}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteSavedAddress(addr.id)}
                    className="text-[#6E4350] hover:text-[#B01E3A] self-start cursor-pointer"
                    aria-label="Delete address"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleAddAddr} className="lg:col-span-6 bg-[#FFEED8] border border-[#F1C99B] p-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#7A1230]">Add Delivery Address</h2>
            {addrError && <p className="text-xs text-[#B01E3A]">{addrError}</p>}
            <input
              type="text"
              value={addrLabel}
              onChange={(e) => setAddrLabel(e.target.value)}
              placeholder="Label (Home, Office)"
              className="w-full px-3.5 py-2.5 bg-[#FFF9F0] border border-[#E8B785] text-sm"
            />
            <input
              type="text"
              value={addrStreet}
              onChange={(e) => setAddrStreet(e.target.value)}
              placeholder="Street / Society / House No."
              className="w-full px-3.5 py-2.5 bg-[#FFF9F0] border border-[#E8B785] text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={addrLandmark}
                onChange={(e) => setAddrLandmark(e.target.value)}
                placeholder="Landmark"
                className="w-full px-3.5 py-2.5 bg-[#FFF9F0] border border-[#E8B785] text-sm"
              />
              <input
                type="text"
                maxLength={6}
                value={addrPin}
                onChange={(e) => setAddrPin(e.target.value.replace(/\D/g, ''))}
                placeholder="Pincode"
                className="w-full px-3.5 py-2.5 bg-[#FFF9F0] border border-[#E8B785] text-sm tabular-nums"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#7A1230] text-[#FFF9F0] text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Save Address</span>
            </button>
          </form>
        </div>
      )}

      {tab === 'profile' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateDemoProfile({ name, phone, email });
          }}
          className="max-w-lg bg-[#FFF9F0] border border-[#F1C99B] p-6 space-y-4"
        >
          <div>
            <label className="block text-xs font-medium text-[#2F111A] mb-1.5">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 border border-[#E8B785] text-sm bg-[#FFF9F0]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#2F111A] mb-1.5">Mobile Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3.5 py-2.5 border border-[#E8B785] text-sm tabular-nums bg-[#FFF9F0]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#2F111A] mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 border border-[#E8B785] text-sm bg-[#FFF9F0]"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-2.5 bg-[#7A1230] text-[#FFF9F0] text-sm font-semibold cursor-pointer"
          >
            Save Profile
          </button>
        </form>
      )}
    </div>
  );
}
