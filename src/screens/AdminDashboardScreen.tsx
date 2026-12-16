import React, { useEffect, useMemo, useState } from 'react';
import { useCafe } from '../context/CafeContext';
import { PRIORITY_ORDER_IMAGE_URL, SEASONAL_HERO_IMAGE_URL } from '../data/seedData';
import { SafeImage } from '../components/SafeImage';

type AdminSubTab = 'overview' | 'reports' | 'staff';

const ROASTING_BATCHES = [
  {
    batch: 'Batch #FR-204',
    origin: 'Ethiopia Yirgacheffe Washed',
    roast: 'Light-Medium · 11m 40s',
    yieldKg: '18.5 kg',
    notes: 'Bergamot, jasmine, blood orange',
  },
  {
    batch: 'Batch #FR-205',
    origin: 'Colombia Huila Honey',
    roast: 'Medium · 12m 15s',
    yieldKg: '22.0 kg',
    notes: 'Caramel, toasted hazelnut, cocoa',
  },
  {
    batch: 'Batch #FR-206',
    origin: 'Sumatra Mandheling',
    roast: 'Espresso Dark · 13m 05s',
    yieldKg: '15.0 kg',
    notes: 'Dark chocolate, cardamom spice',
  },
];

const STAFF_MEMBERS = [
  { name: 'Maya Lin', role: 'Lead Barista & Shift Lead', station: 'Espresso Bar 1', status: 'On Floor' },
  { name: 'Leo Rivera', role: 'Head Roaster & Espresso Tech', station: 'Roastery Drum', status: 'On Floor' },
  { name: 'Alex Miller', role: 'Lead Express Courier', station: 'Vespa Fleet #1', status: 'En Route' },
  { name: 'Marcus Vance', role: 'Express Moto Courier', station: 'Moto Fleet #2', status: 'Ready' },
];

