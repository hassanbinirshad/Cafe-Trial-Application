import React from 'react';
import { useCafe } from '../context/CafeContext';
import { AppRoute } from '../types/maju';

const CUSTOMER_TABS: Array<{ route: AppRoute; icon: string; label: string }> = [
  { route: 'home-menu', icon: 'local_cafe', label: 'Menu' },
  { route: 'orders-tracking', icon: 'moped', label: 'Orders' },
  { route: 'order-history', icon: 'receipt_long', label: 'History' },
  { route: 'help-support', icon: 'support_agent', label: 'Help' },
];

export function BottomNav() {
  const { route, navigate } = useCafe();

  const hiddenRoutes: AppRoute[] = [
    'cart',
    'checkout',
    'auth',
    'admin-dashboard',
    'admin-menu',
    'admin-orders',
  ];

  if (hiddenRoutes.includes(route)) {
    return null;
  }

  return (
    <nav className="fixed bottom-0 w-full z-50 pb-safe bg-surface/85 backdrop-blur-xl shadow-[0_-2px_12px_rgba(62,39,35,0.06)] md:hidden">
      <div className="flex items-center justify-around h-16 px-gutter-mobile max-w-lg mx-auto">
        {CUSTOMER_TABS.map((tab) => {
          const isActive =
            route === tab.route ||
            (tab.route === 'orders-tracking' &&
              (route === 'order-confirmation' || route === 'rate-review'));
          return (
            <button
              key={tab.route}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => navigate(tab.route)}
              className={`flex flex-col items-center justify-center w-14 h-12 transition-colors cursor-pointer ${
                isActive ? 'text-secondary' : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[24px] ${
                  isActive ? 'material-symbols-filled' : ''
                }`}
              >
                {tab.icon}
              </span>
              <span className="text-[11px] leading-[14px] font-bold tracking-[0.03em] mt-space-2xs">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
