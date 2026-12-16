import React, { useMemo, useState } from 'react';
import { useCafe } from '../context/CafeContext';
import { BARISTA_POUR_IMAGE_URL } from '../data/seedData';
import { SafeImage } from '../components/SafeImage';

export function OrderConfirmationScreen() {
  const { orders, activeOrderId, user, navigate, showToast } = useCafe();
  const [copied, setCopied] = useState(false);

  const order = useMemo(
    () => orders.find((o) => o.id === activeOrderId) ?? orders[0],
    [orders, activeOrderId]
  );

  const handleCopy = () => {
    const label = `#${order.id}`;
    navigator.clipboard?.writeText(label).catch(() => {});
    setCopied(true);
    showToast(`Copied ${label}`);
    setTimeout(() => setCopied(false), 2000);
  };

  const totalItemsCount = order.items.reduce((acc, it) => acc + it.quantity, 0);
  const beansAway = Math.max(0, 100 - (user.beans % 100));

  return (
    <div className="flex flex-col w-full px-gutter-mobile space-y-space-md max-w-lg mx-auto pb-28 pt-2">
      {/* Confirmed Hero & Animated Badge */}
      <div className="relative flex flex-col items-center text-center pt-space-xs pb-space-sm">
        <div className="absolute -top-6 w-48 h-48 bg-secondary-fixed/50 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="relative mb-space-sm flex items-center justify-center">
          <div className="w-24 h-24 rounded-full bg-surface-container flex items-center justify-center shadow-md relative">
            <svg className="w-14 h-14 text-secondary animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 48 48">
              <path className="text-tertiary-fixed-dim" d="M19 12C18 10 19 8 20 6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
              <path className="text-secondary" d="M25 14C24 11 25.5 9 27 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
              <path d="M10 20C10 28 16 34 24 34C32 34 38 28 38 20H10Z" fill="#ffdbcf" stroke="currentColor" strokeLinejoin="round" strokeWidth="2.5" />
              <path d="M38 23H41C42.6569 23 44 24.3431 44 26C44 27.6569 42.6569 29 41 29H36" stroke="currentColor" strokeLinecap="round" strokeWidth="2.5" />
              <path d="M7 39H41" stroke="#3e2723" strokeLinecap="round" strokeWidth="2.5" />
            </svg>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-tertiary flex items-center justify-center shadow-md">
              <span className="material-symbols-outlined material-symbols-filled text-on-tertiary text-[18px]">
                check
              </span>
            </div>
          </div>
        </div>

        <span className="text-[11px] uppercase tracking-widest text-secondary font-bold mb-space-2xs">
          Order Confirmed
        </span>
        <h1 className="font-display text-[26px] leading-[34px] font-bold text-primary tracking-tight">
          Baking &amp; Brewing!
        </h1>
        <p className="text-[14px] text-on-surface-variant max-w-xs mt-space-2xs">
          We're preparing your artisanal order with craft and care.
        </p>

        <div className="mt-space-sm inline-flex items-center gap-space-xs bg-surface-container-low px-space-md py-1.5 rounded-full shadow-sm">
          <span className="text-[11px] font-bold text-on-surface-variant">Order ID</span>
          <span className="text-[12px] font-semibold text-primary tracking-wide tabular-nums">
            #{order.id}
          </span>
          <button
            type="button"
            aria-label="Copy Order ID"
            onClick={handleCopy}
            className="text-secondary hover:text-primary transition-colors flex items-center cursor-pointer"
          >
            <span
              className={`material-symbols-outlined text-[16px] ${
                copied ? 'text-tertiary' : ''
              }`}
            >
              {copied ? 'check' : 'content_copy'}
            </span>
          </button>
        </div>
      </div>

      {/* ETA Card & Progress */}
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm space-y-space-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-space-xs">
            <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined text-[20px]">timer</span>
            </div>
            <div>
              <p className="text-[11px] font-bold text-on-surface-variant">Estimated Delivery</p>
              <p className="font-display text-[16px] font-semibold text-primary">
                {order.etaLabel}
              </p>
            </div>
          </div>
          <div className="text-right">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-surface-container-high text-on-secondary-container px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-ping" />
              Around 10:15 AM
            </span>
          </div>
        </div>

        <div className="pt-space-2xs">
          <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden flex">
            <div className="h-full bg-tertiary w-1/3 rounded-full" />
            <div className="h-full bg-secondary-container w-1/4 animate-pulse" />
          </div>
          <div className="flex justify-between items-center text-on-surface-variant text-[11px] font-bold pt-space-xs">
            <span className="text-primary font-semibold flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px] text-tertiary">
                check_circle
              </span>{' '}
              Order Sent
            </span>
            <span className="text-secondary font-semibold">In the Kitchen</span>
            <span className="opacity-50">On the Way</span>
          </div>
        </div>

        <div className="flex items-center gap-space-sm pt-space-2xs bg-surface-container-low p-space-sm rounded-lg">
          <div className="w-7 h-7 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary shrink-0 shadow-sm">
            <span className="material-symbols-outlined text-[16px]">location_on</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-bold text-on-surface-variant">
              {order.fulfillmentMode === 'delivery' ? 'Delivering to' : 'Pickup Counter'}
            </p>
            <p className="text-[14px] text-primary font-medium truncate">
              {order.customerAddress}
            </p>
          </div>
        </div>
      </div>

      {/* Loyalty Rewards Delighter Card */}
      <div className="bg-primary-container text-on-primary rounded-xl p-space-md flex items-center justify-between shadow-md relative overflow-hidden">
        <div className="relative z-10 flex items-center gap-space-sm">
          <div className="w-10 h-10 rounded-full bg-tertiary-container flex items-center justify-center text-on-tertiary-container shrink-0">
            <span className="material-symbols-outlined text-[22px]">eco</span>
          </div>
          <div>
            <p className="font-display text-[16px] font-semibold text-primary-fixed leading-snug">
              Earned +{order.beansEarned} Maju Beans!
            </p>
            <p className="text-[12px] text-on-primary-container">
              You're only {beansAway} beans away from a free oat flat white.
            </p>
          </div>
        </div>
        <span className="material-symbols-outlined absolute -right-3 -bottom-3 text-[72px] text-on-primary/5 pointer-events-none">
          local_florist
        </span>
      </div>

      {/* Quick Order Mini-Card Summary */}
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm space-y-space-sm">
        <div className="flex items-center justify-between pb-space-2xs">
          <h2 className="font-display text-[16px] font-semibold text-primary flex items-center gap-space-xs">
            <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
              receipt
            </span>
            Order Summary ({totalItemsCount} items)
          </h2>
          <span className="text-[11px] text-secondary bg-surface-container px-2 py-0.5 rounded-full font-semibold">
            {order.paymentMethodLabel}
          </span>
        </div>

        <div className="space-y-space-xs">
          {order.items.map((item, idx) => (
            <div key={`${item.name}-${idx}`} className="flex items-center justify-between py-1">
              <div className="flex items-center gap-space-xs min-w-0">
                <span className="text-[11px] bg-surface-container text-primary w-5 h-5 rounded-full flex items-center justify-center font-bold shrink-0 tabular-nums">
                  {item.quantity}
                </span>
                <div className="truncate">
                  <p className="text-[14px] text-primary font-medium truncate">{item.name}</p>
                  <p className="text-[12px] text-on-surface-variant truncate">{item.notes}</p>
                </div>
              </div>
              <span className="text-[12px] font-semibold text-primary shrink-0 ml-space-xs tabular-nums">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-space-xs flex items-center justify-between bg-surface-container-low px-space-sm py-2 rounded-lg">
          <span className="text-[12px] font-semibold text-on-surface-variant">
            Total Paid (incl. tax &amp; tip)
          </span>
          <span className="font-display text-[18px] text-primary font-bold tabular-nums">
            ${order.total.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Barista Prep Card */}
      <div className="bg-surface-container-lowest rounded-xl p-space-sm flex items-center gap-space-sm shadow-sm">
        <SafeImage
          src={BARISTA_POUR_IMAGE_URL}
          alt="Artisanal barista carefully pouring textured latte art into a ceramic cup"
          className="w-16 h-16 rounded-lg object-cover shadow-sm shrink-0"
          fallbackIcon="local_cafe"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1 text-secondary text-[11px] font-semibold">
            <span className="material-symbols-outlined text-[14px]">local_cafe</span>{' '}
            {order.baristaName} at Franklin Ave
          </div>
          <p className="text-[12px] text-on-surface-variant mt-0.5 line-clamp-2">
            Pulling double shots on our single-origin Ethiopian roast for your drink.
          </p>
        </div>
      </div>

      {/* CTA Action Deck */}
      <div className="pt-space-xs space-y-space-xs">
        <button
          type="button"
          onClick={() => navigate('orders-tracking')}
          className="w-full py-3.5 px-space-md rounded-full bg-secondary text-on-secondary text-[14px] font-semibold flex items-center justify-center gap-space-xs shadow-md active:scale-[0.98] transition-transform cursor-pointer"
        >
          <span>Track Live Order</span>
          <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
        </button>
        <button
          type="button"
          onClick={() => navigate('home-menu')}
          className="w-full py-2.5 px-space-md rounded-full bg-transparent text-primary hover:bg-surface-container text-[12px] font-semibold flex items-center justify-center transition-colors cursor-pointer"
        >
          Back to Menu
        </button>
      </div>
    </div>
  );
}