export function AdminDashboardScreen() {
  const {
    navigate,
    orders,
    storePaused,
    toggleStorePaused,
    priorityOrderDispatched,
    dispatchPriorityOrder,
    addMenuItem,
    showToast,
  } = useCafe();

  const [activeSubTab, setActiveSubTab] = useState<AdminSubTab>('overview');
  const [countdownSeconds, setCountdownSeconds] = useState(228);
  const [newSpecialOpen, setNewSpecialOpen] = useState(false);
  const [roastingLogOpen, setRoastingLogOpen] = useState(false);

  const [specialName, setSpecialName] = useState('Spiced Honey Cortado');
  const [specialDesc, setSpecialDesc] = useState(
    'Double ristretto, raw wildflower honey, cinnamon dust & steamed oat microfoam.'
  );
  const [specialPrice, setSpecialPrice] = useState('5.75');

  useEffect(() => {
    if (priorityOrderDispatched) return;
    const timer = setInterval(() => {
      setCountdownSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [priorityOrderDispatched]);

  const countdownLabel = useMemo(() => {
    const mins = Math.floor(countdownSeconds / 60);
    const secs = countdownSeconds % 60;
    return `${mins}m ${secs < 10 ? '0' : ''}${secs}s left`;
  }, [countdownSeconds]);

  const metrics = useMemo(() => {
    const extraRevenue = orders
      .filter((o) => !['MAJU-89421', 'MAJU-89429', 'MAJU-89418', 'MAJU-86102', 'MAJU-79340'].includes(o.id))
      .reduce((sum, o) => sum + o.total, 0);
    const prepCount = orders.filter((o) => o.status === 'incoming' || o.status === 'prep').length;
    const transitCount = orders.filter((o) => o.status === 'delivery').length;
    const completedExtra = orders.filter(
      (o) => o.status === 'completed' && !['MAJU-86102', 'MAJU-79340'].includes(o.id)
    ).length;

    return {
      revenue: 2845.5 + extraRevenue,
      activeTotal: 15 + prepCount + transitCount,
      prepCount: 3 + prepCount,
      transitCount: 12 + transitCount,
      deliveredCount: 142 + completedExtra,
    };
  }, [orders]);

  const handleCreateSpecial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!specialName.trim()) return;
    addMenuItem({
      sku: `#S0${Math.floor(2 + Math.random() * 7)}`,
      name: specialName.trim(),
      description: specialDesc.trim(),
      price: Number(specialPrice) || 5.75,
      rating: 4.9,
      category: 'beverages',
      adminCategory: 'seasonal',
      badge: 'Seasonal Special',
      badgeVariant: 'secondary',
      image: SEASONAL_HERO_IMAGE_URL,
      imageAlt: specialName.trim(),
      inStock: true,
      soldThisWeek: 1,
      soldUnit: 'Staff Pick',
      modifiedAt: 'Added just now',
      defaultNotes: 'Seasonal Roast',
    });
    setNewSpecialOpen(false);
  };

  return (
    <div className="flex flex-col w-full max-w-5xl mx-auto pb-16">
      {/* Storefront & Accepting Orders Bar */}
      <div className="px-gutter-mobile pt-space-sm pb-space-xs flex flex-col gap-space-2xs">
        <div className="flex items-center justify-between gap-space-xs">
          <div className="flex items-center gap-space-2xs min-w-0">
            <span className="material-symbols-outlined text-secondary text-[20px]">
              storefront
            </span>
            <span className="text-[12px] font-semibold text-on-surface-variant truncate">
              Maju Roastery Admin • Franklin Ave Branch
            </span>
          </div>
          <button
            type="button"
            onClick={toggleStorePaused}
            className={`flex items-center gap-1.5 px-space-xs py-1 rounded-full shrink-0 shadow-sm transition-all duration-300 cursor-pointer ${
              storePaused
                ? 'bg-error-container text-on-error-container'
                : 'bg-tertiary-container text-on-tertiary-container'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                storePaused ? 'bg-error animate-pulse' : 'bg-tertiary-fixed-dim animate-ping'
              }`}
            />
            <span className="text-[11px] font-bold">
              {storePaused ? 'Orders Paused (15m)' : 'Accepting Orders'}
            </span>
          </button>
        </div>
      </div>

      {/* Admin Navigation Tab Pills */}
      <div className="w-full overflow-x-auto px-gutter-mobile py-space-xs no-scrollbar flex items-center gap-space-xs">
        <button
          type="button"
          onClick={() => setActiveSubTab('overview')}
          className={`px-space-md py-space-xs rounded-full text-[12px] font-semibold shrink-0 shadow-sm flex items-center gap-1.5 cursor-pointer transition-colors ${
            activeSubTab === 'overview'
              ? 'bg-primary text-on-primary'
              : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">dashboard</span>
          <span>Dashboard</span>
        </button>
        <button
          type="button"
          onClick={() => navigate('admin-menu')}
          className="px-space-md py-space-xs rounded-full bg-surface-container text-on-surface-variant text-[12px] font-semibold shrink-0 hover:bg-surface-container-high transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">restaurant_menu</span>
          <span>Menu Management</span>
        </button>
        <button
          type="button"
          onClick={() => navigate('admin-orders')}
          className="px-space-md py-space-xs rounded-full bg-surface-container text-on-surface-variant text-[12px] font-semibold shrink-0 hover:bg-surface-container-high transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">receipt_long</span>
          <span>Order Management</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab('reports')}
          className={`px-space-md py-space-xs rounded-full text-[12px] font-semibold shrink-0 transition-colors flex items-center gap-1.5 cursor-pointer ${
            activeSubTab === 'reports'
              ? 'bg-primary text-on-primary shadow-sm'
              : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">analytics</span>
          <span>Reports &amp; Analytics</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab('staff')}
          className={`px-space-md py-space-xs rounded-full text-[12px] font-semibold shrink-0 transition-colors flex items-center gap-1.5 cursor-pointer ${
            activeSubTab === 'staff'
              ? 'bg-primary text-on-primary shadow-sm'
              : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">badge</span>
          <span>Staff Management</span>
        </button>
      </div>

      {activeSubTab === 'overview' && (
        <div className="px-gutter-mobile py-space-sm flex flex-col gap-space-md">
          {/* KPI Grid (2 cols mobile, 4 cols lg) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-space-sm">
            {/* Revenue Card */}
            <div className="p-space-md rounded-2xl bg-surface-container-lowest shadow-[0_2px_12px_rgba(62,39,35,0.06)] flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-on-surface-variant">
                  Today's Revenue
                </span>
                <span className="p-1.5 rounded-full bg-surface-container-high text-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]">payments</span>
                </span>
              </div>
              <div className="mt-space-xs">
                <div className="font-display text-[20px] font-semibold text-primary tracking-tight tabular-nums">
                  ${metrics.revenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <span className="material-symbols-outlined text-[16px] text-tertiary-container">
                    trending_up
                  </span>
                  <span className="text-[11px] font-bold text-on-tertiary-container">+14.2%</span>
                  <span className="text-[12px] text-on-surface-variant">vs yday</span>
                </div>
              </div>
              <div className="w-full h-7 mt-space-xs">
                <svg className="w-full h-full stroke-secondary fill-none" preserveAspectRatio="none" viewBox="0 0 120 28">
                  <path
                    d="M0 24 Q 15 22, 30 14 T 60 16 T 90 6 T 120 2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                  />
                  <path
                    className="fill-secondary/10 stroke-none"
                    d="M0 24 Q 15 22, 30 14 T 60 16 T 90 6 T 120 2 L 120 28 L 0 28 Z"
                  />
                </svg>
              </div>
            </div>

            {/* Active Orders Card */}
            <div className="p-space-md rounded-2xl bg-surface-container-lowest shadow-[0_2px_12px_rgba(62,39,35,0.06)] flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-on-surface-variant">
                  Active Orders
                </span>
                <span className="p-1.5 rounded-full bg-surface-container-high text-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]">skillet</span>
                </span>
              </div>
              <div className="mt-space-xs">
                <div className="font-display text-[20px] font-semibold text-primary tracking-tight tabular-nums">
                  {metrics.activeTotal}{' '}
                  <span className="text-[12px] font-semibold text-on-surface-variant">in flow</span>
                </div>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[11px] font-bold tabular-nums">
                    {metrics.prepCount} prep
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-[11px] font-bold tabular-nums">
                    {metrics.transitCount} transit
                  </span>
                </div>
              </div>
              <div className="w-full bg-surface-container-high rounded-full h-2 mt-space-sm overflow-hidden flex">
                <div className="bg-secondary-container h-full rounded-full" style={{ width: '28%' }} />
                <div className="bg-secondary h-full rounded-full ml-1" style={{ width: '72%' }} />
              </div>
            </div>

            {/* Delivered Today Card */}
            <div className="p-space-md rounded-2xl bg-surface-container-lowest shadow-[0_2px_12px_rgba(62,39,35,0.06)] flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-on-surface-variant">
                  Delivered Today
                </span>
                <span className="p-1.5 rounded-full bg-surface-container-high text-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]">check_circle</span>
                </span>
              </div>
              <div className="mt-space-xs">
                <div className="font-display text-[20px] font-semibold text-primary tracking-tight tabular-nums">
                  {metrics.deliveredCount}{' '}
                  <span className="text-[12px] font-normal text-on-surface-variant">orders</span>
                </div>
                <div className="flex items-center gap-1 mt-1 text-on-tertiary-container text-[11px] font-bold">
                  <span className="material-symbols-outlined text-[16px]">verified</span>
                  <span>99.2% on-time</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-[11px] font-bold text-on-surface-variant mt-space-xs tabular-nums">
                <span>Goal: 150</span>
                <span className="text-[12px] text-secondary">
                  {Math.min(100, Math.round((metrics.deliveredCount / 150) * 100))}%
                </span>
              </div>
            </div>

            {/* Avg Delivery Card */}
            <div className="p-space-md rounded-2xl bg-surface-container-lowest shadow-[0_2px_12px_rgba(62,39,35,0.06)] flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-on-surface-variant">
                  Avg Delivery
                </span>
                <span className="p-1.5 rounded-full bg-surface-container-high text-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]">moped</span>
                </span>
              </div>
              <div className="mt-space-xs">
                <div className="font-display text-[20px] font-semibold text-primary tracking-tight tabular-nums">
                  19.4 <span className="text-[12px] font-semibold text-on-surface-variant">mins</span>
                </div>
                <div className="flex items-center gap-1 mt-1 text-on-tertiary-container text-[11px] font-bold">
                  <span className="material-symbols-outlined text-[16px]">arrow_downward</span>
                  <span>-2.1m faster</span>
                </div>
              </div>
              <div className="flex items-center gap-1 text-[11px] font-bold text-on-surface-variant mt-space-xs">
                <span className="material-symbols-outlined text-[16px] text-tertiary-container">
                  bolt
                </span>
                <span>Rush speed peak</span>
              </div>
            </div>
          </div>

          {/* Priority Order + Shortcuts 2-col on lg */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-md">
            {/* Next Priority Order */}
            <div className="p-space-md rounded-2xl bg-surface-container-lowest shadow-[0_8px_24px_rgba(62,39,35,0.08)] flex flex-col justify-between gap-space-sm relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-xs">
                  <div className="w-2.5 h-2.5 rounded-full bg-secondary-container animate-pulse" />
                  <h2 className="font-display text-[16px] font-semibold text-primary">
                    Next Priority Order
                  </h2>
                </div>
                <span className="px-space-xs py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[11px] font-bold">
                  #MAJU-89428
                </span>
              </div>

              <div className="flex gap-space-md items-center bg-surface-container-low p-space-sm rounded-xl">
                <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 shadow-sm">
                  <SafeImage
                    src={PRIORITY_ORDER_IMAGE_URL}
                    alt="Steaming oat flat white and sliced avocado sourdough"
                    className="w-full h-full object-cover"
                    fallbackLabel="Order"
                  />
                </div>
                <div className="flex flex-col min-w-0 flex-1">
                  <div className="font-display text-[16px] font-semibold text-primary truncate">
                    2x Oat Latte, 1x Avo Sourdough
                  </div>
                  <div className="flex items-center gap-space-xs mt-0.5">
                    <span className="text-[11px] font-bold text-on-surface-variant">
                      Table / Takeout #14
                    </span>
                    <span className="w-1 h-1 rounded-full bg-outline-variant" />
                    <span className="text-[11px] font-bold text-secondary flex items-center gap-0.5 tabular-nums">
                      <span className="material-symbols-outlined text-[14px]">timer</span>
                      <span>
                        {priorityOrderDispatched ? 'Ready for pickup' : countdownLabel}
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-space-xs">
                <button
                  type="button"
                  onClick={dispatchPriorityOrder}
                  className={`flex-1 py-2.5 px-space-md rounded-full text-[12px] font-semibold transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer ${
                    priorityOrderDispatched
                      ? 'bg-tertiary-container text-on-tertiary-container'
                      : 'bg-primary text-on-primary hover:bg-primary-container'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {priorityOrderDispatched ? 'done_all' : 'check'}
                  </span>
                  <span>
                    {priorityOrderDispatched ? 'Dispatched to Counter' : 'Mark as Ready'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    showToast('Bell chimed at Barista Bar 1 & Oven Station')
                  }
                  title="Expedite Kitchen Bell"
                  className="p-2.5 rounded-full bg-surface-container text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    notifications_active
                  </span>
                </button>
              </div>
            </div>

            {/* Kitchen & Operations Shortcuts */}
            <div className="flex flex-col gap-space-xs justify-center">
              <h3 className="text-[14px] font-semibold text-primary px-space-2xs">
                Kitchen &amp; Operations Shortcuts
              </h3>
              <div className="grid grid-cols-3 gap-space-xs">
                <button
                  type="button"
                  onClick={() => setNewSpecialOpen(true)}
                  className="flex flex-col items-center justify-center text-center p-space-sm rounded-2xl bg-surface-container-lowest shadow-[0_2px_8px_rgba(62,39,35,0.04)] hover:bg-surface-container-low transition-colors cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-secondary mb-1">
                    <span className="material-symbols-outlined text-[20px]">add_circle</span>
                  </div>
                  <span className="text-[11px] text-primary font-semibold">New Special</span>
                  <span className="text-[12px] text-on-surface-variant mt-0.5">+ Seasonal</span>
                </button>

                <button
                  type="button"
                  onClick={toggleStorePaused}
                  className="flex flex-col items-center justify-center text-center p-space-sm rounded-2xl bg-surface-container-lowest shadow-[0_2px_8px_rgba(62,39,35,0.04)] hover:bg-surface-container-low transition-colors cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed-variant mb-1">
                    <span className="material-symbols-outlined text-[20px]">
                      {storePaused ? 'play_circle' : 'pause_circle'}
                    </span>
                  </div>
                  <span className="text-[11px] text-primary font-semibold">
                    {storePaused ? 'Resume' : 'Pause Orders'}
                  </span>
                  <span className="text-[12px] text-on-surface-variant mt-0.5">
                    {storePaused ? 'Resume Now' : 'Snooze 15m'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setRoastingLogOpen(true)}
                  className="flex flex-col items-center justify-center text-center p-space-sm rounded-2xl bg-surface-container-lowest shadow-[0_2px_8px_rgba(62,39,35,0.04)] hover:bg-surface-container-low transition-colors cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-secondary mb-1">
                    <span className="material-symbols-outlined text-[20px]">coffee_maker</span>
                  </div>
                  <span className="text-[11px] text-primary font-semibold">Roasting Log</span>
                  <span className="text-[12px] text-on-surface-variant mt-0.5">Daily batch</span>
                </button>
              </div>
            </div>
          </div>

          {/* Live Activity Feed */}
          <div className="flex flex-col gap-space-xs mt-space-xs pb-space-lg">
            <div className="flex items-center justify-between px-space-2xs">
              <h3 className="font-display text-[16px] font-semibold text-primary">
                Live Activity Feed
              </h3>
              <button
                type="button"
                onClick={() => navigate('admin-orders')}
                className="text-[11px] text-secondary font-semibold hover:underline cursor-pointer"
              >
                Open Live Queue →
              </button>
            </div>

            <div className="flex flex-col gap-space-xs">
              {orders.slice(0, 4).map((ord) => {
                const summary = ord.items.map((i) => `${i.quantity}x ${i.name}`).join(', ');
                return (
                  <button
                    key={ord.id}
                    type="button"
                    onClick={() => navigate('admin-orders')}
                    className="w-full text-left p-space-md rounded-2xl bg-surface-container-lowest shadow-[0_2px_8px_rgba(62,39,35,0.04)] hover:shadow-md transition-shadow flex items-center justify-between gap-space-sm cursor-pointer"
                  >
                    <div className="flex items-center gap-space-sm min-w-0">
                      <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary shrink-0">
                        <span className="material-symbols-outlined text-[20px]">
                          {ord.status === 'delivery'
                            ? 'delivery_dining'
                            : ord.status === 'incoming'
                            ? 'shopping_bag'
                            : 'local_cafe'}
                        </span>
                      </div>
                      <div className="flex flex-col min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[12px] text-primary truncate font-bold">
                            #{ord.id}
                          </span>
                          <span className="text-[12px] text-on-surface-variant">
                            {ord.createdAtLabel}
                          </span>
                        </div>
                        <p className="text-[12px] text-on-surface truncate">{summary}</p>
                      </div>
                    </div>

                    <span
                      className={`px-space-xs py-1 rounded-full text-[11px] font-bold shrink-0 flex items-center gap-1 ${
                        ord.status === 'incoming'
                          ? 'bg-surface-container-highest text-on-secondary-container'
                          : ord.status === 'prep'
                          ? 'bg-secondary-fixed text-on-secondary-fixed'
                          : ord.status === 'delivery'
                          ? 'bg-surface-container text-on-surface-variant'
                          : 'bg-tertiary-fixed text-on-tertiary-fixed-variant'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          ord.status === 'prep'
                            ? 'bg-secondary-container animate-ping'
                            : 'bg-secondary'
                        }`}
                      />
                      {ord.status === 'prep'
                        ? 'Brewing'
                        : ord.status === 'delivery'
                        ? 'Dispatched'
                        : ord.status === 'incoming'
                        ? 'New'
                        : 'Delivered'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Reports & Analytics Sub-view */}
      {activeSubTab === 'reports' && (
        <div className="px-gutter-mobile py-space-sm space-y-space-md">
          <div className="p-space-md rounded-2xl bg-surface-container-lowest shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-[18px] font-semibold text-primary">
                  Weekly Roastery Performance
                </h2>
                <p className="text-[12px] text-on-surface-variant">
                  Top sellers &amp; hourly espresso bar volume
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[11px] font-bold">
                +18.4% WoW
              </span>
            </div>

            <div className="space-y-3">
              {[
                { name: 'Velvet Caramel Macchiato', sold: 184, pct: 92, rev: '$1,012.00' },
                { name: 'Cinnamon Pecan Swirl', sold: 130, pct: 74, rev: '$617.50' },
                { name: 'Cardamom Orange Cold Brew', sold: 112, pct: 66, rev: '$644.00' },
                { name: 'Matcha Pistachio Latte', sold: 96, pct: 58, rev: '$600.00' },
              ].map((row) => (
                <div key={row.name} className="space-y-1">
                  <div className="flex justify-between text-[13px] font-medium">
                    <span className="text-primary">{row.name}</span>
                    <span className="text-on-surface-variant tabular-nums">
                      {row.sold} sold · <strong className="text-primary">{row.rev}</strong>
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-surface-container overflow-hidden">
                    <div
                      className="h-full rounded-full bg-secondary-container"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Staff Management Sub-view */}
      {activeSubTab === 'staff' && (
        <div className="px-gutter-mobile py-space-sm space-y-space-sm">
          <h2 className="font-display text-[18px] font-semibold text-primary">
            Franklin Ave Shift Roster
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
            {STAFF_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="p-space-md rounded-2xl bg-surface-container-lowest shadow-sm flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary font-bold shrink-0">
                    {member.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-[15px] font-semibold text-primary truncate">
                      {member.name}
                    </p>
                    <p className="text-[12px] text-on-surface-variant truncate">
                      {member.role} · {member.station}
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[11px] font-bold shrink-0">
                  {member.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* New Special Modal */}
      {newSpecialOpen && (
        <div className="fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateSpecial}
            className="w-full max-w-md bg-surface-container-lowest rounded-2xl p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-[18px] font-semibold text-primary">
                Launch Seasonal Special
              </h3>
              <button
                type="button"
                onClick={() => setNewSpecialOpen(false)}
                className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
            <div className="space-y-1">
              <label className="text-[12px] font-semibold text-on-surface-variant">
                Special Name
              </label>
              <input
                value={specialName}
                onChange={(e) => setSpecialName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low text-[14px] text-on-surface focus:outline-none"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-[12px] font-semibold text-on-surface-variant">
                Tasting Notes
              </label>
              <textarea
                value={specialDesc}
                onChange={(e) => setSpecialDesc(e.target.value)}
                rows={2}
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low text-[14px] text-on-surface focus:outline-none resize-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[12px] font-semibold text-on-surface-variant">
                Price ($)
              </label>
              <input
                type="number"
                step="0.25"
                value={specialPrice}
                onChange={(e) => setSpecialPrice(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low text-[14px] text-on-surface focus:outline-none tabular-nums"
              />
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setNewSpecialOpen(false)}
                className="flex-1 py-2.5 rounded-full bg-surface-container text-primary text-[13px] font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-full bg-secondary text-on-secondary text-[13px] font-semibold cursor-pointer"
              >
                Publish Special
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Roasting Log Modal */}
      {roastingLogOpen && (
        <div className="fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-surface-container-lowest rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-[18px] font-semibold text-primary">
                  Franklin Ave Roasting Log
                </h3>
                <p className="text-[12px] text-on-surface-variant">
                  Today's Single-Origin Drum Batches
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRoastingLogOpen(false)}
                className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {ROASTING_BATCHES.map((b) => (
                <div
                  key={b.batch}
                  className="p-3 rounded-xl bg-surface-container-low space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-bold text-secondary">{b.batch}</span>
                    <span className="text-[12px] font-semibold text-primary tabular-nums">
                      {b.yieldKg}
                    </span>
                  </div>
                  <p className="font-display text-[14px] font-semibold text-primary">{b.origin}</p>
                  <p className="text-[12px] text-on-surface-variant">
                    {b.roast} · {b.notes}
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setRoastingLogOpen(false)}
              className="w-full py-2.5 rounded-full bg-primary text-on-primary text-[13px] font-semibold cursor-pointer"
            >
              Close Log
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
