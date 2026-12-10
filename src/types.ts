export type UserRole = 'platform_admin' | 'store_owner' | 'store_staff' | 'customer';

export type Language = 'en' | 'hi';

export interface Store {
  id: string;
  name: string;
  slug: string;
  logo: string;
  description: string;
  whatsappNumber: string;
  address: string;
  city: string;
  state: string;
  currency: string;
  theme: {
    primary: string;
    accent: string;
    badgeBg: string;
  };
  status: 'published' | 'unpublished' | 'suspended';
  subscriptionPlanId: string;
  createdAt: string;
}

export interface Category {
  id: string;
  storeId: string;
  name: string;
  slug: string;
  image?: string;
}

export interface Product {
  id: string;
  storeId: string;
  name: string;
  description: string;
  categoryId: string;
  categoryName: string;
  sku: string;
  price: number;
  compareAtPrice?: number;
  sizes: string[];
  colors: string[];
  stockQuantity: number;
  images: string[];
  isActive: boolean;
  createdAt: string;
}

export interface Customer {
  id: string;
  storeId: string;
  name: string;
  phone: string;
  email?: string;
  address: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  sku: string;
  price: number;
  quantity: number;
  size: string;
  color: string;
  image: string;
}

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  storeId: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  totalAmount: number;
  status: OrderStatus;
  paymentMethod: 'whatsapp_cod' | 'upi_online';
  createdAt: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  priceINR: number;
  interval: 'month' | 'year';
  productLimit: number;
  staffLimit: number;
  features: string[];
  popular?: boolean;
}

export interface Subscription {
  id: string;
  storeId: string;
  storeName: string;
  planId: string;
  planName: string;
  status: 'active' | 'pending_verification' | 'expired';
  startDate: string;
  endDate: string;
  amountPaid: number;
}

export interface Coupon {
  id: string;
  storeId: string;
  code: string;
  discountPercentage: number;
  minOrderAmount: number;
  expiryDate: string;
  isActive: boolean;
}

export interface Staff {
  id: string;
  storeId: string;
  name: string;
  email: string;
  phone: string;
  role: 'store_owner' | 'store_staff';
  status: 'active' | 'inactive';
}
