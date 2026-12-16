import React, { useMemo, useState } from 'react';
import { useCafe } from '../context/CafeContext';
import { COURIER_AVATAR_URL, MAP_ROUTE_IMAGE_URL } from '../data/seedData';
import { SafeImage } from '../components/SafeImage';

export function OrderTrackingScreen() {
  const { orders, activeOrderId, setActiveOrderId, setReviewTargetOrderId, navigate, showToast } =
    useCafe();

  const [summaryOpen, setSummaryOpen] = useState(false);
  const [mapZoomed, setMapZoomed] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { sender: 'Alex', text: 'Hi! Just picked up your drinks from Maju Roastery, heading up Maple St now.' },
  ]);

  const activeOrders = useMemo(
    () => orders.filter((o) => o.status !== 'completed' && o.status !== 'cancelled'),
    [orders]
  );

  const trackedOrder = useMemo(
    () =>
      orders.find((o) => o.id === activeOrderId) ??
      activeOrders[0] ??
      orders[0],
    [orders, activeOrderId, activeOrders]
  );

  const stageIndex = useMemo(() => {
    switch (trackedOrder.status) {
      case 'incoming':
        return 0;
      case 'prep':
        return 1;
      case 'delivery':
        return 2;
      case 'completed':
        return 3;
      default:
        return 2;
    }
  }, [trackedOrder.status]);

  const totalItemsCount = trackedOrder.items.reduce((acc, it) => acc + it.quantity, 0);

  const sendCourierMsg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const text = chatInput.trim();
    setChatMessages((prev) => [...prev, { sender: 'You', text }]);
    setChatInput('');
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        { sender: trackedOrder.courierName.split(' ')[0], text: 'Got it! See you in a few minutes.' },
      ]);
    }, 800);
  };

  return (
    <div className="flex flex-col w-full max-w-lg mx-auto px-gutter-mobile space-y-space-md pb-28">
      {/* Multi-active order switcher if more than 1 live order */}
      {activeOrders.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-2">
          {activeOrders.map((ord) => (
            <button
              key={ord.id}
              type="button"
              onClick={() => setActiveOrderId(ord.id)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 transition-colors cursor-pointer ${
                ord.id === trackedOrder.id
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container text-on-surface-variant'
              }`}
            >
              #{ord.id} · {ord.statusLabel}
            </button>
          ))}
        </div>
      )}

      {/* Top Live Header */}
      <div className="flex items-center justify-between pt-space-xs">
        <div>
          <div className="flex items-center gap-space-2xs">
            <span className="inline-block w-2 h-2 rounded-full bg-secondary-container animate-ping" />
            <span className="text-[11px] font-bold text-secondary tracking-wider uppercase">
              Live Delivery Tracking
            </span>
          </div>
          <h1 className="font-display text-[20px] leading-[28px] font-semibold text-primary tracking-tight tabular-nums">
            Order #{trackedOrder.id}
          </h1>
        </div>
        <div className="px-space-sm py-1 rounded-full bg-surface-container-highest text-primary text-[12px] font-semibold shadow-sm flex items-center gap-1">
          <span className="material-symbols-outlined text-[16px] text-secondary">timer</span>
          <span>Express</span>
        </div>
      </div>

      {/* ETA Card */}
      <div className="relative overflow-hidden rounded-2xl bg-surface-container-lowest p-space-md shadow-[0_8px_24px_rgba(62,39,35,0.06)]">
        <div className="flex items-start justify-between">
          <div className="space-y-space-2xs">
            <span className="text-[12px] font-semibold text-on-surface-variant">
              Estimated Arrival
            </span>
            <div className="flex items-baseline gap-space-xs">
              {trackedOrder.status === 'completed' ? (
                <span className="font-display text-[28px] text-tertiary font-bold">
                  Delivered!
                </span>
              ) : (
                <>
                  <span className="font-display text-[34px] leading-[42px] text-primary font-bold tabular-nums">
                    {trackedOrder.etaMins}
                  </span>
                  <span className="font-display text-[20px] text-secondary font-semibold">
                    mins away
                  </span>
                </>
              )}
            </div>
            <p className="text-[12px] text-on-surface-variant flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">schedule</span>
              Expected delivery at{' '}
              <strong className="text-on-surface font-semibold">{trackedOrder.etaLabel}</strong>
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-secondary-container">
            <span className="material-symbols-outlined text-[28px] animate-pulse">moped</span>
          </div>
        </div>

        <div className="mt-space-md">
          <div className="flex justify-between items-center mb-1.5 text-[11px] font-bold text-on-surface-variant">
            <span>Roastery</span>
            <span className="text-secondary font-semibold tabular-nums">
              {trackedOrder.statusLabel} ({trackedOrder.progressPercent}%)
            </span>
            <span>Your Doorstep</span>
          </div>
          <div className="h-2 w-full rounded-full bg-surface-container overflow-hidden p-0.5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-tertiary-fixed-dim via-secondary-container to-secondary transition-all duration-500"
              style={{ width: `${trackedOrder.progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Map Card */}
      <div className="relative rounded-2xl overflow-hidden bg-surface-container shadow-[0_4px_16px_rgba(62,39,35,0.08)]">
        <div
          className={`w-full h-44 transition-transform duration-500 ${
            mapZoomed ? 'scale-105' : 'scale-100'
          }`}
        >
          <SafeImage
            src={MAP_ROUTE_IMAGE_URL}
            alt="Live GPS delivery route map"
            className="w-full h-full object-cover"
            fallbackIcon="map"
            fallbackLabel="Valencia St & 19th St"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-black/10 pointer-events-none" />
        <div className="absolute top-3 left-3 bg-surface/95 backdrop-blur-md px-space-sm py-1 rounded-full shadow-md flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim" />
          <span className="text-[11px] font-bold text-primary">Live GPS Route</span>
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-on-primary">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-on-secondary shadow-md">
              <span className="material-symbols-outlined text-[18px]">near_me</span>
            </div>
            <div className="leading-tight">
              <p className="text-[12px] font-semibold text-white">
                {trackedOrder.courierLocation}
              </p>
              <p className="text-[12px] text-surface-variant">{trackedOrder.courierDistance}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setMapZoomed((z) => !z);
              showToast('Centered live courier GPS view');
            }}
            className="bg-surface/90 text-primary hover:bg-surface px-3 py-1.5 rounded-full text-[11px] font-semibold backdrop-blur shadow-sm transition-transform active:scale-95 cursor-pointer"
          >
            Recenter
          </button>
        </div>
      </div>

      {/* Order Progress Timeline */}
      <div className="rounded-2xl bg-surface-container-lowest p-space-md shadow-[0_4px_16px_rgba(62,39,35,0.04)] space-y-space-md">
        <h2 className="font-display text-[16px] font-semibold text-primary">Order Progress</h2>
        <div className="relative pl-7 space-y-space-md">
          <div className="absolute left-2.5 top-2 bottom-3 w-0.5 bg-surface-container-highest" />

          {[
            {
              title: 'Order Placed',
              time: '09:52 AM',
              desc: 'Received by Maju Cafe Roastery',
              icon: 'check',
            },
            {
              title: 'Preparing',
              time: '09:58 AM',
              desc: `${trackedOrder.baristaName} is brewing & plating your order`,
              icon: 'check',
            },
            {
              title: 'Out for Delivery',
              time: '10:06 AM',
              desc: `Courier ${trackedOrder.courierName.split(' ')[0]} is on the way on an electric scooter`,
              icon: 'local_shipping',
            },
            {
              title: 'Delivered',
              time: `Est. ${trackedOrder.etaLabel}`,
              desc: trackedOrder.courierNote || 'Will leave at doorstep as instructed',
              icon: 'home',
            },
          ].map((step, idx) => {
            const isDone = idx < stageIndex || (idx === 3 && stageIndex === 3);
            const isCurrent = idx === stageIndex && stageIndex < 3;
            const isFuture = idx > stageIndex;
            return (
              <div
                key={step.title}
                className={`relative flex items-start gap-3 ${isFuture ? 'opacity-60' : ''}`}
              >
                <div
                  className={`absolute -left-7 top-0.5 w-5 h-5 rounded-full flex items-center justify-center shadow-sm ${
                    isDone
                      ? 'bg-tertiary-container text-on-tertiary'
                      : isCurrent
                      ? 'bg-secondary-container text-on-secondary ring-4 ring-surface-variant'
                      : 'bg-surface-container text-on-surface-variant'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-[13px] ${
                      isCurrent ? 'animate-pulse' : ''
                    }`}
                  >
                    {isDone ? 'check' : step.icon}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3
                      className={`text-[14px] font-semibold flex items-center gap-1.5 ${
                        isCurrent
                          ? 'text-secondary font-bold'
                          : isDone
                          ? 'text-primary'
                          : 'text-on-surface-variant'
                      }`}
                    >
                      {step.title}
                      {isCurrent && (
                        <span className="px-2 py-0.5 rounded-full bg-secondary-container/15 text-secondary text-[11px] font-semibold">
                          Active
                        </span>
                      )}
                    </h3>
                    <span
                      className={`text-[11px] font-semibold ${
                        isCurrent ? 'text-secondary' : 'text-on-surface-variant'
                      }`}
                    >
                      {step.time}
                    </span>
                  </div>
                  <p className="text-[12px] text-on-surface-variant mt-0.5">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Courier Info Card */}
      <div className="rounded-2xl bg-surface-container-lowest p-space-md shadow-[0_4px_16px_rgba(62,39,35,0.04)] space-y-space-sm">
        <div className="flex items-center gap-space-sm">
          <div className="relative">
            <SafeImage
              src={COURIER_AVATAR_URL}
              alt={`${trackedOrder.courierName} headshot`}
              className="w-12 h-12 rounded-full object-cover shadow-md"
              fallbackIcon="person"
            />
            <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-tertiary-fixed-dim border-2 border-surface-container-lowest" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-display text-[16px] font-semibold text-primary truncate">
                {trackedOrder.courierName}
              </h3>
              <span className="inline-flex items-center gap-0.5 text-secondary text-[11px] font-semibold tabular-nums">
                <span className="material-symbols-outlined material-symbols-filled text-[14px]">
                  star
                </span>{' '}
                {trackedOrder.courierRating.toFixed(2)}
              </span>
            </div>
            <p className="text-[12px] text-on-surface-variant truncate">
              {trackedOrder.courierVehicle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-space-xs pt-space-xs">
          <a
            href="tel:5550192834"
            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-primary text-on-primary text-[12px] font-semibold hover:bg-primary-container active:scale-95 transition cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">call</span>
            <span>Call Courier</span>
          </a>
          <button
            type="button"
            onClick={() => setChatOpen(true)}
            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-surface-container-high text-primary text-[12px] font-semibold hover:bg-surface-variant active:scale-95 transition cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">chat</span>
            <span>Message</span>
          </button>
        </div>
      </div>

      {/* Collapsible Order Summary */}
      <div className="rounded-2xl bg-surface-container-lowest shadow-[0_4px_16px_rgba(62,39,35,0.04)] overflow-hidden">
        <button
          type="button"
          onClick={() => setSummaryOpen((v) => !v)}
          className="w-full p-space-md flex items-center justify-between text-left transition hover:bg-surface-container-low cursor-pointer"
        >
          <div className="flex items-center gap-space-xs">
            <div className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
            </div>
            <div>
              <h3 className="text-[14px] font-semibold text-primary">
                Order Summary ({totalItemsCount} items)
              </h3>
              <p className="text-[12px] text-on-surface-variant">
                Tap to inspect your freshly packed items
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-display text-[16px] text-primary font-bold tabular-nums">
              ${trackedOrder.total.toFixed(2)}
            </span>
            <span
              className={`material-symbols-outlined text-on-surface-variant transition-transform ${
                summaryOpen ? 'rotate-180' : ''
              }`}
            >
              expand_more
            </span>
          </div>
        </button>

        {summaryOpen && (
          <div className="px-space-md pb-space-md space-y-space-sm pt-space-2xs bg-surface-container-lowest">
            {trackedOrder.items.map((item, idx) => (
              <div key={`${item.name}-${idx}`} className="flex items-center justify-between py-1">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl overflow-hidden bg-surface-container shrink-0">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      fallbackLabel={item.name}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12px] text-primary font-semibold truncate">
                      {item.quantity}x {item.name}
                    </p>
                    <p className="text-[12px] text-on-surface-variant truncate">{item.notes}</p>
                  </div>
                </div>
                <span className="text-[12px] text-on-surface font-semibold tabular-nums ml-2">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
            <div className="pt-space-xs mt-space-xs space-y-1 text-on-surface-variant text-[12px]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-on-surface tabular-nums">
                  ${trackedOrder.subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Delivery &amp; Packaging</span>
                <span className="text-on-surface tabular-nums">
                  ${(trackedOrder.deliveryFee + trackedOrder.packagingFee).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between font-semibold text-primary pt-1">
                <span>Total Paid</span>
                <span className="tabular-nums">${trackedOrder.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="pt-space-xs pb-space-lg flex flex-col items-center gap-space-xs text-center">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => navigate('help-support')}
            className="inline-flex items-center gap-2 text-on-surface-variant hover:text-primary py-2 px-4 rounded-full bg-surface-container-low hover:bg-surface-container transition text-[12px] font-semibold active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px] text-secondary">
              headset_mic
            </span>
            <span>Need help with this delivery?</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setReviewTargetOrderId(trackedOrder.id);
              navigate('rate-review');
            }}
            className="inline-flex items-center gap-1.5 text-primary py-2 px-4 rounded-full bg-surface-container-high hover:bg-surface-variant transition text-[12px] font-semibold active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px] text-secondary">star</span>
            <span>Rate Experience</span>
          </button>
        </div>
        <p className="text-[12px] text-on-surface-variant">
          Maju Cafe Roastery • Guaranteed fresh within 25 mins
        </p>
      </div>

      {/* Courier Chat Modal */}
      {chatOpen && (
        <div className="fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
          <div className="w-full max-w-md bg-surface-container-lowest rounded-2xl p-5 shadow-2xl space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <SafeImage
                  src={COURIER_AVATAR_URL}
                  alt={trackedOrder.courierName}
                  className="w-9 h-9 rounded-full object-cover"
                />
                <div>
                  <p className="font-display text-[15px] font-semibold text-primary">
                    Chat with {trackedOrder.courierName}
                  </p>
                  <p className="text-[11px] text-secondary font-medium">Vespa E-Scooter</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <div className="max-h-52 overflow-y-auto space-y-2 p-3 rounded-xl bg-surface-container-low">
              {chatMessages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${
                    m.sender === 'You' ? 'items-end' : 'items-start'
                  }`}
                >
                  <span className="text-[10px] text-on-surface-variant mb-0.5">{m.sender}</span>
                  <div
                    className={`px-3 py-2 rounded-xl text-[13px] max-w-[85%] ${
                      m.sender === 'You'
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-lowest text-on-surface shadow-xs'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={sendCourierMsg} className="flex items-center gap-2">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Message courier..."
                className="flex-1 px-3.5 py-2.5 rounded-full bg-surface-container-low text-[13px] text-on-surface focus:outline-none"
              />
              <button
                type="submit"
                className="w-10 h-10 rounded-full bg-secondary text-on-secondary flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">send</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
