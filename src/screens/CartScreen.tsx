import React, { useMemo, useState } from 'react';
import { useCafe } from '../context/CafeContext';
import { SafeImage } from '../components/SafeImage';

export function CartScreen() {
  const {
    cart,
    updateCartQty,
    removeCartItem,
    fulfillmentMode,
    setFulfillmentMode,
    user,
    updateUser,
    cutleryEnabled,
    setCutleryEnabled,
    baristaNotes,
    setBaristaNotes,
    promoCode,
    promoActive,
    applyPromo,
    removePromo,
    navigate,
    showToast,
  } = useCafe();

  const [promoInput, setPromoInput] = useState(promoCode || 'MAJU20');
  const [editingAddress, setEditingAddress] = useState(false);
  const [addressDraft, setAddressDraft] = useState(user.addressLine);

  const FREE_DELIVERY_THRESHOLD = 25;

  const totals = useMemo(() => {
    const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const discountRate = promoActive ? (promoCode === 'BREW15' ? 0.15 : 0.1618) : 0;
    const discount = Number((subtotal * discountRate).toFixed(2));
    const deliveryFee =
      fulfillmentMode === 'delivery' && subtotal > 0 && subtotal < FREE_DELIVERY_THRESHOLD
        ? 2.5
        : 0;
    const packaging = subtotal > 0 ? 1.2 : 0;
    const total = Math.max(0, subtotal - discount + deliveryFee + packaging);
    const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
    const progressPct = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));
    return {
      itemCount,
      subtotal,
      discount,
      deliveryFee,
      packaging,
      total,
      remainingForFree,
      progressPct,
    };
  }, [cart, promoActive, promoCode, fulfillmentMode]);

  const handlePromoSubmit = () => {
    if (promoActive && promoInput.trim().toUpperCase() === promoCode) {
      showToast(`${promoCode} is already applied`);
      return;
    }
    applyPromo(promoInput);
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addressDraft.trim()) return;
    updateUser({
      addressLine: addressDraft.trim(),
      addressLabel: addressDraft.trim().split(',')[0],
    });
    setEditingAddress(false);
    showToast('Delivery destination updated');
  };

  return (
    <div className="px-gutter-mobile py-space-sm space-y-space-md max-w-xl mx-auto w-full pb-28">
      {/* Title & Free Delivery Progress Delight */}
      <div className="space-y-space-xs">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-[20px] leading-[28px] font-semibold text-primary">
            My Cafe Basket
          </h2>
          <span className="text-[12px] font-semibold px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant tabular-nums">
            {totals.itemCount} item{totals.itemCount !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Free Delivery Incentive Bar */}
        <div className="p-space-sm rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-on-surface">
            <div className="flex items-center gap-1.5 text-[12px] font-semibold text-secondary">
              <span className="material-symbols-outlined text-[18px]">local_cafe</span>
              {totals.remainingForFree > 0 ? (
                <span>Add ${totals.remainingForFree.toFixed(2)} more for Free Delivery!</span>
              ) : (
                <span>Free Delivery unlocked on this order!</span>
              )}
            </div>
            <span className="text-[11px] text-on-surface-variant font-medium tabular-nums">
              {totals.progressPct}% reached
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-surface-container overflow-hidden">
            <div
              className="h-full bg-secondary-container rounded-full transition-all duration-500"
              style={{ width: `${totals.progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Fulfillment Mode Segment Switcher */}
      <div className="p-1 rounded-full bg-surface-container flex items-center shadow-inner">
        <button
          type="button"
          onClick={() => setFulfillmentMode('delivery')}
          className={`flex-1 py-2 px-3 rounded-full text-[12px] font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            fulfillmentMode === 'delivery'
              ? 'bg-primary-container text-on-primary shadow-sm'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">moped</span>
          <span className="truncate">Delivery (15-20 min)</span>
        </button>
        <button
          type="button"
          onClick={() => setFulfillmentMode('pickup')}
          className={`flex-1 py-2 px-3 rounded-full text-[12px] font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            fulfillmentMode === 'pickup'
              ? 'bg-primary-container text-on-primary shadow-sm'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">storefront</span>
          <span className="truncate">Takeaway Pickup</span>
        </button>
      </div>

      {/* Delivery Address Quick Confirmation Bar */}
      <div className="px-space-sm py-2.5 rounded-xl bg-surface-container-low text-on-surface">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-full bg-surface-container flex items-center justify-center text-secondary shrink-0">
              <span className="material-symbols-outlined text-[18px]">
                {fulfillmentMode === 'delivery' ? 'home_pin' : 'storefront'}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                {fulfillmentMode === 'delivery' ? 'Delivering to' : 'Pickup Roastery'}
              </p>
              <p className="font-display text-[15px] font-semibold truncate">
                {fulfillmentMode === 'delivery'
                  ? user.addressLine
                  : 'Franklin Ave Flagship · Shelf #3'}
              </p>
            </div>
          </div>
          {fulfillmentMode === 'delivery' && (
            <button
              type="button"
              onClick={() => {
                setAddressDraft(user.addressLine);
                setEditingAddress((v) => !v);
              }}
              className="text-[12px] font-semibold text-secondary hover:text-on-secondary-container transition-colors shrink-0 ml-2 cursor-pointer"
            >
              {editingAddress ? 'Done' : 'Edit'}
            </button>
          )}
        </div>

        {editingAddress && fulfillmentMode === 'delivery' && (
          <form onSubmit={handleSaveAddress} className="mt-2.5 flex items-center gap-2">
            <input
              value={addressDraft}
              onChange={(e) => setAddressDraft(e.target.value)}
              className="flex-1 px-3 py-2 rounded-lg bg-surface-container-lowest text-[13px] text-on-surface focus:outline-none"
              placeholder="Enter delivery street & apartment"
            />
            <button
              type="submit"
              className="px-3 py-2 rounded-lg bg-primary text-on-primary text-[12px] font-semibold cursor-pointer"
            >
              Save
            </button>
          </form>
        )}
      </div>

      {/* Basket Items List */}
      {cart.length === 0 ? (
        <div className="p-8 rounded-2xl bg-surface-container-lowest shadow-sm text-center space-y-3">
          <div className="w-14 h-14 rounded-full bg-surface-container mx-auto flex items-center justify-center text-secondary">
            <span className="material-symbols-outlined text-[28px]">shopping_bag</span>
          </div>
          <h3 className="font-display text-[18px] font-semibold text-primary">
            Your cafe basket is empty
          </h3>
          <p className="text-[13px] text-on-surface-variant">
            Add freshly roasted espresso, matcha, or artisan pastries from the menu.
          </p>
          <button
            type="button"
            onClick={() => navigate('home-menu')}
            className="px-5 py-2.5 rounded-full bg-primary text-on-primary text-[13px] font-semibold cursor-pointer"
          >
            Browse Menu
          </button>
        </div>
      ) : (
        <div className="space-y-space-sm">
          {cart.map((item) => (
            <div
              key={item.id}
              className="p-space-sm rounded-xl bg-surface-container-lowest shadow-sm flex items-start gap-space-sm transition-all hover:shadow-md"
            >
              <SafeImage
                src={item.image}
                alt={item.imageAlt}
                className="w-20 h-20 rounded-xl object-cover shrink-0 bg-surface-container"
                fallbackLabel={item.name}
              />
              <div className="flex-1 min-w-0 flex flex-col justify-between self-stretch">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="font-display text-[16px] font-semibold text-primary leading-snug">
                    {item.name}
                  </h3>
                  <button
                    type="button"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => removeCartItem(item.id)}
                    className="text-outline-variant hover:text-error transition-colors p-0.5 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">close</span>
                  </button>
                </div>
                <p className="text-[12px] text-on-surface-variant line-clamp-1 mt-0.5">
                  {item.notes}
                </p>
                <div className="flex items-center justify-between mt-2 pt-1">
                  <span className="font-display text-[16px] font-semibold text-primary tabular-nums">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                  <div className="flex items-center gap-2 bg-surface-container-low px-2 py-1 rounded-full">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => updateCartQty(item.id, -1)}
                      className="w-6 h-6 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary hover:bg-surface-container transition-colors shadow-sm cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[14px]">remove</span>
                    </button>
                    <span className="text-[12px] font-semibold text-primary w-4 text-center tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => updateCartQty(item.id, 1)}
                      className="w-6 h-6 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary hover:bg-surface-container transition-colors shadow-sm cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[14px]">add</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Eco-friendly Cutlery Toggle */}
      <div className="p-space-sm rounded-xl bg-surface-container-lowest shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-space-sm">
          <div className="w-9 h-9 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed shrink-0">
            <span className="material-symbols-outlined text-[20px]">eco</span>
          </div>
          <div>
            <p className="font-display text-[15px] font-semibold text-primary leading-tight">
              Eco-Friendly Utensils
            </p>
            <p className="text-[12px] text-on-surface-variant">
              Include compostable wooden cutlery &amp; napkins
            </p>
          </div>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            checked={cutleryEnabled}
            onChange={(e) => setCutleryEnabled(e.target.checked)}
            className="sr-only peer"
            type="checkbox"
          />
          <div className="w-11 h-6 bg-surface-container rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-on-primary after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary-container" />
        </label>
      </div>

      {/* Kitchen / Barista Special Note */}
      <div className="p-space-sm rounded-xl bg-surface-container-lowest shadow-sm space-y-1.5">
        <div className="flex items-center gap-1.5 text-primary">
          <span className="material-symbols-outlined text-[18px]">edit_note</span>
          <label className="text-[12px] font-semibold" htmlFor="barista-notes">
            Barista &amp; Kitchen Notes
          </label>
        </div>
        <input
          id="barista-notes"
          value={baristaNotes}
          onChange={(e) => setBaristaNotes(e.target.value)}
          className="w-full py-2.5 px-3 rounded-lg bg-surface-container-low text-on-surface text-[14px] placeholder:text-outline focus:outline-none focus:bg-surface-container transition-all"
          placeholder="e.g. less sweet, extra hot, leave at doorstep..."
          type="text"
        />
      </div>

      {/* Promo Code Section */}
      <div className="p-space-sm rounded-xl bg-surface-container-lowest shadow-sm space-y-2">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3 top-2.5 text-[20px] text-secondary">
              loyalty
            </span>
            <input
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-surface-container-low text-[12px] font-semibold text-on-surface uppercase tracking-wider focus:outline-none"
              placeholder="Enter promo (e.g. MAJU20)"
              type="text"
            />
          </div>
          <button
            type="button"
            onClick={handlePromoSubmit}
            className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-[12px] font-semibold hover:bg-primary transition-colors shadow-sm cursor-pointer"
          >
            {promoActive ? 'Applied' : 'Apply'}
          </button>
        </div>

        {promoActive && (
          <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-surface-container-low">
            <div className="flex items-center gap-1.5 text-secondary">
              <span className="material-symbols-outlined text-[16px]">check_circle</span>
              <span className="text-[11px] font-bold">
                {promoCode} applied (20% off items)
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                removePromo();
                setPromoInput('');
              }}
              className="text-outline-variant hover:text-error cursor-pointer"
              aria-label="Remove promo code"
            >
              <span className="material-symbols-outlined text-[16px]">delete</span>
            </button>
          </div>
        )}
      </div>

      {/* Order Cost Breakdown */}
      <div className="p-space-md rounded-2xl bg-surface-container-lowest shadow-sm space-y-space-xs">
        <h3 className="font-display text-[16px] font-semibold text-primary mb-1">
          Payment Summary
        </h3>
        <div className="flex justify-between items-center text-[14px] text-on-surface-variant">
          <span>Items Subtotal</span>
          <span className="text-on-surface font-medium tabular-nums">
            ${totals.subtotal.toFixed(2)}
          </span>
        </div>
        {promoActive && totals.discount > 0 && (
          <div className="flex justify-between items-center text-[14px] text-secondary">
            <span className="flex items-center gap-1">
              <span>Discount ({promoCode})</span>
              <span className="material-symbols-outlined text-[14px]">sell</span>
            </span>
            <span className="font-medium tabular-nums">-${totals.discount.toFixed(2)}</span>
          </div>
        )}
        <div className="flex justify-between items-center text-[14px] text-on-surface-variant">
          <span>Delivery Fee</span>
          <span className="text-on-surface font-medium tabular-nums">
            {totals.deliveryFee > 0 ? `$${totals.deliveryFee.toFixed(2)}` : 'FREE'}
          </span>
        </div>
        <div className="flex justify-between items-center text-[14px] text-on-surface-variant">
          <span>Cafe Service &amp; Eco-Packaging</span>
          <span className="text-on-surface font-medium tabular-nums">
            ${totals.packaging.toFixed(2)}
          </span>
        </div>
        <div className="pt-2 mt-2 flex justify-between items-baseline bg-surface-container-low -mx-space-md -mb-space-md px-space-md py-space-sm rounded-b-2xl">
          <div>
            <p className="font-display text-[18px] font-semibold text-primary">Total Payable</p>
            <p className="text-[11px] font-semibold text-on-surface-variant">
              Inclusive of all local taxes
            </p>
          </div>
          <span className="font-display text-[20px] font-bold text-secondary tabular-nums">
            ${totals.total.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Sticky Bottom CTA Area */}
      <div className="sticky bottom-0 pt-2 pb-space-sm bg-gradient-to-t from-background via-background/95 to-transparent">
        <button
          type="button"
          disabled={cart.length === 0}
          onClick={() => navigate('checkout')}
          className="w-full py-4 px-6 rounded-full bg-secondary-container text-on-primary font-display text-[16px] font-semibold flex items-center justify-between shadow-lg hover:bg-secondary active:scale-[0.99] disabled:opacity-50 transition-all cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
            <span>Proceed to Checkout</span>
          </div>
          <div className="flex items-center gap-1 tabular-nums">
            <span>${totals.total.toFixed(2)}</span>
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </div>
        </button>
        <div className="flex items-center justify-center gap-1.5 mt-2 text-on-surface-variant text-[11px] font-bold">
          <span className="material-symbols-outlined text-[14px] text-tertiary-container">
            verified_user
          </span>
          <span>Secure 256-bit encrypted checkout</span>
        </div>
      </div>
    </div>
  );
}
