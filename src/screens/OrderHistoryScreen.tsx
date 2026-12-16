import React, { useMemo, useState } from 'react';
import { useCafe } from '../context/CafeContext';
import { OrderRecord } from '../types/maju';
import { SafeImage } from '../components/SafeImage';

export function OrderHistoryScreen() {
  const {
    user,
    orders,
    reorderFromOrder,
    redeemBeans,
    setReviewTargetOrderId,
    submitOrderReview,
    navigate,
    showToast,
  } = useCafe();

  const [filter, setFilter] = useState<'all' | 'delivered' | 'takeaway'>('all');
  const [expandedReceipts, setExpandedReceipts] = useState<Record<string, boolean>>({});
  const [quickRateOrder, setQuickRateOrder] = useState<OrderRecord | null>(null);
  const [quickStars, setQuickStars] = useState(5);
  const [quickComment, setQuickComment] = useState('');
  const [reorderToastInfo, setReorderToastInfo] = useState<{
    title: string;
    subtitle: string;
  } | null>(null);

  const filteredOrders = useMemo(() => {
    return orders.filter((ord) => {
      if (filter === 'all') return true;
      if (filter === 'delivered') return ord.fulfillmentMode === 'delivery';
      if (filter === 'takeaway') return ord.fulfillmentMode === 'pickup';
      return true;
    });
  }, [orders, filter]);

  const toggleReceipt = (id: string) => {
    setExpandedReceipts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleReorder = (ord: OrderRecord) => {
    const added = reorderFromOrder(ord);
    setReorderToastInfo({
      title: `Added ${added} items from #${ord.id}`,
      subtitle: 'Freshly queued to your active cafe cart',
    });
    setTimeout(() => setReorderToastInfo(null), 3800);
  };

  const handleQuickReviewSubmit = () => {
    if (!quickRateOrder) return;
    submitOrderReview(quickRateOrder.id, {
      rating: quickStars,
      comment: quickComment,
      tags: ['Fresh & Hot 🔥'],
      courierThumbsUp: true,
      tipAmount: 2,
      hasPhoto: false,
    });
    setQuickRateOrder(null);
    setQuickComment('');
    showToast('Thank you for your feedback! Earned +25 bonus Maju Beans ☕');
  };

  const beansToPastry = Math.max(0, 400 - user.beans);

  return (
    <div className="flex flex-col w-full max-w-2xl mx-auto px-gutter-mobile space-y-space-md pb-28 pt-2">
      {/* Top Greeting & Loyalty Delight Banner */}
      <section className="rounded-xl p-space-md bg-gradient-to-r from-primary-container via-[#4e342e] to-primary text-on-primary shadow-md relative overflow-hidden">
        <div className="absolute -right-4 -bottom-6 w-28 h-28 rounded-full bg-secondary/15 pointer-events-none blur-xl" />
        <div className="flex items-center justify-between relative z-10 gap-3">
          <div className="flex items-center gap-space-sm min-w-0">
            <div className="w-12 h-12 rounded-full bg-surface/10 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined material-symbols-filled text-secondary-container text-[26px]">
                eco
              </span>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-space-2xs">
                <span className="font-display text-[20px] font-bold text-on-primary tabular-nums">
                  {user.beans}
                </span>
                <span className="text-[11px] font-bold tracking-wide text-secondary-fixed uppercase">
                  Maju Beans
                </span>
              </div>
              <p className="text-[12px] text-surface-container-low flex items-center gap-1 mt-0.5">
                <span className="inline-block w-2 h-2 rounded-full bg-tertiary-fixed-dim animate-pulse shrink-0" />
                <span className="truncate">
                  {user.beans >= 100
                    ? `${Math.floor(user.beans / 100)} free handcrafted coffee ready to claim!`
                    : `${100 - user.beans} beans until your next free coffee!`}
                </span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => redeemBeans(100)}
            className="px-space-sm py-1.5 rounded-full bg-secondary-container hover:bg-secondary text-on-secondary text-[12px] font-semibold shadow-sm active:scale-95 transition-transform flex items-center gap-1 shrink-0 cursor-pointer"
          >
            <span>Redeem</span>
            <span className="material-symbols-outlined text-[16px]">redeem</span>
          </button>
        </div>

        <div className="mt-space-sm bg-primary/30 rounded-lg px-2.5 py-1.5 flex items-center justify-between text-[11px]">
          <div className="flex items-center gap-1.5 text-surface-container-high font-bold">
            <span className="material-symbols-outlined text-[14px] text-tertiary-fixed-dim">
              check_circle
            </span>
            <span>Tier: {user.tier}</span>
          </div>
          <span className="font-semibold text-surface-container-low tabular-nums">
            {beansToPastry > 0
              ? `${beansToPastry} beans to Free Artisanal Pastry`
              : 'Free Artisanal Pastry unlocked!'}
          </span>
        </div>
      </section>

      {/* Title & Interactive Filter Segment */}
      <section className="space-y-space-sm">
        <div className="flex items-baseline justify-between gap-2">
          <div>
            <h1 className="font-display text-[26px] leading-[34px] font-bold text-primary tracking-tight">
              Past Orders &amp; Re-order
            </h1>
            <p className="text-[12px] text-on-surface-variant">
              Revisit your freshly brewed favorites in one tap
            </p>
          </div>
          <span className="text-[12px] text-secondary font-semibold bg-surface-container-high px-space-xs py-0.5 rounded-full shrink-0 tabular-nums">
            {filteredOrders.length} Orders
          </span>
        </div>

        <div className="flex items-center gap-space-xs bg-surface-container-low p-1 rounded-full shadow-inner">
          {(
            [
              { id: 'all', label: 'All Orders' },
              { id: 'delivered', label: 'Delivered' },
              { id: 'takeaway', label: 'Takeaway Pickup' },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`flex-1 py-1.5 px-space-sm rounded-full text-[12px] font-semibold text-center transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Orders Stream */}
      {filteredOrders.length === 0 ? (
        <div className="text-center py-space-2xl space-y-space-sm">
          <div className="w-16 h-16 rounded-full bg-surface-container-high mx-auto flex items-center justify-center text-on-surface-variant">
            <span className="material-symbols-outlined text-[32px]">receipt_long</span>
          </div>
          <div className="space-y-1">
            <h3 className="font-display text-[20px] font-semibold text-primary">No orders found</h3>
            <p className="text-[12px] text-on-surface-variant">
              You don't have any orders matching this category yet.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-space-md">
          {filteredOrders.map((ord) => {
            const isReceiptOpen = !!expandedReceipts[ord.id];
            const firstTwo = ord.items.slice(0, 2);
            const remaining = ord.items.slice(2);
            return (
              <article
                key={ord.id}
                className="rounded-2xl bg-surface-container-lowest p-space-md shadow-[0_4px_16px_rgba(62,39,35,0.06)] space-y-space-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-space-xs min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-surface-container flex items-center justify-center text-primary shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        {ord.fulfillmentMode === 'pickup' ? 'storefront' : 'local_shipping'}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h2 className="font-display text-[16px] font-semibold text-primary tracking-tight">
                          Order #{ord.id}
                        </h2>
                        {ord.fulfillmentMode === 'pickup' && (
                          <span className="text-[10px] bg-secondary-fixed text-on-secondary-fixed font-bold px-1.5 py-0.5 rounded">
                            Takeaway
                          </span>
                        )}
                      </div>
                      <p className="text-[12px] text-on-surface-variant">{ord.createdAtLabel}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-tertiary-fixed text-on-tertiary-fixed-variant px-2.5 py-1 rounded-full shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed-variant" />
                    {ord.status === 'completed' ? 'Delivered' : ord.statusLabel}
                  </span>
                </div>

                {/* Item Preview List */}
                <div className="bg-surface-container-low rounded-xl p-space-sm space-y-space-xs">
                  {firstTwo.map((line, i) => (
                    <div
                      key={`${line.name}-${i}`}
                      className={`flex items-center gap-space-sm ${i > 0 ? 'pt-space-2xs' : ''}`}
                    >
                      <SafeImage
                        src={line.image}
                        alt={line.name}
                        className="w-14 h-14 rounded-lg object-cover shadow-sm shrink-0"
                        fallbackLabel={line.name}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <p className="text-[14px] font-semibold text-primary truncate">
                            {line.name}
                          </p>
                          <span className="text-[12px] text-on-surface font-semibold shrink-0 ml-2 tabular-nums">
                            {line.quantity}x
                          </span>
                        </div>
                        <p className="text-[12px] text-on-surface-variant truncate">{line.notes}</p>
                      </div>
                    </div>
                  ))}
                  {remaining.map((line, i) => (
                    <div
                      key={`${line.name}-extra-${i}`}
                      className="flex items-center justify-between text-on-surface-variant pt-space-2xs text-[12px]"
                    >
                      <span className="flex items-center gap-1 truncate">
                        <span className="material-symbols-outlined text-[16px]">bakery_dining</span>
                        {line.name} ({line.quantity})
                      </span>
                      <span className="text-[12px] font-semibold text-on-surface shrink-0">
                        Included
                      </span>
                    </div>
                  ))}
                </div>

                {/* Total & Action Triggers */}
                <div className="pt-space-2xs flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[12px] text-on-surface-variant">Total Paid</span>
                    <p className="font-display text-[20px] font-bold text-primary tabular-nums">
                      ${ord.total.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-space-xs">
                    {ord.reviewed ? (
                      <span className="px-3 py-2 rounded-full bg-surface-container text-secondary text-[12px] font-semibold flex items-center gap-1">
                        <span className="material-symbols-outlined material-symbols-filled text-[15px]">
                          star
                        </span>
                        <span>Rated {ord.reviewRating}/5</span>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setReviewTargetOrderId(ord.id);
                          navigate('rate-review');
                        }}
                        className="px-3 py-2 rounded-full bg-surface-container hover:bg-surface-container-high text-primary text-[12px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px] text-secondary">
                          star
                        </span>
                        <span>Rate</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleReceipt(ord.id)}
                      className="px-3 py-2 rounded-full bg-surface-container hover:bg-surface-container-high text-primary text-[12px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]">receipt</span>
                      <span>{isReceiptOpen ? 'Hide' : 'Receipt'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleReorder(ord)}
                      className="px-space-md py-2 rounded-full bg-primary hover:bg-primary-container text-on-primary text-[12px] font-semibold shadow-sm active:scale-95 transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]">autorenew</span>
                      <span>Re-order All Items</span>
                    </button>
                  </div>
                </div>

                {/* Collapsible Receipt */}
                {isReceiptOpen && (
                  <div className="pt-space-xs bg-surface-container-high/60 rounded-xl p-space-sm text-[12px] space-y-1">
                    {ord.items.map((line, i) => (
                      <div key={i} className="flex justify-between text-on-surface">
                        <span>
                          {line.quantity}x {line.name}
                        </span>
                        <span className="tabular-nums">
                          ${(line.price * line.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                    <div className="flex justify-between text-on-surface-variant text-[11px] pt-1">
                      <span>Delivery &amp; Packaging</span>
                      <span className="tabular-nums">
                        ${(ord.deliveryFee + ord.packagingFee).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[11px] text-primary pt-1 font-bold">
                      <span>Total billed to {ord.paymentMethodLabel}</span>
                      <span className="tabular-nums">${ord.total.toFixed(2)}</span>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Re-order Floating Checkout Prompt */}
      {reorderToastInfo && (
        <aside className="fixed bottom-20 md:bottom-6 left-4 right-4 z-40 max-w-lg mx-auto">
          <div className="bg-primary text-on-primary p-space-sm rounded-2xl shadow-xl flex items-center justify-between">
            <div className="flex items-center gap-space-xs">
              <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary shrink-0">
                <span className="material-symbols-outlined text-[18px]">check</span>
              </div>
              <div>
                <p className="text-[12px] font-semibold">{reorderToastInfo.title}</p>
                <p className="text-[12px] text-surface-container-high">
                  {reorderToastInfo.subtitle}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('cart')}
              className="px-3 py-1.5 bg-secondary-container hover:bg-secondary text-on-secondary rounded-full text-[11px] font-semibold cursor-pointer shrink-0"
            >
              Checkout
            </button>
          </div>
        </aside>
      )}

      {/* Quick Rating Modal (optional shortcut) */}
      {quickRateOrder && (
        <div className="fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest p-space-lg rounded-2xl shadow-2xl space-y-space-md max-w-sm w-full">
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-full bg-surface-container-high mx-auto flex items-center justify-center text-secondary mb-2">
                <span className="material-symbols-outlined text-[26px]">coffee</span>
              </div>
              <h3 className="font-display text-[20px] font-semibold text-primary">
                How was your order?
              </h3>
              <p className="text-[12px] text-on-surface-variant">
                Order #{quickRateOrder.id} • Fresh Experience
              </p>
            </div>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setQuickStars(star)}
                  className={`transition-colors cursor-pointer ${
                    star <= quickStars ? 'text-secondary' : 'text-outline'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-[32px] ${
                      star <= quickStars ? 'material-symbols-filled' : ''
                    }`}
                  >
                    star
                  </span>
                </button>
              ))}
            </div>
            <div className="bg-surface-container-low rounded-xl p-space-xs">
              <textarea
                value={quickComment}
                onChange={(e) => setQuickComment(e.target.value)}
                className="w-full bg-transparent border-none outline-none text-[12px] text-primary placeholder:text-outline resize-none"
                placeholder="Share aroma, temperature, or notes for the barista..."
                rows={2}
              />
            </div>
            <div className="flex items-center gap-space-xs">
              <button
                type="button"
                onClick={() => setQuickRateOrder(null)}
                className="flex-1 py-2 rounded-full bg-surface-container text-primary text-[12px] font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleQuickReviewSubmit}
                className="flex-1 py-2 rounded-full bg-primary text-on-primary text-[12px] font-semibold shadow-sm cursor-pointer"
              >
                Submit Review
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="pt-space-sm pb-space-xs text-center space-y-1">
        <p className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
          Locally Roasted With Care
        </p>
        <p className="text-[12px] text-outline">
          Need help with an old order?{' '}
          <button
            type="button"
            onClick={() => navigate('help-support')}
            className="text-secondary underline cursor-pointer"
          >
            Visit Maju Help Center
          </button>
        </p>
      </footer>
    </div>
  );
}
