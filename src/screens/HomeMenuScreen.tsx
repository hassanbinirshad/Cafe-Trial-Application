import React, { useMemo, useState } from 'react';
import { useCafe } from '../context/CafeContext';
import { SEASONAL_HERO_IMAGE_URL } from '../data/seedData';
import { MenuCategory, MenuItem } from '../types/maju';
import { SafeImage } from '../components/SafeImage';

const CATEGORIES: Array<{ id: 'all' | MenuCategory; label: string; icon: string }> = [
  { id: 'all', label: 'All', icon: 'apps' },
  { id: 'beverages', label: 'Coffee & Tea', icon: 'coffee' },
  { id: 'pastries', label: 'Snacks & Pastries', icon: 'bakery_dining' },
  { id: 'meals', label: 'Meals & Bowls', icon: 'lunch_dining' },
  { id: 'desserts', label: 'Desserts', icon: 'icecream' },
];

export function HomeMenuScreen() {
  const {
    user,
    updateUser,
    menuItems,
    cart,
    addToCart,
    navigate,
    applyPromo,
    storePaused,
    showToast,
  } = useCafe();

  const [selectedCategory, setSelectedCategory] = useState<'all' | MenuCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'rating'>('featured');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [draftAddress, setDraftAddress] = useState(user.addressLine);
  const [draftLabel, setDraftLabel] = useState(user.addressLabel);

  const visibleItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = menuItems.filter((item) => {
      if (item.isSeasonal && selectedCategory === 'all' && !q) {
        return false; // seasonal hero showcases Cardamom Orange Cold Brew cleanly; searchable/filterable otherwise
      }
      const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      const matchesStock = !inStockOnly || item.inStock;
      return matchesCat && matchesQuery && matchesStock;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [menuItems, selectedCategory, searchQuery, inStockOnly, sortBy]);

  const seasonalItem = useMemo(
    () => menuItems.find((m) => m.id === 'maju-cardamom-cold-brew') ?? menuItems[0],
    [menuItems]
  );

  const cartStats = useMemo(() => {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return { count, total };
  }, [cart]);

  const handleAdd = (item: MenuItem) => {
    addToCart(item);
    setRecentlyAddedId(item.id);
    setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === item.id ? null : prev));
    }, 1100);
  };

  const handleOrderSeasonal = () => {
    if (seasonalItem) {
      addToCart(seasonalItem);
      applyPromo('MAJU20');
      showToast('Added Cardamom Orange Cold Brew & applied MAJU20!');
    }
  };

  const saveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftAddress.trim()) return;
    updateUser({
      addressLine: draftAddress.trim(),
      addressLabel: draftLabel.trim() || draftAddress.trim().slice(0, 18),
    });
    setAddressModalOpen(false);
    showToast('Delivery address updated');
  };

  const getBadgeStyle = (variant?: MenuItem['badgeVariant']) => {
    switch (variant) {
      case 'tertiary':
        return 'bg-tertiary-container text-tertiary-fixed';
      case 'container':
        return 'bg-secondary-container text-on-secondary-container';
      case 'variant':
        return 'bg-surface-variant text-on-surface';
      default:
        return 'bg-secondary text-on-secondary';
    }
  };

  const firstName = user.name.split(' ')[0] || 'Sarah';

  return (
    <div className="flex flex-col w-full max-w-5xl mx-auto pb-28">
      {storePaused && (
        <div className="mx-gutter-mobile mt-2 px-4 py-2.5 rounded-xl bg-error-container text-on-error-container flex items-center justify-between text-[13px] font-medium">
          <span className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">pause_circle</span>
            Roastery is temporarily pausing new rush orders (15m). You can still build your cart!
          </span>
        </div>
      )}

      {/* Greeting & Search Header */}
      <section className="px-gutter-mobile pt-space-xs pb-space-sm">
        <div className="flex items-center justify-between gap-space-xs mb-space-xs">
          <div className="min-w-0">
            <p className="font-display text-[20px] leading-[28px] font-semibold text-primary tracking-tight truncate">
              Good morning, {firstName}! ☕
            </p>
            <p className="text-[12px] leading-[18px] text-on-surface-variant">
              What are you brewing today?
            </p>
          </div>
          <button
            type="button"
            aria-label="Change delivery address"
            onClick={() => {
              setDraftAddress(user.addressLine);
              setDraftLabel(user.addressLabel);
              setAddressModalOpen(true);
            }}
            className="flex items-center gap-space-2xs px-space-sm py-1.5 rounded-full bg-surface-container-high text-on-surface hover:bg-surface-variant transition-colors shrink-0 shadow-sm cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px] text-secondary">location_on</span>
            <div className="flex flex-col text-left">
              <span className="text-[11px] leading-[14px] font-semibold text-primary truncate max-w-[130px]">
                {user.addressLabel}
              </span>
              <span className="text-[10px] text-secondary font-medium leading-none">
                {user.deliveryTime}
              </span>
            </div>
            <span className="material-symbols-outlined text-[16px] text-outline">expand_more</span>
          </button>
        </div>

        {/* Search Input */}
        <div className="relative w-full mt-space-xs">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-[20px] pointer-events-none">
            search
          </span>
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface-container-low pl-10 pr-12 py-2.5 rounded-full text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container transition-all"
            placeholder="Search craft coffee, pastries, artisan toasts..."
            type="text"
          />
          <button
            type="button"
            aria-label="Filter menu"
            onClick={() => setShowFilterMenu((prev) => !prev)}
            className={`absolute right-3 top-1/2 -translate-y-1/2 transition-colors p-1 rounded-full cursor-pointer ${
              showFilterMenu || inStockOnly || sortBy !== 'featured'
                ? 'text-secondary bg-surface-container-high'
                : 'text-outline hover:text-primary'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">tune</span>
          </button>
        </div>

        {showFilterMenu && (
          <div className="mt-2 p-3 rounded-2xl bg-surface-container-lowest shadow-sm flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2 text-[12px] font-medium text-primary cursor-pointer">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="accent-secondary w-4 h-4 rounded"
              />
              <span>In stock only</span>
            </label>
            <div className="flex items-center gap-1.5">
              {(
                [
                  { id: 'featured', label: 'Featured' },
                  { id: 'rating', label: 'Top Rated' },
                  { id: 'price-asc', label: 'Price: Low-High' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSortBy(opt.id)}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                    sortBy === opt.id
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Seasonal Hero Card */}
      <section className="px-gutter-mobile py-space-xs">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary-container to-secondary p-space-md text-on-primary shadow-[0_8px_24px_rgba(62,39,35,0.18)]">
          <div className="absolute -right-6 -bottom-6 w-36 h-36 rounded-full bg-secondary-container/30 blur-2xl pointer-events-none" />
          <div className="flex items-center justify-between gap-space-sm relative z-10">
            <div className="flex-1 pr-1 min-w-0">
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary text-on-secondary text-[11px] font-bold mb-space-2xs uppercase tracking-wider">
                <span className="material-symbols-outlined text-[13px]">local_fire_department</span>
                <span>Seasonal Special</span>
              </div>
              <h2 className="font-display text-[20px] sm:text-[24px] leading-tight font-bold text-on-primary">
                Cardamom Orange Cold Brew
              </h2>
              <p className="text-[12px] sm:text-[13px] text-surface-container-high/90 mt-1 line-clamp-2">
                Steeped 18h with citrus peel &amp; green cardamom cream.
              </p>
              <div className="mt-space-sm flex flex-wrap items-center gap-space-xs">
                <button
                  type="button"
                  onClick={() => {
                    applyPromo('MAJU20');
                  }}
                  className="text-[14px] bg-surface-bright/20 backdrop-blur-md px-2.5 py-1 rounded-lg text-surface-bright font-mono tracking-wide font-semibold hover:bg-surface-bright/30 transition-colors cursor-pointer"
                >
                  MAJU20
                </button>
                <span className="text-[11px] font-bold text-secondary-fixed-dim">Save 20%</span>
                <button
                  type="button"
                  onClick={handleOrderSeasonal}
                  className="ml-auto px-4 py-1.5 rounded-full bg-secondary text-on-secondary text-[12px] font-semibold shadow-md active:scale-95 hover:bg-secondary-container transition-all cursor-pointer"
                >
                  Order Now
                </button>
              </div>
            </div>
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden shrink-0 shadow-inner bg-primary-container">
              <SafeImage
                src={SEASONAL_HERO_IMAGE_URL}
                alt="Artisanal glass cup of Cardamom Orange Cold Brew iced coffee with dehydrated blood orange slice"
                className="w-full h-full object-cover object-center"
                fallbackLabel="Cold Brew"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter Horizontal Scroll */}
      <section className="sticky top-16 z-30 bg-surface/95 backdrop-blur-md pt-space-xs pb-space-xs px-gutter-mobile shadow-[0_4px_12px_rgba(62,39,35,0.03)]">
        <div className="flex items-center gap-space-xs overflow-x-auto py-1 no-scrollbar text-nowrap">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-[12px] font-semibold transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
                  active
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Menu Products Grid */}
      <section className="px-gutter-mobile py-space-sm mb-8">
        <div className="flex items-center justify-between mb-space-sm">
          <span className="font-display text-[16px] font-semibold text-primary">
            Signature Handcrafted Menu
          </span>
          <span className="text-[11px] font-bold text-secondary tabular-nums">
            {visibleItems.length} Curated Items
          </span>
        </div>

        {visibleItems.length === 0 ? (
          <div className="bg-surface-container-lowest rounded-2xl p-8 text-center shadow-sm">
            <span className="material-symbols-outlined text-[36px] text-secondary mb-2">
              coffee_maker
            </span>
            <p className="font-display text-[16px] font-semibold text-primary">
              No brews or bites match your filter
            </p>
            <p className="text-[13px] text-on-surface-variant mt-1">
              Try clearing your search or switching categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setInStockOnly(false);
              }}
              className="mt-4 px-4 py-2 rounded-full bg-primary text-on-primary text-[12px] font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-space-sm">
            {visibleItems.map((item) => {
              const isAdded = recentlyAddedId === item.id;
              return (
                <div
                  key={item.id}
                  className={`group bg-surface-container-lowest rounded-2xl p-space-sm shadow-[0_2px_12px_rgba(62,39,35,0.06)] hover:shadow-[0_6px_20px_rgba(62,39,35,0.1)] transition-all flex flex-col justify-between relative overflow-hidden ${
                    !item.inStock ? 'opacity-80' : ''
                  }`}
                >
                  <div>
                    <div className="relative w-full h-36 sm:h-40 rounded-xl overflow-hidden mb-space-sm bg-surface-container">
                      <SafeImage
                        src={item.image}
                        alt={item.imageAlt}
                        className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                          !item.inStock ? 'grayscale-[45%]' : ''
                        }`}
                        fallbackLabel={item.name}
                      />
                      {item.badge && (
                        <div className="absolute top-2 left-2 flex gap-1">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider shadow-sm ${getBadgeStyle(
                              item.badgeVariant
                            )}`}
                          >
                            {item.inStock ? item.badge : 'Sold Out'}
                          </span>
                        </div>
                      )}
                      <div className="absolute top-2 right-2 flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm text-on-surface text-[11px] shadow-sm">
                        <span className="material-symbols-outlined material-symbols-filled text-[13px] text-secondary">
                          star
                        </span>
                        <span className="font-bold tabular-nums">{item.rating.toFixed(1)}</span>
                      </div>
                    </div>
                    <h3 className="font-display text-[16px] font-semibold text-primary leading-tight">
                      {item.name}
                    </h3>
                    <p className="text-[12px] leading-[18px] text-on-surface-variant mt-1 line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-space-sm pt-space-xs flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-outline block">Price</span>
                      <span className="font-display text-[18px] text-primary font-bold tabular-nums">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>

                    {item.inStock ? (
                      <button
                        type="button"
                        onClick={() => handleAdd(item)}
                        className={`flex items-center gap-1 px-3.5 py-2 rounded-full text-[12px] font-semibold active:scale-95 transition-all shadow-sm cursor-pointer ${
                          isAdded
                            ? 'bg-tertiary-container text-tertiary-fixed'
                            : 'bg-primary text-on-primary hover:bg-primary-container'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[16px]">
                          {isAdded ? 'check' : 'add'}
                        </span>
                        <span>{isAdded ? 'Added' : 'Add'}</span>
                      </button>
                    ) : (
                      <span className="px-3 py-1.5 rounded-full bg-error-container text-on-error-container text-[11px] font-semibold">
                        Out of Stock
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Persistent Floating Cart Capsule */}
      {cartStats.count > 0 && (
        <div className="fixed bottom-20 md:bottom-6 left-0 right-0 px-gutter-mobile z-40 max-w-[500px] mx-auto pointer-events-none">
          <button
            type="button"
            onClick={() => navigate('cart')}
            className="w-full pointer-events-auto bg-primary text-on-primary rounded-full px-space-md py-3 shadow-[0_12px_32px_rgba(39,19,16,0.28)] flex items-center justify-between transition-transform duration-200 hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-on-secondary">
                <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
              </div>
              <div className="text-left">
                <span className="text-[12px] font-bold text-on-primary tabular-nums">
                  {cartStats.count} item{cartStats.count > 1 ? 's' : ''}
                </span>
                <span className="text-outline-variant mx-1.5">•</span>
                <span className="text-[12px] font-semibold text-secondary-fixed-dim tabular-nums">
                  ${cartStats.total.toFixed(2)}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-surface-bright text-[12px] font-semibold">
              <span>View Cart</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </div>
          </button>
        </div>
      )}

      {/* Delivery Address Edit Modal */}
      {addressModalOpen && (
        <div className="fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={saveAddress}
            className="w-full max-w-md bg-surface-container-lowest rounded-2xl p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-[18px] font-semibold text-primary">
                Delivery Address
              </h3>
              <button
                type="button"
                onClick={() => setAddressModalOpen(false)}
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
            <div className="space-y-1">
              <label className="text-[12px] font-semibold text-on-surface-variant">
                Short Label
              </label>
              <input
                value={draftLabel}
                onChange={(e) => setDraftLabel(e.target.value)}
                placeholder="e.g. 14 Maple St, 4B"
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low text-[14px] text-on-surface focus:outline-none focus:bg-surface-container"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[12px] font-semibold text-on-surface-variant">
                Full Street Address
              </label>
              <input
                value={draftAddress}
                onChange={(e) => setDraftAddress(e.target.value)}
                placeholder="14 Maple St, Apt 4B, Brooklyn, NY 11201"
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low text-[14px] text-on-surface focus:outline-none focus:bg-surface-container"
              />
            </div>
            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setAddressModalOpen(false)}
                className="flex-1 py-2.5 rounded-full bg-surface-container text-primary text-[13px] font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-full bg-primary text-on-primary text-[13px] font-semibold cursor-pointer"
              >
                Save Address
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
