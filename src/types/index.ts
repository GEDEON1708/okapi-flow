export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice: number;
  images: string[];
  category: string[];
  sizes: string[];
  colors: string[];
  materials: string[];
  inStock: boolean;
  featured: boolean;
  discount: number;
  tags: string[];
  weight: number;
  sku: string;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
  weight: number;
}

export interface ShippingOption {
  name: string;
  price: number;
  days: string;
  free: boolean;
}

export interface Address {
  id?: string;
  name: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
  isDefault?: boolean;
}

export interface User {
  id: string;
  name?: string;
  email: string;
  image?: string;
  phone?: string;
  cpf?: string;
}

export interface Order {
  id: string;
  userId?: string;
  items: OrderItem[];
  total: number;
  subtotal: number;
  discount: number;
  discountPercent: number;
  shipping: number;
  status: OrderStatus;
  shippingAddress?: Address;
  shippingMethod?: string;
  paymentMethod: string;
  mercadoPagoId?: string;
  pixQrCode?: string;
  pixQrCodeBase64?: string;
  trackingCode?: string;
  customerEmail: string;
  customerName: string;
  customerPhone?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  id: string;
  productId: string;
  quantity: number;
  price: number;
  size: string;
  color: string;
}

export enum OrderStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  PAID = 'PAID',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED',
}

export interface DiscountTier {
  quantity: number;
  discount: number;
}
