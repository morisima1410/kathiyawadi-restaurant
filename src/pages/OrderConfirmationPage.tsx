import React, { useState } from 'react';
import { Check, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ORDER_STATUSES } from '../data/seed';
import { formatINR, formatOrderDate } from '../utils/storage';

const ACTIVE_STEPS = ORDER_STATUSES.filter((s) => s !== 'Cancelled');

export function OrderConfirmationPage() {
  const { state, lastOrderId, setLastOrderId, navigate } = useStore();
  const [searchId, setSearchId] = useState('');

  const order =
    state.orders.find((o) => o.id === lastOrderId) ||
    state.orders[0] ||
    null;

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = searchId.trim().toUpperCase();
    const found = state.orders.find((o) => o.id.toUpperCase() === cleaned);
    if (found) setLastOrderId(found.id);
  };

  if (!order) {
    return (
      <div className="max-w-[760px] mx-auto px-5 py-24 text-center">
        <h1 className="font-display text-4xl text-[#7A1230] mb-3">No orders found</h1>
        <p className="text-sm text-[#6E4350] mb-6">Place a demo order to view confirmation and status tracking.</p>
        <button
          type="button"
          onClick={() => navigate('menu')}
          className="px-6 py-3 bg-[#7A1230] text-[#FFF9F0] text-sm font-semibold cursor-pointer"
        >
          Browse Menu
        </button>
      </div>
    );
  }

  const isCancelled = order.status === 'Cancelled';
  const currentIndex = order.status === 'Cancelled' ? -1 : ACTIVE_STEPS.indexOf(order.status);

  return (
    <div className="max-w-[980px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-5 border-b border-[#F1C99B]">
        <div>
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#E06D06] mb-1">
            Order Confirmation &amp; Tracking (Demo)
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#7A1230]">
            Order #{order.id}
          </h1>
          <p className="text-xs text-[#6E4350] mt-1 tabular-nums">
            Placed {formatOrderDate(order.createdAt)} · Current Status:{' '}
            <strong className={isCancelled ? 'text-[#B01E3A]' : 'text-[#1E7A46]'}>
              {order.status}
            </strong>
          </p>
        </div>

        <form onSubmit={handleLookup} className="flex gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#6E4350] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="text"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="Order ID (e.g. PKW-2041)"
              className="pl-8 pr-3 py-2 bg-[#FFF9F0] border border-[#E8B785] text-xs uppercase focus:outline-none focus:border-[#E06D06]"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-[#7A1230] text-[#FFF9F0] text-xs font-semibold cursor-pointer"
          >
            Track
          </button>
        </form>
      </div>

      {/* Honest Disclaimer */}
      <div className="mb-8 p-4 bg-[#FFEED8] border border-[#F1C99B] text-xs text-[#2F111A] leading-relaxed">
        <strong>Demo Tracking Notice:</strong> Order status updates shown below use browser LocalStorage for demonstration. Real live delivery tracking requires a backend server or delivery partner GPS integration. You can advance or cancel this order’s status from the{' '}
        <button
          type="button"
          onClick={() => navigate('admin')}
          className="underline font-semibold text-[#7A1230] cursor-pointer"
        >
          Admin Dashboard (Demo)
        </button>
        .
      </div>

      {/* 7-Stage Status Progress */}
      <div className="bg-[#FFF9F0] border border-[#F1C99B] p-6 sm:p-8 mb-8">
        <h2 className="font-display text-2xl font-semibold text-[#7A1230] mb-5">
          Delivery Progress
        </h2>

        {isCancelled ? (
          <div className="p-4 border border-[#B01E3A]/40 bg-[#FFF9F0] text-sm text-[#B01E3A]">
            This demo order has been marked as <strong>Cancelled</strong>.
          </div>
        ) : (
          <ol className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {ACTIVE_STEPS.map((step, idx) => {
              const done = idx <= currentIndex;
              return (
                <li
                  key={step}
                  className={`p-3 border text-center transition-colors ${
                    done
                      ? 'border-[#7A1230] bg-[#FFEED8]'
                      : 'border-[#F1C99B] bg-[#FFF9F0] opacity-65'
                  }`}
                >
                  <div
                    className={`w-7 h-7 mx-auto mb-2 flex items-center justify-center border text-xs font-semibold ${
                      done
                        ? 'bg-[#7A1230] text-[#FFF9F0] border-[#7A1230]'
                        : 'border-[#E8B785] text-[#6E4350]'
                    }`}
                  >
                    {done ? <Check className="w-4 h-4" /> : idx + 1}
                  </div>
                  <span className="text-xs font-medium text-[#2F111A] leading-snug block">
                    {step}
                  </span>
                </li>
              );
            })}
          </ol>
        )}
      </div>

      {/* Receipt Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-[#FFF9F0] border border-[#F1C99B] p-6 space-y-3 text-sm">
          <h2 className="font-display text-2xl font-semibold text-[#7A1230] mb-2">
            Customer &amp; Delivery
          </h2>
          <p><span className="text-[#6E4350]">Name:</span> <strong>{order.customerName}</strong></p>
          <p className="tabular-nums"><span className="text-[#6E4350]">Phone:</span> {order.phone}</p>
          <p>
            <span className="text-[#6E4350]">Type:</span>{' '}
            {order.fulfillment === 'delivery' ? 'Home Delivery' : 'Self Pickup'}
          </p>
          {order.address && (
            <p className="leading-relaxed">
              <span className="text-[#6E4350]">Address:</span> {order.address.street}
              {order.address.landmark ? `, ${order.address.landmark}` : ''}, {order.address.city} — {order.address.pincode}
            </p>
          )}
          <p><span className="text-[#6E4350]">Payment:</span> {order.paymentMethod} (Demo)</p>
          {order.notes && <p><span className="text-[#6E4350]">Notes:</span> {order.notes}</p>}
        </div>

        <div className="bg-[#FFEED8] border border-[#F1C99B] p-6">
          <h2 className="font-display text-2xl font-semibold text-[#7A1230] mb-3">
            Items Ordered
          </h2>
          <ul className="divide-y divide-[#E8B785]/70 text-sm mb-4">
            {order.items.map((item) => (
              <li key={item.itemId} className="py-2 flex justify-between gap-2">
                <span>
                  <strong className="tabular-nums">{item.quantity}×</strong> {item.name}
                </span>
                <span className="tabular-nums">{formatINR(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="space-y-1.5 text-sm border-t border-[#E8B785] pt-3">
            <div className="flex justify-between">
              <span className="text-[#6E4350]">Subtotal</span>
              <span className="tabular-nums">{formatINR(order.subtotal)}</span>
            </div>
            {order.discountAmount > 0 && (
              <div className="flex justify-between text-[#1E7A46]">
                <span>Discount ({order.discountCode})</span>
                <span className="tabular-nums">−{formatINR(order.discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-[#6E4350]">Delivery</span>
              <span className="tabular-nums">
                {order.deliveryCharge === 0 ? 'Free' : formatINR(order.deliveryCharge)}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#E8B785] font-semibold text-base text-[#7A1230]">
              <span>Total</span>
              <span className="tabular-nums">{formatINR(order.total)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Demo Orders Quick Switch */}
      {state.orders.length > 1 && (
        <div className="mt-10 pt-8 border-t border-[#F1C99B]">
          <p className="text-xs font-medium text-[#6E4350] mb-3">Recent demo orders in this browser:</p>
          <div className="flex flex-wrap gap-2">
            {state.orders.slice(0, 8).map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => setLastOrderId(o.id)}
                className={`px-3.5 py-1.5 border text-xs tabular-nums cursor-pointer ${
                  o.id === order.id
                    ? 'bg-[#7A1230] text-[#FFF9F0] border-[#7A1230]'
                    : 'bg-[#FFF9F0] text-[#7A1230] border-[#F1C99B] hover:border-[#E0A31D]'
                }`}
              >
                {o.id} · {o.status}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
