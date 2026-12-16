import React, { useMemo, useState } from 'react';
import { useCafe } from '../context/CafeContext';
import { SEASONAL_HERO_IMAGE_URL } from '../data/seedData';
import { AdminMenuCategory, MenuCategory, MenuItem } from '../types/maju';
import { SafeImage } from '../components/SafeImage';

const ADMIN_CATEGORIES: Array<{ id: 'all' | AdminMenuCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'coffee', label: 'Coffee' },
  { id: 'tea', label: 'Tea' },
  { id: 'pastries', label: 'Pastries' },
  { id: 'brunch', label: 'Brunch' },
  { id: 'seasonal', label: 'Seasonal' },
];

export function AdminMenuScreen() {
  const {
    menuItems,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    toggleItemStock,
    enableAllStock,
    rushMode,
    toggleRushMode,
    orders,
  } = useCafe();

  const [selectedCat, setSelectedCat] = useState<'all' | AdminMenuCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [creatingNew, setCreatingNew] = useState(false);

  const [formName, setFormName] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formPrice, setFormPrice] = useState('5.50');
  const [formSku, setFormSku] = useState('#M01');
  const [formAdminCat, setFormAdminCat] = useState<AdminMenuCategory>('coffee');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      const matchesCat = selectedCat === 'all' || item.adminCategory === selectedCat;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [menuItems, selectedCat, searchQuery]);

  const inStockCount = useMemo(
    () => menuItems.filter((m) => m.inStock).length,
    [menuItems]
  );
  const stockAlertsCount = menuItems.length - inStockCount;

  const openAddModal = () => {
    setEditingItem(null);
    setCreatingNew(true);
    setFormName('');
    setFormDesc('');
    setFormPrice('5.75');
    setFormSku(`#M${Math.floor(10 + Math.random() * 89)}`);
    setFormAdminCat('coffee');
  };

  const openEditModal = (item: MenuItem) => {
    setCreatingNew(false);
    setEditingItem(item);
    setFormName(item.name);
    setFormDesc(item.description);
    setFormPrice(item.price.toFixed(2));
    setFormSku(item.sku);
    setFormAdminCat(item.adminCategory);
  };

  const mapAdminCatToStoreCat = (adminCat: AdminMenuCategory): MenuCategory => {
    switch (adminCat) {
      case 'coffee':
      case 'tea':
      case 'seasonal':
        return 'beverages';
      case 'pastries':
        return 'pastries';
      case 'brunch':
        return 'meals';
    }
  };

  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;
    const price = Math.max(0.5, Number(formPrice) || 5.5);

    if (editingItem) {
      updateMenuItem(editingItem.id, {
        name: formName.trim(),
        description: formDesc.trim() || editingItem.description,
        price,
        sku: formSku.trim() || editingItem.sku,
        adminCategory: formAdminCat,
        category: mapAdminCatToStoreCat(formAdminCat),
        modifiedAt: 'Modified just now',
      });
      setEditingItem(null);
    } else if (creatingNew) {
      addMenuItem({
        sku: formSku.trim() || '#M11',
        name: formName.trim(),
        description:
          formDesc.trim() || 'Handcrafted artisanal roast prepared fresh to order.',
        price,
        rating: 4.9,
        category: mapAdminCatToStoreCat(formAdminCat),
        adminCategory: formAdminCat,
        badge: formAdminCat === 'seasonal' ? 'Seasonal Special' : 'New',
        badgeVariant: 'secondary',
        image: SEASONAL_HERO_IMAGE_URL,
        imageAlt: formName.trim(),
        inStock: true,
        soldThisWeek: 0,
        soldUnit: 'sold this week',
        modifiedAt: 'Created just now',
        defaultNotes: 'House Standard',
      });
      setCreatingNew(false);
    }
  };

  return (
    <div className="flex flex-col w-full max-w-5xl mx-auto pb-28">
      {/* Admin Breadcrumb & Summary Bar */}
      <div className="px-gutter-mobile pt-3 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-space-2xs min-w-0">
          <span className="text-[12px] font-semibold text-on-surface-variant flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">storefront</span>
            Admin
          </span>
          <span className="text-outline-variant text-[12px]">/</span>
          <span className="text-[14px] font-semibold text-primary truncate">
            Menu Management
          </span>
        </div>
        <div className="flex items-center gap-1 bg-surface-container px-2.5 py-1 rounded-full shadow-sm shrink-0">
          <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim animate-pulse" />
          <span className="text-[11px] text-on-surface font-semibold">Live Kitchen Feed</span>
        </div>
      </div>

      {/* Operational Metrics Pill Bar */}
      <div className="px-gutter-mobile pt-1 pb-3">
        <div className="grid grid-cols-3 gap-2 bg-surface-container-low p-2.5 rounded-2xl shadow-sm">
          <div className="bg-surface-container-lowest p-2.5 rounded-xl flex flex-col justify-between">
            <span className="text-[11px] font-bold text-on-surface-variant">Active Items</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="font-display text-[20px] font-semibold text-primary tabular-nums">
                {inStockCount}
              </span>
              <span className="text-[11px] text-tertiary-fixed-dim font-bold">●</span>
            </div>
          </div>
          <div className="bg-surface-container-lowest p-2.5 rounded-xl flex flex-col justify-between">
            <span className="text-[11px] font-bold text-on-surface-variant">Stock Alerts</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="font-display text-[20px] text-secondary font-bold tabular-nums">
                {stockAlertsCount}
              </span>
              <span className="text-[11px] font-bold text-secondary">
                {stockAlertsCount > 0 ? 'Low' : 'OK'}
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest p-2.5 rounded-xl flex flex-col justify-between">
            <span className="text-[11px] font-bold text-on-surface-variant">Today's Orders</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="font-display text-[20px] font-semibold text-primary tabular-nums">
                {337 + orders.length}
              </span>
              <span className="material-symbols-outlined text-[14px] text-tertiary-fixed-dim">
                trending_up
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Search & Primary Action Row */}
      <div className="px-gutter-mobile flex flex-col gap-2.5 pb-2">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px] pointer-events-none">
              search
            </span>
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-surface-container-low text-on-surface placeholder:text-on-surface-variant text-[14px] focus:outline-none focus:bg-surface-container-lowest shadow-sm transition-all"
              placeholder="Search items, ingredients, notes..."
              type="text"
            />
          </div>
          <button
            type="button"
            aria-label="Add new menu item"
            onClick={openAddModal}
            className="h-11 px-4 rounded-full bg-primary text-on-primary text-[14px] font-semibold flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-transform shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">add</span>
            <span>Add Item</span>
          </button>
        </div>

        {/* Category Filter Horizontal Scroll */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {ADMIN_CATEGORIES.map((cat) => {
            const active = selectedCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`px-4 py-1.5 rounded-full text-[12px] font-semibold shadow-sm whitespace-nowrap active:scale-95 transition-transform cursor-pointer ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                {cat.id === 'all' ? `All (${menuItems.length})` : cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Inventory Listing Container */}
      <div className="px-gutter-mobile grid grid-cols-1 lg:grid-cols-2 gap-3 pt-2">
        {filteredItems.map((item) => {
          const isOut = !item.inStock;
          const catLabel =
            item.adminCategory === 'seasonal'
              ? 'Seasonal Special'
              : item.adminCategory.charAt(0).toUpperCase() + item.adminCategory.slice(1);

          return (
            <div
              key={item.id}
              className={`bg-surface-container-lowest rounded-2xl p-3.5 shadow-[0_2px_12px_rgba(62,39,35,0.06)] flex flex-col gap-3 transition-all ${
                isOut ? 'opacity-90' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="relative w-[72px] h-[72px] rounded-xl overflow-hidden shrink-0 bg-surface-container">
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    className={`w-full h-full object-cover ${isOut ? 'grayscale-[35%]' : ''}`}
                    fallbackLabel={item.sku}
                  />
                  {isOut ? (
                    <div className="absolute inset-0 bg-primary/40 flex items-center justify-center">
                      <span className="material-symbols-outlined text-on-primary text-[22px]">
                        do_not_disturb_on
                      </span>
                    </div>
                  ) : (
                    <span
                      className={`absolute bottom-1 left-1 px-1.5 py-0.5 rounded-md text-[10px] font-bold shadow-xs ${
                        item.adminCategory === 'seasonal'
                          ? 'bg-secondary-container text-on-secondary'
                          : 'bg-surface-container-lowest/90 text-primary'
                      }`}
                    >
                      {item.adminCategory === 'seasonal' ? 'NEW' : item.sku}
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <h2
                      className={`font-display text-[16px] font-semibold truncate ${
                        isOut ? 'text-on-surface line-through opacity-80' : 'text-primary'
                      }`}
                    >
                      {item.name}
                    </h2>
                    <span
                      className={`font-display text-[18px] font-semibold shrink-0 tabular-nums ${
                        isOut ? 'text-on-surface opacity-80' : 'text-primary'
                      }`}
                    >
                      ${item.price.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        item.adminCategory === 'seasonal'
                          ? 'bg-surface-container-high text-secondary'
                          : 'bg-surface-container text-on-surface-variant'
                      }`}
                    >
                      {catLabel}
                    </span>

                    {isOut ? (
                      <span className="bg-error-container text-on-error-container text-[11px] px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-error" />
                        Out of Stock
                      </span>
                    ) : (
                      <span className="text-[12px] text-on-surface-variant flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px] text-tertiary-fixed-dim">
                          local_cafe
                        </span>
                        {item.soldThisWeek} {item.soldUnit}
                      </span>
                    )}
                  </div>

                  <div
                    className={`flex items-center justify-between mt-2.5 px-2.5 py-1.5 rounded-lg ${
                      isOut ? 'bg-error-container/30' : 'bg-surface-container-low/50'
                    }`}
                  >
                    <span
                      className={`text-[12px] font-medium flex items-center gap-1.5 ${
                        isOut ? 'text-error' : 'text-on-surface font-semibold'
                      }`}
                    >
                      {isOut ? (
                        <span className="material-symbols-outlined text-[16px]">warning</span>
                      ) : (
                        <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim" />
                      )}
                      {isOut ? 'Unavailable for orders' : 'In Stock'}
                    </span>

                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        checked={item.inStock}
                        onChange={() => toggleItemStock(item.id)}
                        className="sr-only peer"
                        type="checkbox"
                      />
                      <div className="w-11 h-6 bg-surface-variant rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary-container" />
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span
                  className={`text-[11px] font-semibold ${
                    isOut
                      ? 'text-error'
                      : item.adminCategory === 'seasonal'
                      ? 'text-secondary'
                      : 'text-on-surface-variant'
                  }`}
                >
                  {isOut && item.missingIngredient ? item.missingIngredient : item.modifiedAt}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEditModal(item)}
                    className="h-8 px-3 rounded-full bg-surface-container text-on-surface text-[12px] font-semibold flex items-center gap-1 active:scale-95 transition-transform cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]">edit</span>
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${item.name}`}
                    onClick={() => deleteMenuItem(item.id)}
                    className="h-8 w-8 rounded-full bg-surface-container text-error flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]">delete</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Batch Stock Management Floating Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-surface-bright/95 backdrop-blur-md p-3 pb-safe shadow-[0_-4px_24px_rgba(62,39,35,0.12)]">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-9 h-9 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary shrink-0">
              <span className="material-symbols-outlined text-[20px]">tune</span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[12px] text-primary font-bold truncate">
                Batch Stock Control
              </span>
              <span className="text-[12px] text-on-surface-variant truncate tabular-nums">
                {inStockCount} of {menuItems.length} menu items in stock
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={enableAllStock}
              className="h-9 px-3 rounded-full bg-surface-container-high text-on-secondary-container text-[12px] font-semibold active:scale-95 transition-transform cursor-pointer"
            >
              All In-Stock
            </button>
            <button
              type="button"
              onClick={toggleRushMode}
              className={`h-9 px-3.5 rounded-full text-[12px] font-semibold flex items-center gap-1 active:scale-95 transition-transform cursor-pointer ${
                rushMode ? 'bg-secondary text-on-secondary' : 'bg-primary text-on-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">
                {rushMode ? 'play_arrow' : 'pause'}
              </span>
              <span>{rushMode ? 'Resume Orders' : 'Rush Mode'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Add / Edit Item Modal */}
      {(creatingNew || editingItem) && (
        <div className="fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveModal}
            className="w-full max-w-md bg-surface-container-lowest rounded-2xl p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-[18px] font-semibold text-primary">
                {editingItem ? `Edit ${editingItem.name}` : 'Add New Menu Item'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setEditingItem(null);
                  setCreatingNew(false);
                }}
                className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <div className="space-y-1">
              <label className="text-[12px] font-semibold text-on-surface-variant">
                Item Name
              </label>
              <input
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="e.g. Honey Lavender Cold Brew"
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low text-[14px] text-on-surface focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[12px] font-semibold text-on-surface-variant">
                  Price ($)
                </label>
                <input
                  type="number"
                  step="0.25"
                  min="0.5"
                  value={formPrice}
                  onChange={(e) => setFormPrice(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low text-[14px] text-on-surface focus:outline-none tabular-nums"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[12px] font-semibold text-on-surface-variant">SKU</label>
                <input
                  value={formSku}
                  onChange={(e) => setFormSku(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low text-[14px] text-on-surface focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[12px] font-semibold text-on-surface-variant">Category</label>
              <select
                value={formAdminCat}
                onChange={(e) => setFormAdminCat(e.target.value as AdminMenuCategory)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low text-[14px] text-on-surface focus:outline-none"
              >
                <option value="coffee">Coffee</option>
                <option value="tea">Tea</option>
                <option value="pastries">Pastries</option>
                <option value="brunch">Brunch</option>
                <option value="seasonal">Seasonal</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[12px] font-semibold text-on-surface-variant">
                Description
              </label>
              <textarea
                rows={2}
                value={formDesc}
                onChange={(e) => setFormDesc(e.target.value)}
                placeholder="Notes, milk options, or origin..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low text-[14px] text-on-surface focus:outline-none resize-none"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setEditingItem(null);
                  setCreatingNew(false);
                }}
                className="flex-1 py-2.5 rounded-full bg-surface-container text-primary text-[13px] font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-full bg-primary text-on-primary text-[13px] font-semibold cursor-pointer"
              >
                {editingItem ? 'Save Changes' : 'Create Item'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
