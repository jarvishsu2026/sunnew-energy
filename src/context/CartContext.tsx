"use client";

import { createContext, useContext, useReducer, ReactNode } from "react";
import { CartItem, Product } from "@/lib/types";

interface CartState {
  items: CartItem[];
  count: number;
  subtotal: number;
}

type CartAction =
  | { type: "ADD"; product: Product; quantity?: number }
  | { type: "REMOVE"; productId: string }
  | { type: "UPDATE"; productId: string; quantity: number }
  | { type: "CLEAR" };

const calculateSubtotal = (items: CartItem[]): number =>
  items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case "ADD": {
      const existing = state.items.find(i => i.product.id === action.product.id);
      const quantity = action.quantity || 1;
      const items = existing
        ? state.items.map(i => i.product.id === action.product.id ? { ...i, quantity: i.quantity + quantity } : i)
        : [...state.items, { product: action.product, quantity }];
      return { items, count: items.reduce((s, i) => s + i.quantity, 0), subtotal: calculateSubtotal(items) };
    }
    case "REMOVE":
      return { ...state, items: state.items.filter(i => i.product.id !== action.productId), count: state.items.filter(i => i.product.id !== action.productId).reduce((s, i) => s + i.quantity, 0), subtotal: calculateSubtotal(state.items.filter(i => i.product.id !== action.productId)) };
    case "UPDATE": {
      const items = action.quantity <= 0
        ? state.items.filter(i => i.product.id !== action.productId)
        : state.items.map(i => i.product.id === action.productId ? { ...i, quantity: action.quantity } : i);
      return { items, count: items.reduce((s, i) => s + i.quantity, 0), subtotal: calculateSubtotal(items) };
    }
    case "CLEAR":
      return { items: [], count: 0, subtotal: 0 };
    default:
      return state;
  }
};

interface CartContextType extends CartState {
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], count: 0, subtotal: 0 });

  return (
    <CartContext.Provider value={{
      ...state,
      addToCart: (product, quantity) => dispatch({ type: "ADD", product, quantity }),
      removeFromCart: (productId) => dispatch({ type: "REMOVE", productId }),
      updateQuantity: (productId, quantity) => dispatch({ type: "UPDATE", productId, quantity }),
      clearCart: () => dispatch({ type: "CLEAR" }),
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};