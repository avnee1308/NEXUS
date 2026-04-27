export type UserRole = 'buyer' | 'seller' | null;

export interface User {
  id: string;
  email: string;
  role: UserRole;
  storeName?: string;
  gstNumber?: string;
  aadharNumber?: string;
  mobile?: string;
  bankDetails?: string;
  businessType?: string;
}

export interface InventoryItem {
  productId: string;
  stockQuantity: number;
  lowStockThreshold: number;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  basePrice: number;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  supplierId?: string;
}

export interface DemandInfo {
  level: 'High' | 'Medium' | 'Low';
  trend: 'increasing' | 'stable' | 'decreasing';
  recommendation: 'Increase stock' | 'Maintain stock' | 'Reduce stock';
  reason: string;
  reasons: string[];
}

export interface ListedProduct extends Product {
  margin: number;
  marginType: 'value' | 'percent';
  finalPrice: number;
  listedAt: Date;
  stock: number;
  threshold: number;
  demand?: DemandInfo;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export type PaymentMethod = 'UPI' | 'Card' | 'COD';

export interface CartItem {
  id: string;
  product: Product | ListedProduct;
  quantity: number;
}

export interface BuyerOrder {
  id: string;
  items: CartItem[];
  totalAmount: number;
  shippingAddress: ShippingAddress;
  paymentMethod: PaymentMethod;
  status: 'processing' | 'shipped' | 'delivered';
  createdAt: Date;
}

export interface StockLog {
  id: string;
  productId: string;
  productName: string;
  change: number;
  type: 'manual' | 'order' | 'restock';
  createdAt: Date;
}

export interface Order {
  id: string;
  productId: string;
  productName: string;
  customerName: string;
  customerEmail: string;
  basePrice: number;
  margin: number;
  finalPrice: number;
  status: 'pending' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: Date;
  isSynced?: boolean;
}

export interface Route {
  id: string;
  name: string;
  distance: number;
  estimatedTime: number; // in minutes
  predictedTime: number; // in minutes
  trafficLevel: 'Low' | 'Medium' | 'High';
  weather: 'Clear' | 'Rainy' | 'Heavy Rain' | 'Cloudy';
  riskFactors: string[];
  score: number;
  reasons: string[];
}

export interface RouteOptimization {
  bestRoute: Route;
  alternatives: Route[];
  delayRisk: 'Low' | 'Medium' | 'High';
  estimatedDelayMinutes: number;
  probabilityOfDelay: number; // %
  confidenceScore: number; // %
  bestRouteReasoning: string;
}

export type Category = string;
