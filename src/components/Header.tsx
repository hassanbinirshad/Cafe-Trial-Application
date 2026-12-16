import React, { useEffect, useRef, useState } from 'react';
import { useCafe } from '../context/CafeContext';
import { MAJU_LOGO_URL } from '../data/seedData';
import { AppRoute } from '../types/maju';
import { SafeImage } from './SafeImage';

const ROUTE_TITLES: Record<AppRoute, { label: string; isBackHeader: boolean }> = {
  'home-menu': { label: 'Home Menu', isBackHeader: false },
  cart: { label: 'Cart Checkout', isBackHeader: true },
  checkout: { label: 'Cart Checkout', isBackHeader: true },
  'order-confirmation': { label: 'Orders Tracking', isBackHeader: false },
  'orders-tracking': { label: 'Orders Tracking', isBackHeader: false },
  'order-history': { label: 'Order History', isBackHeader: false },
  'rate-review': { label: 'Orders Tracking', isBackHeader: false },
  'help-support': { label: 'Help Support', isBackHeader: false },
  auth: { label: 'Sign In', isBackHeader: true },
  'admin-dashboard': { label: 'Admin Dashboard', isBackHeader: true },
  'admin-menu': { label: 'Menu Management', isBackHeader: true },
  'admin-orders': { label: 'Order Management', isBackHeader: true },
};

