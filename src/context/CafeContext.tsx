import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_CART,
  INITIAL_MENU_ITEMS,
  INITIAL_ORDERS,
  INITIAL_TICKETS,
  INITIAL_USER,
} from '../data/seedData';
import {
  AppRoute,
  CartItem,
  FulfillmentMode,
  MenuItem,
  OrderRecord,
  OrderStatus,
  PaymentMethod,
  SupportTicket,
  UserProfile,
} from '../types/maju';

interface CafeContextValue {
  route: AppRoute;
  navigate: (next: AppRoute) => void;
  goBack: () => void;
  user: UserProfile;
  updateUser: (patch: Partial<UserProfile>) => void;
  menuItems: MenuItem[];
  addMenuItem: (item: Omit<MenuItem, 'id'>) => void;
  updateMenuItem: (id: string, patch: Partial<MenuItem>) => void;
  deleteMenuItem: (id: string) => void;
  toggleItemStock: (id: string) => void;
  enableAllStock: () => void;
  cart: CartItem[];
  addToCart: (item: MenuItem, quantity?: number, customNotes?: string) => void;
  updateCartQty: (cartItemId: string, delta: number) => void;
  removeCartItem: (cartItemId: string) => void;
  clearCart: () => void;
  reorderFromOrder: (order: OrderRecord) => number;
  fulfillmentMode: FulfillmentMode;
  setFulfillmentMode: (mode: FulfillmentMode) => void;
  promoCode: string;
  promoActive: boolean;
  applyPromo: (code: string) => boolean;
  removePromo: () => void;
  cutleryEnabled: boolean;
  setCutleryEnabled: (val: boolean) => void;
  baristaNotes: string;
  setBaristaNotes: (val: string) => void;
  deliverySlot: 'fastest' | 'schedule';
  setDeliverySlot: (slot: 'fastest' | 'schedule') => void;
  scheduledTime: string;
  setScheduledTime: (time: string) => void;
  paymentMethod: PaymentMethod;
  setPaymentMethod: (method: PaymentMethod) => void;
  orders: OrderRecord[];
  activeOrderId: string;
  setActiveOrderId: (id: string) => void;
  reviewTargetOrderId: string;
  setReviewTargetOrderId: (id: string) => void;
  placeOrder: () => OrderRecord;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  cancelOrder: (orderId: string) => void;
  submitOrderReview: (
    orderId: string,
    payload: {
      rating: number;
      comment: string;
      tags: string[];
      courierThumbsUp: boolean | null;
      tipAmount: number;
      hasPhoto: boolean;
    }
  ) => number;
  tickets: SupportTicket[];
  submitSupportTicket: (ticket: Omit<SupportTicket, 'id' | 'createdAt' | 'status'>) => SupportTicket;
  storePaused: boolean;
  toggleStorePaused: () => void;
  rushMode: boolean;
  toggleRushMode: () => void;
  priorityOrderDispatched: boolean;
  dispatchPriorityOrder: () => void;
  redeemBeans: (cost: number) => boolean;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const STORAGE_KEY = 'maju_cafe_app_state_v1';

const CafeContext = createContext<CafeContextValue | null>(null);

function loadPersistedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function CafeProvider({ children }: { children: React.ReactNode }) {
  const persisted = loadPersistedState();

  const [route, setRoute] = useState<AppRoute>('home-menu');
  const [historyStack, setHistoryStack] = useState<AppRoute[]>(['home-menu']);
  const [user, setUser] = useState<UserProfile>(persisted?.user ?? INITIAL_USER);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(persisted?.menuItems ?? INITIAL_MENU_ITEMS);
  const [cart, setCart] = useState<CartItem[]>(persisted?.cart ?? INITIAL_CART);
  const [fulfillmentMode, setFulfillmentMode] = useState<FulfillmentMode>(
    persisted?.fulfillmentMode ?? 'delivery'
  );
  const [promoCode, setPromoCode] = useState<string>(persisted?.promoCode ?? 'MAJU20');
  const [promoActive, setPromoActive] = useState<boolean>(persisted?.promoActive ?? true);
  const [cutleryEnabled, setCutleryEnabled] = useState<boolean>(
    persisted?.cutleryEnabled ?? true
  );
  const [baristaNotes, setBaristaNotes] = useState<string>(persisted?.baristaNotes ?? '');
  const [deliverySlot, setDeliverySlot] = useState<'fastest' | 'schedule'>(
    persisted?.deliverySlot ?? 'fastest'
  );
  const [scheduledTime, setScheduledTime] = useState<string>(
    persisted?.scheduledTime ?? '11:30 AM – 12:00 PM'
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    persisted?.paymentMethod ?? 'card'
  );
  const [orders, setOrders] = useState<OrderRecord[]>(persisted?.orders ?? INITIAL_ORDERS);
  const [activeOrderId, setActiveOrderId] = useState<string>(
    persisted?.activeOrderId ?? 'MAJU-89421'
  );
  const [reviewTargetOrderId, setReviewTargetOrderId] = useState<string>(
    persisted?.reviewTargetOrderId ?? 'MAJU-89421'
  );
  const [tickets, setTickets] = useState<SupportTicket[]>(persisted?.tickets ?? INITIAL_TICKETS);
  const [storePaused, setStorePaused] = useState<boolean>(persisted?.storePaused ?? false);
  const [rushMode, setRushMode] = useState<boolean>(persisted?.rushMode ?? false);
  const [priorityOrderDispatched, setPriorityOrderDispatched] = useState<boolean>(
    persisted?.priorityOrderDispatched ?? false
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          user,
          menuItems,
          cart,
          fulfillmentMode,
          promoCode,
          promoActive,
          cutleryEnabled,
          baristaNotes,
          deliverySlot,
          scheduledTime,
          paymentMethod,
          orders,
          activeOrderId,
          reviewTargetOrderId,
          tickets,
          storePaused,
          rushMode,
          priorityOrderDispatched,
        })
      );
    } catch {
      // ignore quota issues
    }
  }, [
    user,
    menuItems,
    cart,
    fulfillmentMode,
    promoCode,
    promoActive,
    cutleryEnabled,
    baristaNotes,
    deliverySlot,
    scheduledTime,
    paymentMethod,
    orders,
    activeOrderId,
    reviewTargetOrderId,
    tickets,
    storePaused,
    rushMode,
    priorityOrderDispatched,
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const navigate = (next: AppRoute) => {
    setHistoryStack((prev) => [...prev.slice(-12), next]);
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    if (historyStack.length > 1) {
      const nextStack = historyStack.slice(0, -1);
      setHistoryStack(nextStack);
      setRoute(nextStack[nextStack.length - 1]);
    } else if (route.startsWith('admin-')) {
      setRoute('admin-dashboard');
    } else {
      setRoute('home-menu');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateUser = (patch: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...patch }));
  };

  const addMenuItem = (item: Omit<MenuItem, 'id'>) => {
    const newItem: MenuItem = {
      ...item,
      id: `maju-${Date.now()}`,
    };
    setMenuItems((prev) => [newItem, ...prev]);
    showToast(`${newItem.name} added to menu`);
  };

  const updateMenuItem = (id: string, patch: Partial<MenuItem>) => {
    setMenuItems((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)));
    showToast('Menu item updated');
  };

  const deleteMenuItem = (id: string) => {
    const target = menuItems.find((m) => m.id === id);
    setMenuItems((prev) => prev.filter((it) => it.id !== id));
    if (target) showToast(`${target.name} removed from menu`);
  };

  const toggleItemStock = (id: string) => {
    setMenuItems((prev) =>
      prev.map((it) => {
        if (it.id !== id) return it;
        const nextStock = !it.inStock;
        showToast(`${it.name} marked ${nextStock ? 'In Stock' : 'Out of Stock'}`);
        return {
          ...it,
          inStock: nextStock,
          modifiedAt: 'Updated just now',
          missingIngredient: nextStock ? undefined : it.missingIngredient || 'Marked out by barista',
        };
      })
    );
  };

  const enableAllStock = () => {
    setMenuItems((prev) =>
      prev.map((it) => ({
        ...it,
        inStock: true,
        missingIngredient: undefined,
        modifiedAt: 'Restocked just now',
      }))
    );
    showToast(`All ${menuItems.length} items set to In Stock`);
  };

  const addToCart = (item: MenuItem, quantity = 1, customNotes?: string) => {
    if (!item.inStock) {
      showToast(`${item.name} is currently out of stock`);
      return;
    }
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItemId === item.id);
      if (existing) {
        return prev.map((c) =>
          c.menuItemId === item.id ? { ...c, quantity: c.quantity + quantity } : c
        );
      }
      return [
        ...prev,
        {
          id: `cart-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          menuItemId: item.id,
          name: item.name,
          price: item.price,
          quantity,
          notes: customNotes || item.defaultNotes,
          image: item.image,
          imageAlt: item.imageAlt,
        },
      ];
    });
  };

  const updateCartQty = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === cartItemId ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  };

  const removeCartItem = (cartItemId: string) => {
    setCart((prev) => prev.filter((c) => c.id !== cartItemId));
  };

  const clearCart = () => setCart([]);

  const reorderFromOrder = (order: OrderRecord) => {
    let addedCount = 0;
    setCart((prev) => {
      const next = [...prev];
      order.items.forEach((line) => {
        const matched = menuItems.find(
          (m) => m.name.toLowerCase() === line.name.toLowerCase()
        );
        const existingIdx = next.findIndex(
          (c) => c.name.toLowerCase() === line.name.toLowerCase()
        );
        if (existingIdx >= 0) {
          next[existingIdx] = {
            ...next[existingIdx],
            quantity: next[existingIdx].quantity + line.quantity,
          };
        } else {
          next.push({
            id: `cart-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            menuItemId: matched?.id ?? `custom-${line.name}`,
            name: line.name,
            price: line.price,
            quantity: line.quantity,
            notes: line.notes,
            image: line.image,
            imageAlt: line.name,
          });
        }
        addedCount += line.quantity;
      });
      return next;
    });
    return addedCount;
  };

  const applyPromo = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (!clean) return false;
    if (clean === 'MAJU20' || clean === 'BREW15' || clean === 'WELCOME10') {
      setPromoCode(clean);
      setPromoActive(true);
      showToast(`Promo ${clean} applied!`);
      return true;
    }
    showToast('Invalid promo code. Try MAJU20');
    return false;
  };

  const removePromo = () => {
    setPromoActive(false);
    setPromoCode('');
    showToast('Promo code removed');
  };

  const placeOrder = () => {
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const discountRate = promoActive ? (promoCode === 'BREW15' ? 0.15 : 0.2) : 0;
    const discount = Number((subtotal * discountRate).toFixed(2));
    const deliveryFee = fulfillmentMode === 'delivery' ? (subtotal >= 25 ? 0 : 2.5) : 0;
    const packagingFee = subtotal > 0 ? 1.2 : 0;
    const total = Number(Math.max(0, subtotal - discount + deliveryFee + packagingFee).toFixed(2));
    const beansEarned = Math.max(15, Math.round(total * 2));
    const orderNum = `MAJU-${Math.floor(89431 + Math.random() * 500)}`;

    const paymentLabelMap: Record<PaymentMethod, string> = {
      card: 'Credit Card •••• 4829',
      balance: 'Maju Balance',
      apple: 'Apple Pay',
      google: 'Google Pay',
    };

    const newOrder: OrderRecord = {
      id: orderNum,
      customerName: user.name,
      customerAddress:
        fulfillmentMode === 'delivery' ? user.addressLine : 'Franklin Ave Takeaway Counter',
      fulfillmentMode,
      status: 'incoming',
      statusLabel: 'Order Sent',
      createdAtLabel: 'Just now',
      etaLabel: deliverySlot === 'fastest' ? '18–25 mins' : scheduledTime,
      etaMins: 20,
      progressPercent: 28,
      items: cart.map((c) => ({
        name: c.name,
        quantity: c.quantity,
        price: c.price,
        notes: c.notes,
        image: c.image,
      })),
      subtotal: Number(subtotal.toFixed(2)),
      discount,
      deliveryFee,
      packagingFee,
      taxAndTip: 0,
      total,
      paymentMethodLabel: paymentLabelMap[paymentMethod],
      beansEarned,
      baristaName: 'Barista Leo',
      courierName: 'Alex Miller',
      courierRating: 4.95,
      courierVehicle: 'Vespa E-Scooter • 320 deliveries',
      courierLocation: 'Franklin Ave Roastery',
      courierDistance: '0.9 miles away',
      courierNote: baristaNotes || user.courierNote,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setActiveOrderId(newOrder.id);
    setReviewTargetOrderId(newOrder.id);
    setUser((prev) => ({
      ...prev,
      beans: prev.beans + beansEarned,
      majuBalance:
        paymentMethod === 'balance'
          ? Number(Math.max(0, prev.majuBalance - total).toFixed(2))
          : prev.majuBalance,
    }));
    setCart([]);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    const statusMap: Record<OrderStatus, { label: string; progress: number; eta: number }> = {
      incoming: { label: 'Incoming', progress: 20, eta: 22 },
      prep: { label: 'Preparing', progress: 50, eta: 16 },
      delivery: { label: 'Out for Delivery', progress: 78, eta: 12 },
      completed: { label: 'Delivered', progress: 100, eta: 0 },
      cancelled: { label: 'Cancelled', progress: 0, eta: 0 },
    };
    const meta = statusMap[status];
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status,
              statusLabel: meta.label,
              progressPercent: meta.progress,
              etaMins: meta.eta,
            }
          : o
      )
    );
  };

  const cancelOrder = (orderId: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
    showToast(`Order #${orderId} cancelled`);
  };

  const submitOrderReview: CafeContextValue['submitOrderReview'] = (orderId, payload) => {
    const earned = payload.hasPhoto ? 40 : 25;
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              reviewed: true,
              reviewRating: payload.rating,
              reviewComment: payload.comment,
              reviewTags: payload.tags,
              courierThumbsUp: payload.courierThumbsUp,
              tipAmount: payload.tipAmount,
            }
          : o
      )
    );
    setUser((prev) => ({ ...prev, beans: prev.beans + earned }));
    return earned;
  };

  const submitSupportTicket: CafeContextValue['submitSupportTicket'] = (ticket) => {
    const created: SupportTicket = {
      ...ticket,
      id: `MC-${Math.floor(490 + Math.random() * 500)}`,
      createdAt: 'Just now',
      status: 'Open',
    };
    setTickets((prev) => [created, ...prev]);
    if (ticket.resolution === 'balance') {
      setUser((prev) => ({ ...prev, beans: prev.beans + 50 }));
    }
    return created;
  };

  const toggleStorePaused = () => {
    setStorePaused((prev) => {
      const next = !prev;
      showToast(
        next ? 'Online orders paused for 15 minutes' : 'Store reopened for live orders'
      );
      return next;
    });
  };

  const toggleRushMode = () => {
    setRushMode((prev) => {
      const next = !prev;
      showToast(next ? 'Kitchen paused: Rush Mode activated' : 'Kitchen orders resumed');
      return next;
    });
  };

  const dispatchPriorityOrder = () => {
    setPriorityOrderDispatched(true);
    showToast('Order #MAJU-89428 marked ready for courier handover!');
  };

  const redeemBeans = (cost: number) => {
    if (user.beans < cost) {
      showToast(`Need ${cost - user.beans} more beans to redeem this reward`);
      return false;
    }
    setUser((prev) => ({
      ...prev,
      beans: prev.beans - cost,
      majuBalance: Number((prev.majuBalance + 5).toFixed(2)),
    }));
    showToast(`Redeemed ${cost} Maju Beans for $5.00 Cafe Credit!`);
    return true;
  };

  return (
    <CafeContext.Provider
      value={{
        route,
        navigate,
        goBack,
        user,
        updateUser,
        menuItems,
        addMenuItem,
        updateMenuItem,
        deleteMenuItem,
        toggleItemStock,
        enableAllStock,
        cart,
        addToCart,
        updateCartQty,
        removeCartItem,
        clearCart,
        reorderFromOrder,
        fulfillmentMode,
        setFulfillmentMode,
        promoCode,
        promoActive,
        applyPromo,
        removePromo,
        cutleryEnabled,
        setCutleryEnabled,
        baristaNotes,
        setBaristaNotes,
        deliverySlot,
        setDeliverySlot,
        scheduledTime,
        setScheduledTime,
        paymentMethod,
        setPaymentMethod,
        orders,
        activeOrderId,
        setActiveOrderId,
        reviewTargetOrderId,
        setReviewTargetOrderId,
        placeOrder,
        updateOrderStatus,
        cancelOrder,
        submitOrderReview,
        tickets,
        submitSupportTicket,
        storePaused,
        toggleStorePaused,
        rushMode,
        toggleRushMode,
        priorityOrderDispatched,
        dispatchPriorityOrder,
        redeemBeans,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </CafeContext.Provider>
  );
}

export function useCafe() {
  const ctx = useContext(CafeContext);
  if (!ctx) {
    throw new Error('useCafe must be used within CafeProvider');
  }
  return ctx;
}
