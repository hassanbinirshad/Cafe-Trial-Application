import React, { useMemo, useState } from 'react';
import { useCafe } from '../context/CafeContext';
import { PaymentMethod } from '../types/maju';
import { SafeImage } from '../components/SafeImage';

export function CheckoutScreen() {
  const {
    cart,
    user,
    updateUser,
    fulfillmentMode,
    promoActive,
    promoCode,
    deliverySlot,
    setDeliverySlot,
    scheduledTime,
    setScheduledTime,
    paymentMethod,
    setPaymentMethod,
    placeOrder,
    navigate,
    showToast,
  } = useCafe();

  const [summaryOpen, setSummaryOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState(false);
  const [addressDraft, setAddressDraft] = useState(user.addressLine);
  const [editingNote, setEditingNote] = useState(false);
  const [noteDraft, setNoteDraft] = useState(user.courierNote);

  const [cardName, setCardName] = useState(user.name);
  const [cardNumber, setCardNumber] = useState('•••• •••• •••• 4829');
  const [cardExpiry, setCardExpiry] = useState('08/27');
  const [cardCvv, setCardCvv] = useState('892');
  const [saveCard, setSaveCard] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const totals = useMemo(() => {
    const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const discountRate = promoActive ? (promoCode === 'BREW15' ? 0.15 : 0.2) : 0;
    const discount = Number((subtotal * discountRate).toFixed(2));
    const deliveryFee = fulfillmentMode === 'delivery' && subtotal < 25 ? 2.5 : 0;
    const packaging = subtotal > 0 ? 1.2 : 0;
    const total = Number(Math.max(0, subtotal - discount + deliveryFee + packaging).toFixed(2));
    return { itemCount, subtotal, discount, deliveryFee, packaging, total };
  }, [cart, fulfillmentMode, promoActive, promoCode]);

  const handlePayOrder = () => {
    if (cart.length === 0) {
      showToast('Your cart is empty');
      navigate('home-menu');
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      placeOrder();
      setSubmitting(false);
      navigate('order-confirmation');
    }, 900);
  };

  return (
    <div className="flex flex-col w-full pb-36">
      {/* Stepper Header */}
      <div className="px-gutter-mobile py-space-sm bg-surface-container-lowest shadow-sm">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <button
            type="button"
            onClick={() => navigate('cart')}
            className="flex items-center gap-space-2xs text-on-surface-variant hover:text-primary cursor-pointer"
          >
            <div className="w-6 h-6 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center text-[11px] font-bold">
              <span className="material-symbols-outlined text-[16px]">check</span>
            </div>
            <span className="text-[12px] font-semibold">Cart</span>
          </button>
          <div className="h-0.5 w-8 bg-secondary-fixed-dim rounded-full" />
          <div className="flex items-center gap-space-2xs text-primary">
            <div className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center text-[11px] font-bold shadow-sm">
              2
            </div>
            <span className="text-[14px] font-semibold text-primary">Checkout</span>
          </div>
          <div className="h-0.5 w-8 bg-surface-variant rounded-full" />
          <div className="flex items-center gap-space-2xs text-on-surface-variant/50">
            <div className="w-6 h-6 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center text-[11px] font-bold">
              3
            </div>
            <span className="text-[12px] font-semibold text-on-surface-variant/70">Receipt</span>
          </div>
        </div>
      </div>

      {/* Main Scrollable Flow */}
      <div className="px-gutter-mobile pt-space-md space-y-space-md max-w-lg mx-auto w-full">
        {/* 1. Delivery Address Card */}
        <div className="bg-surface-container-lowest rounded-2xl p-space-md shadow-[0_2px_8px_rgba(62,39,35,0.04)]">
          <div className="flex items-center justify-between pb-space-xs">
            <div className="flex items-center gap-space-xs">
              <span className="material-symbols-outlined text-secondary text-[22px]">
                location_on
              </span>
              <h2 className="font-display text-[16px] font-semibold text-on-surface">
                {fulfillmentMode === 'delivery' ? 'Delivery Address' : 'Pickup Location'}
              </h2>
            </div>
            {fulfillmentMode === 'delivery' && (
              <button
                type="button"
                onClick={() => {
                  setAddressDraft(user.addressLine);
                  setEditingAddress((v) => !v);
                }}
                className="text-[12px] font-semibold text-secondary hover:text-on-secondary-container transition-colors py-1 px-2 rounded-full hover:bg-surface-container-high cursor-pointer"
              >
                {editingAddress ? 'Done' : 'Change'}
              </button>
            )}
          </div>

          <div className="bg-surface-container-low rounded-xl p-space-sm space-y-1 mt-1">
            <div className="flex items-center gap-2">
              <span className="text-[12px] font-semibold text-on-surface bg-surface-container px-2 py-0.5 rounded-full">
                {fulfillmentMode === 'delivery' ? 'Home' : 'Takeaway'}
              </span>
              <span className="text-[12px] font-semibold text-on-surface">{user.name}</span>
            </div>
            {editingAddress ? (
              <div className="flex gap-2 pt-1">
                <input
                  value={addressDraft}
                  onChange={(e) => setAddressDraft(e.target.value)}
                  className="flex-1 px-3 py-1.5 rounded-lg bg-surface-container-lowest text-[13px] text-on-surface focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    updateUser({ addressLine: addressDraft });
                    setEditingAddress(false);
                    showToast('Address updated');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-primary text-on-primary text-[12px] font-semibold cursor-pointer"
                >
                  Save
                </button>
              </div>
            ) : (
              <p className="text-[14px] text-on-surface-variant">
                {fulfillmentMode === 'delivery'
                  ? user.addressLine
                  : 'Maju Cafe Franklin Ave Roastery · Shelf #3'}
              </p>
            )}
          </div>

          {/* Delivery Instructions */}
          <div className="mt-space-sm flex items-center gap-space-xs bg-surface-container/60 rounded-xl px-space-sm py-2">
            <span className="material-symbols-outlined text-outline text-[18px]">info</span>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                Note to courier
              </p>
              {editingNote ? (
                <input
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  onBlur={() => {
                    updateUser({ courierNote: noteDraft });
                    setEditingNote(false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      updateUser({ courierNote: noteDraft });
                      setEditingNote(false);
                    }
                  }}
                  autoFocus
                  className="w-full bg-surface-container-lowest px-2 py-1 rounded text-[12px] text-on-surface focus:outline-none mt-0.5"
                />
              ) : (
                <p className="text-[12px] text-on-surface truncate">{user.courierNote}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                setNoteDraft(user.courierNote);
                setEditingNote((v) => !v);
              }}
              aria-label="Edit courier note"
              className="text-on-surface-variant hover:text-primary cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">edit</span>
            </button>
          </div>
        </div>

        {/* 2. Delivery Time Slot Selector */}
        <div className="bg-surface-container-lowest rounded-2xl p-space-md shadow-[0_2px_8px_rgba(62,39,35,0.04)]">
          <div className="flex items-center gap-space-xs mb-space-sm">
            <span className="material-symbols-outlined text-secondary text-[22px]">schedule</span>
            <h2 className="font-display text-[16px] font-semibold text-on-surface">
              Estimated Delivery
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-space-xs">
            <button
              type="button"
              onClick={() => setDeliverySlot('fastest')}
              className={`flex flex-col items-start p-space-sm rounded-xl text-left transition-all cursor-pointer ${
                deliverySlot === 'fastest'
                  ? 'bg-surface-container-high text-primary shadow-sm'
                  : 'bg-surface-container-low hover:bg-surface-container text-on-surface-variant'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-1">
                <span className="text-[11px] text-secondary uppercase font-bold tracking-wide">
                  Fastest
                </span>
                <span
                  className={`material-symbols-outlined text-[18px] ${
                    deliverySlot === 'fastest' ? 'text-primary' : 'text-outline-variant'
                  }`}
                >
                  {deliverySlot === 'fastest' ? 'check_circle' : 'radio_button_unchecked'}
                </span>
              </div>
              <span className="font-display text-[16px] font-semibold text-on-surface">
                15–25 min
              </span>
              <span className="text-[12px] text-on-surface-variant">Freshly steamed &amp; packed</span>
            </button>

            <button
              type="button"
              onClick={() => setDeliverySlot('schedule')}
              className={`flex flex-col items-start p-space-sm rounded-xl text-left transition-all cursor-pointer ${
                deliverySlot === 'schedule'
                  ? 'bg-surface-container-high text-primary shadow-sm'
                  : 'bg-surface-container-low hover:bg-surface-container text-on-surface-variant'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-1">
                <span className="text-[11px] text-outline uppercase font-semibold tracking-wide">
                  Custom
                </span>
                <span
                  className={`material-symbols-outlined text-[18px] ${
                    deliverySlot === 'schedule' ? 'text-primary' : 'text-outline-variant'
                  }`}
                >
                  {deliverySlot === 'schedule' ? 'check_circle' : 'radio_button_unchecked'}
                </span>
              </div>
              <span className="font-display text-[16px] font-semibold text-on-surface">
                Schedule
              </span>
              <span className="text-[12px] text-on-surface-variant">Choose your slot today</span>
            </button>
          </div>

          {deliverySlot === 'schedule' && (
            <div className="mt-3 flex flex-wrap gap-2">
              {['11:30 AM – 12:00 PM', '12:30 PM – 1:00 PM', '2:00 PM – 2:30 PM'].map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setScheduledTime(slot)}
                  className={`px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                    scheduledTime === slot
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 3. Collapsible Order Summary Card */}
        <div className="bg-surface-container-lowest rounded-2xl shadow-[0_2px_8px_rgba(62,39,35,0.04)] overflow-hidden">
          <button
            type="button"
            onClick={() => setSummaryOpen((v) => !v)}
            className="w-full flex items-center justify-between p-space-md text-left focus:outline-none cursor-pointer"
          >
            <div className="flex items-center gap-space-xs">
              <div className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[20px]">local_cafe</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-[16px] font-semibold text-on-surface">
                    Order Summary
                  </h2>
                  <span className="bg-surface-container-high text-on-surface text-[11px] font-bold px-2 py-0.5 rounded-full tabular-nums">
                    {totals.itemCount} items
                  </span>
                </div>
                <p className="text-[12px] text-on-surface-variant">
                  Total:{' '}
                  <strong className="text-primary font-semibold tabular-nums">
                    ${totals.total.toFixed(2)}
                  </strong>
                </p>
              </div>
            </div>
            <span
              className={`material-symbols-outlined text-outline text-[22px] transition-transform duration-200 ${
                summaryOpen ? 'rotate-180' : ''
              }`}
            >
              expand_more
            </span>
          </button>

          {summaryOpen && (
            <div className="px-space-md pb-space-md space-y-space-sm">
              <div className="pt-2 space-y-3">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-space-xs min-w-0">
                      <SafeImage
                        src={item.image}
                        alt={item.imageAlt}
                        className="w-11 h-11 rounded-lg object-cover bg-surface-container shrink-0"
                        fallbackLabel={item.name}
                      />
                      <div className="min-w-0">
                        <p className="font-display text-[14px] font-semibold text-on-surface truncate">
                          {item.name}
                        </p>
                        <p className="text-[12px] text-on-surface-variant truncate">
                          {item.notes} · {item.quantity}x
                        </p>
                      </div>
                    </div>
                    <span className="text-[14px] font-semibold text-on-surface tabular-nums ml-2 shrink-0">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="bg-surface-container-low rounded-xl p-space-sm space-y-1.5 text-[12px] text-on-surface-variant">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-on-surface tabular-nums">${totals.subtotal.toFixed(2)}</span>
                </div>
                {totals.discount > 0 && (
                  <div className="flex justify-between text-secondary">
                    <span>Promo ({promoCode})</span>
                    <span className="tabular-nums">-${totals.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Artisanal Cafe Packaging</span>
                  <span className="text-on-surface tabular-nums">
                    ${totals.packaging.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="text-on-surface tabular-nums">
                    {totals.deliveryFee > 0 ? `$${totals.deliveryFee.toFixed(2)}` : 'FREE'}
                  </span>
                </div>
                <div className="flex justify-between text-[15px] font-bold text-primary pt-1">
                  <span>Total</span>
                  <span className="tabular-nums">${totals.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 4. Payment Method Section */}
        <div className="bg-surface-container-lowest rounded-2xl p-space-md shadow-[0_2px_8px_rgba(62,39,35,0.04)] space-y-space-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-space-xs">
              <span className="material-symbols-outlined text-secondary text-[22px]">
                credit_card
              </span>
              <h2 className="font-display text-[16px] font-semibold text-on-surface">
                Payment Method
              </h2>
            </div>
            <span className="text-[11px] font-bold text-on-tertiary-container bg-tertiary-fixed/30 px-2 py-0.5 rounded-full flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">lock</span> Encrypted
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: 'card', title: 'Credit/Debit', sub: 'Default' },
                {
                  id: 'balance',
                  title: 'Maju Balance',
                  sub: `$${user.majuBalance.toFixed(2)}`,
                  highlight: true,
                },
                { id: 'apple', title: 'Apple Pay', sub: 'Express' },
                { id: 'google', title: 'Google Pay', sub: 'Express' },
              ] as Array<{
                id: PaymentMethod;
                title: string;
                sub: string;
                highlight?: boolean;
              }>
            ).map((opt) => {
              const active = paymentMethod === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPaymentMethod(opt.id)}
                  className={`p-space-sm rounded-xl flex items-center gap-space-xs text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-surface-container-high shadow-sm'
                      : 'bg-surface-container-low hover:bg-surface-container'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      active ? 'text-primary' : 'text-outline'
                    }`}
                  >
                    {active ? 'radio_button_checked' : 'radio_button_unchecked'}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12px] font-semibold text-on-surface truncate">{opt.title}</p>
                    <p
                      className={`text-[12px] ${
                        opt.highlight ? 'text-secondary font-semibold' : 'text-on-surface-variant'
                      } tabular-nums`}
                    >
                      {opt.sub}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {paymentMethod === 'card' ? (
            <div className="space-y-space-sm pt-1">
              <div className="space-y-1">
                <label className="text-[12px] font-semibold text-on-surface-variant">
                  Cardholder Name
                </label>
                <div className="flex items-center bg-surface-container-low rounded-xl px-space-sm py-2.5 focus-within:bg-surface-container">
                  <input
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    className="w-full bg-transparent text-[14px] text-on-surface focus:outline-none"
                    placeholder="Name on card"
                    type="text"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[12px] font-semibold text-on-surface-variant">
                  Card Number
                </label>
                <div className="flex items-center justify-between bg-surface-container-low rounded-xl px-space-sm py-2.5 focus-within:bg-surface-container">
                  <div className="flex items-center gap-2 flex-1">
                    <span className="material-symbols-outlined text-outline text-[20px]">
                      credit_card
                    </span>
                    <input
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-transparent text-[14px] text-on-surface tracking-wider focus:outline-none tabular-nums"
                      placeholder="0000 0000 0000 0000"
                      type="text"
                    />
                  </div>
                  <div className="flex items-center gap-1 bg-surface-container px-2 py-0.5 rounded text-[11px] font-bold text-primary tracking-tighter shrink-0">
                    <span className="text-secondary font-black">VISA</span> / MC
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-space-xs">
                <div className="space-y-1">
                  <label className="text-[12px] font-semibold text-on-surface-variant">
                    Expiration Date
                  </label>
                  <div className="flex items-center bg-surface-container-low rounded-xl px-space-sm py-2.5 focus-within:bg-surface-container">
                    <input
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full bg-transparent text-[14px] text-on-surface focus:outline-none tabular-nums"
                      maxLength={5}
                      placeholder="MM/YY"
                      type="text"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="text-[12px] font-semibold text-on-surface-variant">
                      CVV
                    </label>
                    <span className="material-symbols-outlined text-outline text-[16px]">lock</span>
                  </div>
                  <div className="flex items-center bg-surface-container-low rounded-xl px-space-sm py-2.5 focus-within:bg-surface-container">
                    <input
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      className="w-full bg-transparent text-[14px] text-on-surface focus:outline-none tabular-nums"
                      maxLength={4}
                      placeholder="•••"
                      type="password"
                    />
                  </div>
                </div>
              </div>

              <label className="flex items-center gap-space-xs cursor-pointer pt-1 select-none">
                <input
                  checked={saveCard}
                  onChange={(e) => setSaveCard(e.target.checked)}
                  className="sr-only peer"
                  type="checkbox"
                />
                <div className="w-5 h-5 rounded-md bg-surface-container-high peer-checked:bg-primary flex items-center justify-center transition-colors">
                  {saveCard && (
                    <span className="material-symbols-outlined text-on-primary text-[16px]">
                      check
                    </span>
                  )}
                </div>
                <span className="text-[12px] text-on-surface">
                  Save card securely for 1-click cafe checkout
                </span>
              </label>
            </div>
          ) : (
            <div className="p-space-sm bg-surface-container-low rounded-xl text-center">
              <p className="text-[12px] text-on-surface-variant">
                You will be authenticated seamlessly via your selected wallet upon confirming order.
              </p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-center gap-space-xs py-space-xs text-on-surface-variant">
          <span className="material-symbols-outlined text-[16px] text-tertiary-container">
            verified_user
          </span>
          <span className="text-[11px] font-bold tracking-wide">
            256-bit encrypted checkout with Maju Cafe SafePay
          </span>
        </div>
      </div>

      {/* Sticky Bottom Action Drawer */}
      <div className="fixed bottom-0 left-0 w-full bg-surface-container-lowest/95 backdrop-blur-md px-gutter-mobile py-space-sm pb-safe shadow-[0_-8px_24px_rgba(62,39,35,0.08)] z-40">
        <div className="max-w-lg mx-auto flex flex-col gap-2">
          <div className="flex items-center justify-between px-1">
            <span className="text-[12px] text-on-surface-variant">Total Amount Due</span>
            <span className="font-display text-[18px] text-primary font-bold tabular-nums">
              ${totals.total.toFixed(2)}
            </span>
          </div>
          <button
            type="button"
            disabled={submitting}
            onClick={handlePayOrder}
            className="w-full py-3.5 px-space-md rounded-full bg-secondary-container text-on-secondary text-[14px] font-semibold flex items-center justify-center gap-space-xs shadow-md hover:bg-secondary active:scale-[0.99] transition-all cursor-pointer disabled:opacity-80"
          >
            <span
              className={`material-symbols-outlined text-[20px] ${
                submitting ? 'animate-spin' : ''
              }`}
            >
              {submitting ? 'progress_activity' : 'local_mall'}
            </span>
            <span>
              {submitting
                ? 'Roasting & Brewing...'
                : `Place Order & Pay $${totals.total.toFixed(2)}`}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