export function Header() {
  const { route, navigate, goBack, cart, user, showToast } = useCafe();
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const meta = ROUTE_TITLES[route];
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const isAdminRoute = route.startsWith('admin-');

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) {
      document.addEventListener('mousedown', handleOutside);
    }
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [menuOpen]);

  if (route === 'auth') {
    return null;
  }

  return (
    <header className="fixed top-0 w-full z-50 pt-safe bg-surface/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(62,39,35,0.04)]">
      <div className="h-16 px-gutter-mobile max-w-5xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-space-xs min-w-0">
          {meta.isBackHeader && (
            <button
              aria-label="Go back"
              onClick={goBack}
              className="w-11 h-11 -ml-1 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[24px]">arrow_back</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => navigate(isAdminRoute ? 'admin-dashboard' : 'home-menu')}
            className="flex items-center gap-space-xs text-left cursor-pointer shrink-0"
          >
            <SafeImage
              src={MAJU_LOGO_URL}
              alt="Maju Cafe Logo"
              className="h-8 w-8 rounded-full object-contain shrink-0"
            />
            {meta.isBackHeader ? (
              <h1 className="text-[18px] leading-[24px] font-semibold text-primary tracking-tight truncate max-w-[170px] sm:max-w-none">
                {meta.label}
              </h1>
            ) : (
              <span className="text-[18px] leading-[24px] font-semibold text-primary tracking-tight whitespace-nowrap">
                Maju Cafe
              </span>
            )}
          </button>
        </div>

        {/* Desktop quick navigation links */}
        {!isAdminRoute ? (
          <nav className="hidden md:flex items-center gap-6 text-[14px] font-medium text-on-surface-variant">
            <button
              type="button"
              onClick={() => navigate('home-menu')}
              className={`whitespace-nowrap cursor-pointer transition-colors ${
                route === 'home-menu' ? 'text-secondary font-semibold' : 'hover:text-primary'
              }`}
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => navigate('orders-tracking')}
              className={`whitespace-nowrap cursor-pointer transition-colors ${
                route === 'orders-tracking' || route === 'order-confirmation'
                  ? 'text-secondary font-semibold'
                  : 'hover:text-primary'
              }`}
            >
              Live Orders
            </button>
            <button
              type="button"
              onClick={() => navigate('order-history')}
              className={`whitespace-nowrap cursor-pointer transition-colors ${
                route === 'order-history' ? 'text-secondary font-semibold' : 'hover:text-primary'
              }`}
            >
              History
            </button>
            <button
              type="button"
              onClick={() => navigate('help-support')}
              className={`whitespace-nowrap cursor-pointer transition-colors ${
                route === 'help-support' ? 'text-secondary font-semibold' : 'hover:text-primary'
              }`}
            >
              Support
            </button>
            <button
              type="button"
              onClick={() => navigate('admin-dashboard')}
              className="whitespace-nowrap cursor-pointer text-primary hover:text-secondary transition-colors font-semibold"
            >
              Admin Portal
            </button>
          </nav>
        ) : (
          <nav className="hidden md:flex items-center gap-6 text-[14px] font-medium text-on-surface-variant">
            <button
              type="button"
              onClick={() => navigate('admin-dashboard')}
              className={`whitespace-nowrap cursor-pointer transition-colors ${
                route === 'admin-dashboard' ? 'text-secondary font-semibold' : 'hover:text-primary'
              }`}
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => navigate('admin-menu')}
              className={`whitespace-nowrap cursor-pointer transition-colors ${
                route === 'admin-menu' ? 'text-secondary font-semibold' : 'hover:text-primary'
              }`}
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => navigate('admin-orders')}
              className={`whitespace-nowrap cursor-pointer transition-colors ${
                route === 'admin-orders' ? 'text-secondary font-semibold' : 'hover:text-primary'
              }`}
            >
              Orders
            </button>
            <button
              type="button"
              onClick={() => navigate('home-menu')}
              className="whitespace-nowrap cursor-pointer text-primary hover:text-secondary transition-colors font-semibold"
            >
              Customer View
            </button>
          </nav>
        )}

        <div className="flex items-center gap-space-xs shrink-0" ref={dropdownRef}>
          {!meta.isBackHeader && (
            <span className="text-[12px] font-semibold text-on-surface-variant hidden sm:inline md:hidden">
              {meta.label}
            </span>
          )}

          {!isAdminRoute && route !== 'cart' && route !== 'checkout' && (
            <button
              aria-label="Cart"
              onClick={() => navigate('cart')}
              className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors relative cursor-pointer"
            >
              <span className="material-symbols-outlined text-[22px]">shopping_bag</span>
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-secondary text-on-secondary text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          )}

          <div className="relative">
            <button
              type="button"
              aria-label="Account and Workspace Switcher"
              onClick={() => setMenuOpen((o) => !o)}
              className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors cursor-pointer"
            >
              <SafeImage
                src={user.avatar}
                alt={`${user.name} Profile`}
                className="w-8 h-8 rounded-full object-cover shadow-[0_2px_8px_rgba(62,39,35,0.08)]"
                fallbackIcon="person"
              />
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-surface-container-lowest shadow-[0_12px_32px_rgba(39,19,16,0.16)] border border-outline-variant/30 p-2 z-50">
                <div className="px-3 py-2.5 border-b border-outline-variant/25">
                  <p className="text-[14px] font-semibold text-primary truncate">{user.name}</p>
                  <p className="text-[12px] text-on-surface-variant truncate">
                    {user.beans} Maju Beans · {user.tier}
                  </p>
                </div>

                <div className="py-1 space-y-0.5">
                  <p className="px-3 pt-1.5 pb-1 text-[11px] font-bold uppercase tracking-wider text-outline">
                    Customer Experience
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      navigate('home-menu');
                      setMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px] text-secondary">
                      local_cafe
                    </span>
                    <span>Menu &amp; Browse</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      navigate('cart');
                      setMenuOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-secondary">
                        shopping_bag
                      </span>
                      <span>Your Cart</span>
                    </span>
                    <span className="text-[11px] font-semibold text-secondary tabular-nums">
                      {cartCount} items
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      navigate('rate-review');
                      setMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px] text-secondary">star</span>
                    <span>Rate &amp; Review</span>
                  </button>
                </div>

                <div className="py-1 border-t border-outline-variant/25 space-y-0.5">
                  <p className="px-3 pt-1.5 pb-1 text-[11px] font-bold uppercase tracking-wider text-outline">
                    Roastery Admin
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      navigate('admin-dashboard');
                      setMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px] text-primary">
                      dashboard
                    </span>
                    <span>Admin Dashboard</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      navigate('admin-menu');
                      setMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px] text-primary">
                      restaurant_menu
                    </span>
                    <span>Menu Management</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      navigate('admin-orders');
                      setMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px] text-primary">
                      receipt_long
                    </span>
                    <span>Order Management</span>
                  </button>
                </div>

                <div className="pt-1 border-t border-outline-variant/25">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      navigate('auth');
                      showToast('Switched to Sign In / Rewards account view');
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-semibold text-secondary hover:bg-surface-container-low transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">login</span>
                    <span>Sign In / Switch Account</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
