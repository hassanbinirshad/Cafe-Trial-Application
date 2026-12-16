export type AppRoute =
  | 'home-menu'
  | 'cart'
  | 'checkout'
  | 'order-confirmation'
  | 'orders-tracking'
  | 'order-history'
  | 'rate-review'
  | 'help-support'
  | 'auth'
  | 'admin-dashboard'
  | 'admin-menu'
  | 'admin-orders';

export type MenuCategory = 'beverages' | 'pastries' | 'meals' | 'desserts';
export type AdminMenuCategory = 'coffee' | 'tea' | 'pastries' | 'brunch' | 'seasonal';

export interface MenuItem {
  id: string;
  sku: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  category: MenuCategory;
  adminCategory: AdminMenuCategory;
  badge?: string;
  badgeVariant?: 'secondary' | 'tertiary' | 'container' | 'variant';
  image: string;
  imageAlt: string;
  inStock: boolean;
  soldThisWeek: number;
  soldUnit: string;
  modifiedAt: string;
  missingIngredient?: string;
  defaultNotes: string;
  isSeasonal?: boolean;
}

export interface CartItem {
  id: string;
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  notes: string;
  image: string;
  imageAlt: string;
}

export type FulfillmentMode = 'delivery' | 'pickup';
export type PaymentMethod = 'card' | 'balance' | 'apple' | 'google';
export type OrderStatus = 'incoming' | 'prep' | 'delivery' | 'completed' | 'cancelled';

export interface OrderLineItem {
  name: string;
  quantity: number;
  price: number;
  notes: string;
  image: string;
}

export interface OrderRecord {
  id: string;
  customerName: string;
  customerAddress: string;
  fulfillmentMode: FulfillmentMode;
  status: OrderStatus;
  statusLabel: string;
  createdAtLabel: string;
  etaLabel: string;
  etaMins: number;
  progressPercent: number;
  items: OrderLineItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  packagingFee: number;
  taxAndTip: number;
  total: number;
  paymentMethodLabel: string;
  beansEarned: number;
  baristaName: string;
  courierName: string;
  courierRating: number;
  courierVehicle: string;
  courierLocation: string;
  courierDistance: string;
  courierNote: string;
  reviewed?: boolean;
  reviewRating?: number;
  reviewComment?: string;
  reviewTags?: string[];
  courierThumbsUp?: boolean | null;
  tipAmount?: number;
}

export interface SupportTicket {
  id: string;
  orderId: string;
  issueType: string;
  message: string;
  resolution: 'balance' | 'voucher' | 'call';
  attachmentName?: string;
  createdAt: string;
  status: 'Open' | 'Resolved';
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  addressLabel: string;
  addressLine: string;
  deliveryTime: string;
  courierNote: string;
  beans: number;
  tier: string;
  majuBalance: number;
  isSignedIn: boolean;
}
