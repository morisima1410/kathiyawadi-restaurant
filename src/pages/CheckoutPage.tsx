import React, { useState } from 'react';
import { AlertTriangle, Banknote, CreditCard, Store, Truck, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR, isValidIndianPhone, isValidPincode } from '../utils/storage';

export function CheckoutPage() {
  const { state, currentUser, cartTotals, placeDemoOrder, navigate } = useStore();
  const { config } = state;

  const [fulfillment, setFulfillment] = useState<'delivery' | 'pickup'>('delivery');
  const [customerName, setCustomerName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [street, setStreet] = useState(currentUser?.addresses[0]?.street || '');
  const [landmark, setLandmark] = useState(currentUser?.addresses[0]?.landmark || '');
  const [city, setCity] = useState(
    currentUser?.addresses[0]?.city || currentUser?.city || 'Wadhwan, Surendranagar'
  );
  const [pincode, setPincode] = useState(currentUser?.addresses[0]?.pincode || '363001');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [showOnlineDemoModal, setShowOnlineDemoModal] = useState(false);

  const effectiveDelivery =
    fulfillment === 'pickup' || cartTotals.subtotal >= config.freeDeliveryAbove
      ? 0
      : config.deliveryCharge;
  const effectiveTotal =
    Math.max(0, cartTotals.subtotal - cartTotals.discountAmount) + effectiveDelivery;

  const pincodeValid = isValidPincode(pincode);
  const pincodeServiceable = pincodeValid && config.servicePincodes.includes(pincode.trim());

  if (state.cart.length === 0) {
    return (
      <div className="max-w-[760px] mx-auto px-5 sm:px-8 py-24 text-center">
        <h1 className="font-display text-4xl font-semibold text-[#7A1230] mb-3">
          No items to checkout
        </h1>
        <p className="text-sm text-[#6E4350] mb-8">
          Please add dishes from our menu before proceeding to delivery checkout.
        </p>
        <button
          type="button"
          onClick={() => navigate('menu')}
          className="px-7 py-3 bg-[#7A1230] text-[#FFF9F0] text-sm font-semibold hover:bg-[#540A22] cursor-pointer"
        >
          Browse Menu
        </button>
      </div>
    );
  }

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (fulfillment === 'delivery' && !cartTotals.meetsMinOrder) {
      setError(`Minimum order amount for home delivery is ${formatINR(config.minOrderAmount)}.`);
      return;
    }
    if (customerName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!isValidIndianPhone(phone)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (fulfillment === 'delivery') {
      if (street.trim().length < 6) {
        setError('Please enter your complete delivery street address.');
        return;
      }
      if (!pincodeValid) {
        setError('Please enter a valid 6-digit pincode.');
        return;
      }
      if (!pincodeServiceable) {
        setError(
          `Sorry, ${pincode} is outside our current demo delivery zone (${config.servicePincodes.join(', ')}). Switch to Pickup or enter a serviceable pincode.`
        );
        return;
      }
    }

    placeDemoOrder({
      customerName,
      phone,
      fulfillment,
      address:
        fulfillment === 'delivery'
          ? {
              street: street.trim(),
              landmark: landmark.trim() || undefined,
              city: city.trim() || 'Wadhwan, Surendranagar',
              pincode: pincode.trim(),
            }
          : undefined,
      notes,
    });

    navigate('order-confirmation');
  };

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
      <div className="mb-10 pb-5 border-b border-[#F1C99B]">
        <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#E06D06] mb-1">
          Demo Food Ordering
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#7A1230]">
          Checkout &amp; Delivery
        </h1>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-8">
          {/* Fulfillment Toggle */}
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setFulfillment('delivery')}
              className={`p-4 border text-left transition-colors cursor-pointer ${
                fulfillment === 'delivery'
                  ? 'border-[#7A1230] bg-[#FFEED8]'
                  : 'border-[#F1C99B] bg-[#FFF9F0] hover:border-[#E0A31D]'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold text-sm text-[#7A1230] mb-1">
                <Truck className="w-4 h-4 text-[#E06D06]" aria-hidden="true" />
                <span>Home Delivery</span>
              </div>
              <p className="text-xs text-[#6E4350]">
                Est. 30–40 min · Min {formatINR(config.minOrderAmount)}
              </p>
            </button>

            <button
              type="button"
              onClick={() => setFulfillment('pickup')}
              className={`p-4 border text-left transition-colors cursor-pointer ${
                fulfillment === 'pickup'
                  ? 'border-[#7A1230] bg-[#FFEED8]'
                  : 'border-[#F1C99B] bg-[#FFF9F0] hover:border-[#E0A31D]'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold text-sm text-[#7A1230] mb-1">
                <Store className="w-4 h-4 text-[#E06D06]" aria-hidden="true" />
                <span>Self Pickup</span>
              </div>
              <p className="text-xs text-[#6E4350]">
                Est. 20 min · No delivery charge
              </p>
            </button>
          </div>

          {error && (
            <div className="p-4 border border-[#B01E3A]/40 bg-[#FFF9F0] text-sm text-[#B01E3A]">
              {error}
            </div>
          )}

          {/* Customer Details */}
          <div className="bg-[#FFF9F0] border border-[#F1C99B] p-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#7A1230]">Customer Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#2F111A] mb-1.5">Full Name *</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 bg-[#FFF9F0] border border-[#E8B785] text-sm focus:outline-none focus:border-[#E06D06]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#2F111A] mb-1.5">Mobile Number *</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit Indian mobile"
                  className="w-full px-3.5 py-2.5 bg-[#FFF9F0] border border-[#E8B785] text-sm tabular-nums focus:outline-none focus:border-[#E06D06]"
                />
              </div>
            </div>
          </div>

          {/* Delivery Address */}
          {fulfillment === 'delivery' ? (
            <div className="bg-[#FFF9F0] border border-[#F1C99B] p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-2xl font-semibold text-[#7A1230]">Delivery Address</h2>
                <span className="text-xs text-[#6E4350]">
                  Service pincodes: {config.servicePincodes.join(', ')}
                </span>
              </div>

              {currentUser && currentUser.addresses.length > 0 && (
                <div className="pb-2">
                  <p className="text-xs text-[#6E4350] mb-2">Use saved address:</p>
                  <div className="flex flex-wrap gap-2">
                    {currentUser.addresses.map((addr) => (
                      <button
                        key={addr.id}
                        type="button"
                        onClick={() => {
                          setCustomerName(addr.fullName);
                          setPhone(addr.phone);
                          setStreet(addr.street);
                          setLandmark(addr.landmark || '');
                          setCity(addr.city);
                          setPincode(addr.pincode);
                        }}
                        className="px-3 py-1.5 border border-[#E8B785] text-xs font-medium text-[#7A1230] hover:border-[#E06D06] cursor-pointer"
                      >
                        {addr.label} ({addr.pincode})
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-[#2F111A] mb-1.5">
                  House / Flat / Street Address *
                </label>
                <input
                  type="text"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="House no., society, road"
                  className="w-full px-3.5 py-2.5 bg-[#FFF9F0] border border-[#E8B785] text-sm focus:outline-none focus:border-[#E06D06]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#2F111A] mb-1.5">Landmark</label>
                  <input
                    type="text"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    placeholder="Nearby landmark"
                    className="w-full px-3.5 py-2.5 bg-[#FFF9F0] border border-[#E8B785] text-sm focus:outline-none focus:border-[#E06D06]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#2F111A] mb-1.5">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#FFF9F0] border border-[#E8B785] text-sm focus:outline-none focus:border-[#E06D06]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#2F111A] mb-1.5">Pincode *</label>
                  <input
                    type="text"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                    placeholder="363001"
                    className="w-full px-3.5 py-2.5 bg-[#FFF9F0] border border-[#E8B785] text-sm tabular-nums focus:outline-none focus:border-[#E06D06]"
                  />
                  {pincode.length === 6 && (
                    <p className={`text-[11px] mt-1 ${pincodeServiceable ? 'text-[#1E7A46]' : 'text-[#B01E3A]'}`}>
                      {pincodeServiceable ? 'Delivery available here' : 'Outside service area'}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-[#FFEED8] border border-[#F1C99B] p-5 text-sm">
              <p className="font-semibold text-[#7A1230] mb-1">Pickup Location</p>
              <p className="text-[#2F111A]">{config.address}</p>
              <p className="text-xs text-[#6E4350] mt-1">{config.landmark}</p>
            </div>
          )}

          {/* Notes */}
          <div className="bg-[#FFF9F0] border border-[#F1C99B] p-6">
            <label className="block text-xs font-medium text-[#2F111A] mb-1.5">
              Order Notes (optional)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Make Jain without onion/garlic, less spicy, extra chaas..."
              className="w-full px-3.5 py-2.5 bg-[#FFF9F0] border border-[#E8B785] text-sm focus:outline-none focus:border-[#E06D06]"
            />
          </div>

          {/* Payment Options */}
          <div className="bg-[#FFF9F0] border border-[#F1C99B] p-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#7A1230]">Payment Options</h2>
            <p className="text-xs text-[#6E4350] leading-relaxed">
              This is a frontend demonstration site. Choose Cash on Delivery to place a local demo order. Real online UPI/card payments require a secure payment gateway and backend server integration.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <button
                type="submit"
                className="flex items-center justify-center gap-2 py-3.5 px-5 bg-[#7A1230] text-[#FFF9F0] text-sm font-semibold hover:bg-[#540A22] transition-colors cursor-pointer"
              >
                <Banknote className="w-4 h-4" aria-hidden="true" />
                <span>Place Demo Order (COD)</span>
              </button>

              <button
                type="button"
                onClick={() => setShowOnlineDemoModal(true)}
                className="flex items-center justify-center gap-2 py-3.5 px-5 border border-[#E06D06] text-[#E06D06] text-sm font-semibold hover:bg-[#E06D06]/10 transition-colors cursor-pointer"
              >
                <CreditCard className="w-4 h-4" aria-hidden="true" />
                <span>Online Payment (Demo Info)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Sticky Summary */}
        <aside className="lg:col-span-5 bg-[#FFEED8] border border-[#F1C99B] p-6 lg:sticky lg:top-24">
          <h2 className="font-display text-2xl font-semibold text-[#7A1230] mb-4 pb-3 border-b border-[#E8B785]">
            Order Summary ({cartTotals.itemCount})
          </h2>
          <ul className="divide-y divide-[#E8B785]/70 mb-4 max-h-72 overflow-y-auto">
            {state.cart.map((item) => (
              <li key={item.itemId} className="py-3 flex justify-between gap-3 text-sm">
                <span className="text-[#2F111A]">
                  <strong className="tabular-nums">{item.quantity}×</strong> {item.name}
                </span>
                <span className="tabular-nums font-medium shrink-0">
                  {formatINR(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="space-y-2 text-sm border-t border-[#E8B785] pt-4">
            <div className="flex justify-between">
              <span className="text-[#6E4350]">Subtotal</span>
              <span className="tabular-nums">{formatINR(cartTotals.subtotal)}</span>
            </div>
            {cartTotals.discountAmount > 0 && (
              <div className="flex justify-between text-[#1E7A46]">
                <span>Offer ({cartTotals.appliedOffer?.code})</span>
                <span className="tabular-nums">−{formatINR(cartTotals.discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-[#6E4350]">
                {fulfillment === 'pickup' ? 'Pickup Fee' : 'Delivery Charge'}
              </span>
              <span className="tabular-nums">
                {effectiveDelivery === 0 ? 'Free' : formatINR(effectiveDelivery)}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-[#E8B785] text-lg font-semibold text-[#7A1230]">
              <span>Total Payable</span>
              <span className="tabular-nums">{formatINR(effectiveTotal)}</span>
            </div>
          </div>

          <p className="text-xs text-[#6E4350] mt-4">
            Orders placed here are saved locally in your browser for demonstration and do not send food to the real restaurant.
          </p>
        </aside>
      </form>

      {/* Honest Online Payment Demo Notice Modal (NO FAKE PAYMENT SUCCESS) */}
      {showOnlineDemoModal && (
        <div
          className="fixed inset-0 z-50 bg-[#2F111A]/70 flex items-center justify-center p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Online payment demo notice"
        >
          <div className="max-w-lg w-full bg-[#FFF9F0] border border-[#F1C99B] p-7">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-2.5 text-[#BA5600]">
                <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <h3 className="font-display text-2xl font-semibold text-[#7A1230]">
                  Online Payment Gateway Preview
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowOnlineDemoModal(false)}
                className="text-[#6E4350] hover:text-[#7A1230] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[#2F111A] leading-relaxed mb-3">
              No payment has been charged and no transaction has been marked successful.
            </p>
            <p className="text-sm text-[#6E4350] leading-relaxed mb-6">
              Real UPI, debit/credit card, or net-banking checkout requires connecting a PCI-compliant payment gateway (such as Razorpay, Cashfree, or PayU) with server-side signature verification. In this frontend demo, please close this notice and use <strong>Cash on Delivery (Demo)</strong> to test the order confirmation and tracking workflow.
            </p>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowOnlineDemoModal(false)}
                className="px-5 py-2.5 bg-[#7A1230] text-[#FFF9F0] text-sm font-semibold hover:bg-[#540A22] cursor-pointer"
              >
                Return to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
