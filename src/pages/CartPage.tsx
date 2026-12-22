import { useState } from 'react';
import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/storage';
import { SafeImage } from '../components/Icons';

export function CartPage() {
  const {
    state,
    cartTotals,
    updateCartQty,
    removeFromCart,
    clearCart,
    applyPromoCode,
    removePromoCode,
    navigate,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoMsg, setPromoMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const handleApplyPromo = (codeToApply?: string) => {
    const code = codeToApply ?? promoInput;
    if (!code.trim()) return;
    const res = applyPromoCode(code);
    setPromoMsg({ ok: res.ok, text: res.message });
    if (res.ok) setPromoInput('');
  };

  if (state.cart.length === 0) {
    return (
      <div className="max-w-[760px] mx-auto px-5 sm:px-8 py-24 text-center">
        <ShoppingBag className="w-12 h-12 text-[#E0A31D] stroke-[1.4] mx-auto mb-4" aria-hidden="true" />
        <h1 className="font-display text-4xl font-semibold text-[#7A1230] mb-3">Your cart is empty</h1>
        <p className="text-sm text-[#6E4350] mb-8 max-w-md mx-auto">
          Add Punjabi, Gujarati, or Kathiyawadi special thalis and daily dishes to start your demo order.
        </p>
        <button
          type="button"
          onClick={() => navigate('menu')}
          className="px-7 py-3 bg-[#7A1230] text-[#FFF9F0] text-sm font-semibold hover:bg-[#540A22] transition-colors cursor-pointer"
        >
          Explore Food Menu
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10 pb-5 border-b border-[#F1C99B]">
        <div>
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#E06D06] mb-1">
            Order Summary
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#7A1230]">
            Your Cart
          </h1>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-xs font-medium text-[#6E4350] hover:text-[#7A1230] underline cursor-pointer"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 divide-y divide-[#F1C99B] border-y border-[#F1C99B]">
          {state.cart.map((item) => (
            <div key={item.itemId} className="py-5 flex flex-col sm:flex-row sm:items-center gap-5">
              <SafeImage
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover border border-[#F1C99B] shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-[#6E4350] mb-0.5">{item.category}</p>
                <h2 className="font-display text-2xl font-semibold text-[#7A1230]">{item.name}</h2>
                <p className="text-sm text-[#6E4350] tabular-nums">{formatINR(item.price)} each</p>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-5">
                <div className="inline-flex items-center border border-[#E8B785] bg-[#FFF9F0]">
                  <button
                    type="button"
                    onClick={() => updateCartQty(item.itemId, item.quantity - 1)}
                    className="w-9 h-9 inline-flex items-center justify-center text-[#7A1230] hover:bg-[#FFEED8] cursor-pointer"
                    aria-label={`Decrease quantity of ${item.name}`}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-9 text-center text-sm font-semibold tabular-nums">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateCartQty(item.itemId, item.quantity + 1)}
                    className="w-9 h-9 inline-flex items-center justify-center text-[#7A1230] hover:bg-[#FFEED8] cursor-pointer"
                    aria-label={`Increase quantity of ${item.name}`}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <span className="w-20 text-right font-semibold text-[#2F111A] tabular-nums">
                  {formatINR(item.price * item.quantity)}
                </span>

                <button
                  type="button"
                  onClick={() => removeFromCart(item.itemId)}
                  className="p-2 text-[#6E4350] hover:text-[#B01E3A] cursor-pointer"
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="lg:col-span-4 bg-[#FFEED8] border border-[#F1C99B] p-6 space-y-6">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#7A1230] mb-3">
              Bill Details
            </h2>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-[#6E4350]">Subtotal ({cartTotals.itemCount} items)</span>
                <span className="tabular-nums font-medium">{formatINR(cartTotals.subtotal)}</span>
              </div>
              {cartTotals.discountAmount > 0 && (
                <div className="flex justify-between text-[#1E7A46]">
                  <span className="inline-flex items-center gap-1.5">
                    Offer {cartTotals.appliedOffer?.code}
                    <button
                      type="button"
                      onClick={removePromoCode}
                      className="hover:text-[#7A1230] cursor-pointer"
                      aria-label="Remove promo code"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                  <span className="tabular-nums">−{formatINR(cartTotals.discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[#6E4350]">Home Delivery</span>
                <span className="tabular-nums font-medium">
                  {cartTotals.deliveryCharge === 0 ? 'Free' : formatINR(cartTotals.deliveryCharge)}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#E8B785] text-lg font-semibold text-[#7A1230]">
                <span>Final Total</span>
                <span className="tabular-nums">{formatINR(cartTotals.total)}</span>
              </div>
            </div>

            {cartTotals.freeDeliveryRemaining > 0 && (
              <p className="text-xs text-[#6E4350] mt-3">
                Add <strong className="tabular-nums text-[#7A1230]">{formatINR(cartTotals.freeDeliveryRemaining)}</strong> more for free delivery (orders above {formatINR(state.config.freeDeliveryAbove)}).
              </p>
            )}
            {!cartTotals.meetsMinOrder && (
              <p className="text-xs text-[#BA5600] mt-2">
                Minimum order for delivery is {formatINR(state.config.minOrderAmount)}.
              </p>
            )}
          </div>

          {/* Promo Input */}
          <div className="pt-4 border-t border-[#E8B785] space-y-3">
            <label className="block text-xs font-medium text-[#2F111A]">Apply Offer Code</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="e.g. PAKWAAN10"
                className="flex-1 min-w-0 px-3 py-2 bg-[#FFF9F0] border border-[#E8B785] text-sm uppercase focus:outline-none focus:border-[#E06D06]"
              />
              <button
                type="button"
                onClick={() => handleApplyPromo()}
                className="px-4 py-2 bg-[#7A1230] text-[#FFF9F0] text-xs font-semibold hover:bg-[#540A22] cursor-pointer shrink-0"
              >
                Apply
              </button>
            </div>
            {promoMsg && (
              <p className={`text-xs ${promoMsg.ok ? 'text-[#1E7A46]' : 'text-[#B01E3A]'}`}>
                {promoMsg.text}
              </p>
            )}
            {state.offers.filter((o) => o.active).length > 0 && (
              <div className="space-y-1.5 pt-1">
                {state.offers
                  .filter((o) => o.active)
                  .map((offer) => (
                    <button
                      key={offer.code}
                      type="button"
                      onClick={() => handleApplyPromo(offer.code)}
                      className="w-full text-left flex items-start gap-2 text-xs text-[#7A1230] hover:text-[#E06D06] py-1 cursor-pointer"
                    >
                      <Tag className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#E06D06]" aria-hidden="true" />
                      <span>
                        <strong>{offer.code}</strong> — {offer.label}
                      </span>
                    </button>
                  ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigate('checkout')}
            className="w-full py-3.5 bg-[#E06D06] text-[#FFF9F0] text-sm font-semibold hover:bg-[#BA5600] transition-colors cursor-pointer"
          >
            Proceed to Checkout
          </button>
        </aside>
      </div>
    </div>
  );
}
