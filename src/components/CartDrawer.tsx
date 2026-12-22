import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/storage';
import { SafeImage } from './Icons';

export function CartDrawer() {
  const {
    state,
    cartDrawerOpen,
    setCartDrawerOpen,
    cartTotals,
    updateCartQty,
    removeFromCart,
    navigate,
  } = useStore();

  if (!cartDrawerOpen) return null;

  const goTo = (view: 'cart' | 'checkout' | 'menu') => {
    setCartDrawerOpen(false);
    navigate(view);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <button
        type="button"
        className="flex-1 bg-[#2F111A]/50 backdrop-blur-[1px] cursor-pointer"
        onClick={() => setCartDrawerOpen(false)}
        aria-label="Close cart backdrop"
      />
      <aside className="w-full max-w-md bg-[#FFF9F0] border-l border-[#F1C99B] h-full flex flex-col shadow-2xl">
        <div className="px-6 py-4 border-b border-[#F1C99B] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#7A1230]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-[#7A1230]">
              Your Order
            </h2>
            <span className="text-xs text-[#6E4350] tabular-nums">({cartTotals.itemCount})</span>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            className="w-9 h-9 inline-flex items-center justify-center text-[#6E4350] hover:text-[#7A1230] hover:bg-[#FFEED8] transition-colors cursor-pointer"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {state.cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
            <ShoppingBag className="w-10 h-10 text-[#E0A31D] stroke-[1.5] mb-3" aria-hidden="true" />
            <h3 className="font-display text-2xl text-[#7A1230] mb-2">Your bag is empty</h3>
            <p className="text-sm text-[#6E4350] mb-6 max-w-xs">
              Explore our Kathiyawadi, Gujarati, and Punjabi special thalis prepared fresh every day.
            </p>
            <button
              type="button"
              onClick={() => goTo('menu')}
              className="px-6 py-2.5 bg-[#7A1230] text-[#FFF9F0] text-sm font-medium hover:bg-[#540A22] transition-colors cursor-pointer"
            >
              Browse Food Menu
            </button>
          </div>
        ) : (
          <>
            {cartTotals.freeDeliveryRemaining > 0 && (
              <div className="px-6 py-2.5 bg-[#FFEED8] border-b border-[#F1C99B] text-xs text-[#7A1230]">
                Add <strong className="tabular-nums">{formatINR(cartTotals.freeDeliveryRemaining)}</strong> more for free home delivery in Wadhwan & Surendranagar.
              </div>
            )}
            <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#F1C99B]/80">
              {state.cart.map((item) => (
                <div key={item.itemId} className="py-4 flex gap-4">
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    className="w-18 h-18 object-cover shrink-0 border border-[#F1C99B]"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-[#2F111A] leading-snug truncate">
                        {item.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.itemId)}
                        className="text-[#6E4350] hover:text-[#7A1230] p-1 cursor-pointer shrink-0"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#6E4350] mb-2">{item.category}</p>
                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#F1C99B] bg-[#FFF9F0]">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.itemId, item.quantity - 1)}
                          className="w-8 h-8 inline-flex items-center justify-center text-[#7A1230] hover:bg-[#FFEED8] cursor-pointer"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.itemId, item.quantity + 1)}
                          className="w-8 h-8 inline-flex items-center justify-center text-[#7A1230] hover:bg-[#FFEED8] cursor-pointer"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-[#2F111A] tabular-nums">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="px-6 py-5 border-t border-[#F1C99B] bg-[#FFEED8]/60 space-y-3">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-[#6E4350]">
                  <span>Subtotal</span>
                  <span className="tabular-nums text-[#2F111A]">{formatINR(cartTotals.subtotal)}</span>
                </div>
                {cartTotals.discountAmount > 0 && (
                  <div className="flex justify-between text-[#1E7A46]">
                    <span>Offer ({cartTotals.appliedOffer?.code})</span>
                    <span className="tabular-nums">−{formatINR(cartTotals.discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#6E4350]">
                  <span>Delivery</span>
                  <span className="tabular-nums text-[#2F111A]">
                    {cartTotals.deliveryCharge === 0 ? 'Free' : formatINR(cartTotals.deliveryCharge)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#F1C99B] text-base font-semibold text-[#7A1230]">
                  <span>Total</span>
                  <span className="tabular-nums">{formatINR(cartTotals.total)}</span>
                </div>
              </div>

              {!cartTotals.meetsMinOrder && (
                <p className="text-xs text-[#BA5600]">
                  Minimum delivery order is {formatINR(state.config.minOrderAmount)}.
                </p>
              )}

              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => goTo('cart')}
                  className="py-2.5 border border-[#7A1230] text-[#7A1230] text-sm font-medium hover:bg-[#7A1230]/5 transition-colors cursor-pointer"
                >
                  View Cart
                </button>
                <button
                  type="button"
                  onClick={() => goTo('checkout')}
                  className="py-2.5 bg-[#E06D06] text-[#FFF9F0] text-sm font-semibold hover:bg-[#BA5600] transition-colors cursor-pointer"
                >
                  Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
