import React, { useMemo, useState } from 'react';
import { useCafe } from '../context/CafeContext';
import { OrderStatus } from '../types/maju';

type OrderFilterTab = 'all' | 'incoming' | 'prep' | 'delivery' | 'completed';

export function AdminOrdersScreen() {
  const { orders, updateOrderStatus, cancelOrder, showToast } = useCafe();

  const [activeTab, setActiveTab] = useState<OrderFilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedMaps, setExpandedMaps] = useState<Record<string, boolean>>({});
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);

  const counts = useMemo(() => {
    return {
      all: orders.length,
      incoming: orders.filter((o) => o.status === 'incoming').length,
      prep: orders.filter((o) => o.status === 'prep').length,
      delivery: orders.filter((o) => o.status === 'delivery').length,
      completed: orders.filter((o) => o.status === 'completed').length,
    };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((ord) => {
      const matchesTab = activeTab === 'all' || ord.status === activeTab;
      const matchesSearch =
        !q ||
        ord.id.toLowerCase().includes(q) ||
        ord.customerName.toLowerCase().includes(q);
      return matchesTab && matchesSearch;
    });
  }, [orders, activeTab, searchQuery]);

  const activeTotal = counts.incoming + counts.prep + counts.delivery;

  const getBadgeStyle = (status: OrderStatus) => {
    switch (status) {
      case 'incoming':
        return {
          bg: 'bg-surface-container-high text-secondary',
          dot: 'bg-secondary animate-pulse',
          label: 'Incoming',
        };
      case 'prep':
        return {
          bg: 'bg-secondary-fixed text-on-secondary-fixed-variant font-semibold',
          dot: 'bg-secondary',
          label: 'Preparing / Ready',
        };
      case 'delivery':
        return {
          bg: 'bg-tertiary-fixed text-tertiary-container font-bold',
          dot: 'bg-on-tertiary-container',
          label: 'Out for Delivery',
        };
      default:
        return {
          bg: 'bg-surface-container text-on-surface-variant',
          dot: 'bg-outline',
          label: 'Completed',
        };
    }
  };

  return (
    <div className="flex flex-col w-full max-w-5xl mx-auto pb-16">
      {/* Top Summary & Control Deck */}
      <div className="px-gutter-mobile pt-space-md pb-space-sm flex flex-col gap-space-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider">
              Kitchen &amp; Floor Ops
            </p>
            <h2 className="font-display text-[20px] font-semibold text-primary">Live Orders</h2>
          </div>
          <div className="flex items-center gap-space-xs bg-surface-container px-space-sm py-1.5 rounded-full shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-container opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary" />
            </span>
            <span className="text-[12px] text-secondary font-bold tabular-nums">
              {15 + activeTotal} Active Orders
            </span>
          </div>
        </div>

        {/* Live Performance Metric Cards */}
        <div className="grid grid-cols-3 gap-space-xs mt-space-2xs">
          <div className="bg-surface-container-lowest p-space-sm rounded-xl shadow-sm flex flex-col">
            <span className="text-[11px] font-bold text-on-surface-variant">Avg Prep</span>
            <span className="font-display text-[16px] font-semibold text-primary mt-0.5 tabular-nums">
              8.4 <span className="text-[12px] font-normal text-on-surface-variant">min</span>
            </span>
          </div>
          <div className="bg-surface-container-lowest p-space-sm rounded-xl shadow-sm flex flex-col">
            <span className="text-[11px] font-bold text-on-surface-variant">Courier ETA</span>
            <span className="font-display text-[16px] font-semibold text-secondary mt-0.5 tabular-nums">
              14 <span className="text-[12px] font-normal text-on-surface-variant">min</span>
            </span>
          </div>
          <div className="bg-surface-container-lowest p-space-sm rounded-xl shadow-sm flex flex-col">
            <span className="text-[11px] font-bold text-on-surface-variant">Rush Level</span>
            <span className="font-display text-[16px] font-semibold text-on-secondary-container mt-0.5 flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px] text-secondary">
                local_fire_department
              </span>
              High
            </span>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative w-full mt-space-2xs">
          <div className="absolute inset-y-0 left-0 pl-space-sm flex items-center pointer-events-none text-on-surface-variant">
            <span className="material-symbols-outlined text-[20px]">search</span>
          </div>
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface-container-low pl-10 pr-10 py-2.5 rounded-full text-[14px] text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:bg-surface-container-lowest shadow-sm transition-all"
            placeholder="Search Order # or Customer..."
            type="text"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-on-surface-variant hover:text-primary cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          )}
        </div>

        {/* Status Tabs */}
        <div className="flex items-center gap-space-xs overflow-x-auto no-scrollbar py-1 mt-1">
          {(
            [
              { id: 'all', label: `All (${counts.all})` },
              { id: 'incoming', label: `Incoming (${counts.incoming})` },
              { id: 'prep', label: `Preparing (${counts.prep})` },
              { id: 'delivery', label: `Out for Delivery (${counts.delivery})` },
              { id: 'completed', label: `Completed (${140 + counts.completed})` },
            ] as Array<{ id: OrderFilterTab; label: string }>
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 px-space-sm py-1.5 rounded-full text-[12px] font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Queue Card Stream */}
      <div className="px-gutter-mobile grid grid-cols-1 lg:grid-cols-2 gap-space-md mt-space-2xs">
        {filteredOrders.length === 0 ? (
          <div className="lg:col-span-2 flex flex-col items-center justify-center py-space-3xl px-space-lg text-center bg-surface-container-lowest rounded-2xl shadow-sm">
            <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant mb-space-sm">
              <span className="material-symbols-outlined text-[32px] text-secondary">
                coffee_maker
              </span>
            </div>
            <h3 className="font-display text-[16px] text-primary font-bold">No orders found</h3>
            <p className="text-[12px] text-on-surface-variant mt-1 max-w-xs">
              There are no live tickets matching your current filter. Incoming tickets will appear
              automatically.
            </p>
          </div>
        ) : (
          filteredOrders.map((ord) => {
            const badge = getBadgeStyle(ord.status);
            const totalItems = ord.items.reduce((acc, i) => acc + i.quantity, 0);
            const isMapShown = !!expandedMaps[ord.id];

            return (
              <div
                key={ord.id}
                className="bg-surface-container-lowest rounded-2xl p-space-md shadow-[0_2px_12px_rgba(62,39,35,0.06)] flex flex-col justify-between gap-space-sm transition-all"
              >
                <div className="flex flex-col gap-space-sm">
                  {/* Card Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-[16px] font-semibold text-primary tracking-tight">
                          #{ord.id}
                        </span>
                        <span className="text-[11px] text-on-surface-variant font-normal">
                          • {ord.createdAtLabel}
                        </span>
                      </div>
                      <span className="text-[14px] text-primary font-semibold mt-0.5">
                        {ord.customerName}
                      </span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${badge.bg}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${badge.dot}`} />
                      {badge.label}
                    </span>
                  </div>

                  {/* Order Details & Meta */}
                  <div className="bg-surface-container-low rounded-xl p-space-sm flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-on-surface-variant tabular-nums">
                        {totalItems} item{totalItems !== 1 ? 's' : ''} •{' '}
                        {ord.fulfillmentMode === 'delivery' ? 'Priority Delivery' : 'Takeaway Stand'}
                      </span>
                      <span className="font-display text-[16px] text-primary font-bold tabular-nums">
                        ${ord.total.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-on-surface-variant text-[12px]">
                      <span className="material-symbols-outlined text-[16px] text-secondary">
                        {ord.fulfillmentMode === 'delivery' ? 'pin_drop' : 'shopping_bag'}
                      </span>
                      <span className="truncate">{ord.customerAddress}</span>
                    </div>

                    {ord.status === 'delivery' && (
                      <div className="bg-surface-container-lowest p-2 rounded-lg flex items-center justify-between mt-1 shadow-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-surface-container flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined text-[16px]">moped</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[11px] font-bold text-primary">
                              {ord.courierName}
                            </span>
                            <span className="text-[10px] text-on-surface-variant">
                              Scooter • {ord.etaMins} min away
                            </span>
                          </div>
                        </div>
                        <a
                          href="tel:5550192"
                          title="Contact courier"
                          className="p-1.5 bg-surface-container-low hover:bg-surface-container rounded-full text-secondary transition-colors"
                        >
                          <span className="material-symbols-outlined text-[16px]">call</span>
                        </a>
                      </div>
                    )}

                    {/* Line Items */}
                    <div className="pt-1 mt-1 flex flex-col gap-1">
                      {ord.items.map((line, i) => (
                        <div
                          key={`${line.name}-${i}`}
                          className="flex items-center justify-between text-on-surface text-[12px]"
                        >
                          <span className="flex items-center gap-1.5 truncate">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary/40 shrink-0" />
                            <span className="truncate">
                              {line.quantity}x {line.name}
                            </span>
                          </span>
                          <span className="text-on-surface-variant shrink-0 ml-2 truncate max-w-[130px]">
                            {line.notes}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Footer */}
                <div>
                  {ord.status === 'incoming' && (
                    <div className="flex items-center gap-space-xs pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          updateOrderStatus(ord.id, 'prep');
                          showToast(`Order #${ord.id} accepted — In Kitchen!`);
                        }}
                        className="flex-1 py-2.5 px-space-sm bg-primary hover:bg-primary-container text-on-primary rounded-full text-[12px] font-semibold flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">skillet</span>
                        <span>Accept &amp; Start Prep</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmCancelId(ord.id)}
                        title="Reject or Cancel Order"
                        className="px-3.5 py-2.5 bg-surface-container hover:bg-error-container text-on-surface-variant hover:text-error rounded-full text-[12px] font-semibold flex items-center justify-center transition-all cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">close</span>
                      </button>
                    </div>
                  )}

                  {ord.status === 'prep' && (
                    <div className="flex items-center gap-space-xs pt-1">
                      {ord.fulfillmentMode === 'delivery' ? (
                        <button
                          type="button"
                          onClick={() => {
                            updateOrderStatus(ord.id, 'delivery');
                            showToast(`Order #${ord.id} dispatched with courier!`);
                          }}
                          className="w-full py-2.5 px-space-sm bg-secondary hover:bg-secondary-container text-on-secondary rounded-full text-[12px] font-semibold flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]">moped</span>
                          <span>Dispatch to Courier</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            updateOrderStatus(ord.id, 'completed');
                            showToast(`Takeaway #${ord.id} handed over cleanly!`);
                          }}
                          className="w-full py-2.5 px-space-sm bg-secondary hover:bg-secondary-container text-on-secondary rounded-full text-[12px] font-semibold flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]">verified</span>
                          <span>Hand Over to Customer</span>
                        </button>
                      )}
                    </div>
                  )}

                  {ord.status === 'delivery' && (
                    <>
                      <div className="flex items-center gap-space-xs pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedMaps((prev) => ({ ...prev, [ord.id]: !prev[ord.id] }))
                          }
                          className="flex-1 py-2.5 px-space-sm bg-surface-container hover:bg-surface-container-high text-primary rounded-full text-[12px] font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px] text-secondary">
                            map
                          </span>
                          <span>{isMapShown ? 'Hide Map' : 'Live Map'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            updateOrderStatus(ord.id, 'completed');
                            showToast(`Order #${ord.id} completed!`);
                          }}
                          className="flex-1 py-2.5 px-space-sm bg-primary hover:bg-primary-container text-on-primary rounded-full text-[12px] font-semibold flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            check_circle
                          </span>
                          <span>Mark Delivered</span>
                        </button>
                      </div>

                      {isMapShown && (
                        <div className="flex flex-col gap-2 pt-2">
                          <div className="w-full h-32 rounded-xl bg-surface-container overflow-hidden shadow-inner relative flex items-center justify-center text-on-surface-variant">
                            <div className="absolute inset-0 bg-surface-container-high/40 flex items-center justify-center">
                              <div className="bg-surface-container-lowest px-3 py-1.5 rounded-full shadow-md flex items-center gap-2">
                                <span className="material-symbols-outlined text-[16px] text-secondary">
                                  navigation
                                </span>
                                <span className="text-[11px] font-bold text-primary">
                                  {ord.courierName.split(' ')[0]}: {ord.courierDistance} to{' '}
                                  {ord.customerAddress.split(',')[0]}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </>
                  )}

                  {ord.status === 'completed' && (
                    <div className="pt-1 flex items-center justify-between text-[12px] text-on-tertiary-container font-semibold">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">done_all</span>
                        Fulfilled cleanly
                      </span>
                      <span className="text-on-surface-variant font-normal">
                        {ord.paymentMethodLabel}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Cancel Order Confirmation Modal */}
      {confirmCancelId && (
        <div className="fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-surface-container-lowest rounded-2xl p-6 shadow-2xl space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-error-container text-error mx-auto flex items-center justify-center">
              <span className="material-symbols-outlined text-[24px]">cancel</span>
            </div>
            <h3 className="font-display text-[18px] font-semibold text-primary">
              Cancel Order #{confirmCancelId}?
            </h3>
            <p className="text-[13px] text-on-surface-variant">
              This will remove the incoming order ticket and notify the customer.
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setConfirmCancelId(null)}
                className="flex-1 py-2.5 rounded-full bg-surface-container text-primary text-[13px] font-semibold cursor-pointer"
              >
                Keep Order
              </button>
              <button
                type="button"
                onClick={() => {
                  cancelOrder(confirmCancelId);
                  setConfirmCancelId(null);
                }}
                className="flex-1 py-2.5 rounded-full bg-error text-on-error text-[13px] font-semibold cursor-pointer"
              >
                Confirm Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
