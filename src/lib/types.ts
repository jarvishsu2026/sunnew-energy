export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: "solar" | "telecom" | "isp" | "accessories";
  description: string;
  shortDescription: string;
  image: string;
  images?: string[];
  stock: number;
  featured?: boolean;
  badge?: string;
  specs?: Record<string, string>;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
  subtotal: number;
  vat: number;
  total: number;
  paymentMethod: "eft" | "payfast";
  status: "pending" | "paid" | "processing" | "completed" | "cancelled";
  createdAt: string;
  payfastUrl?: string;
}

export interface CustomerEmailData {
  orderId: string;
  customerName: string;
  customerEmail: string;
  items: CartItem[];
  subtotal: number;
  vat: number;
  total: number;
  paymentMethod: string;
}

export interface OrderEmailData {
  orderId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  items: CartItem[];
  subtotal: number;
  vat: number;
  total: number;
  paymentMethod: string;
}