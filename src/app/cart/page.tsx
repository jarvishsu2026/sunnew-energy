"use client";

import { useState } from "react";
import Link from "next/link";
import { Trash2, Plus, Minus, ArrowLeft, CreditCard, Building2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, count, subtotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<"eft" | "payfast" | null>(null);
  const [customer, setCustomer] = useState({ name: "", email: "", phone: "", address: "" });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  const vat = subtotal * 0.15;
  const total = subtotal + vat;

  const handlePlaceOrder = async () => {
    if (!paymentMethod || !customer.name || !customer.email) return;
    const id = `SNE${Date.now().toString(36).toUpperCase()}`;
    setOrderId(id);
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="bg-amber-500/10 text-amber-500 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
        </div>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">Order Received!</h1>
        <p className="text-zinc-600 dark:text-zinc-400 mb-4">Order ID: <span className="font-mono font-bold text-amber-600">{orderId}</span></p>
        <div className="bg-zinc-100 dark:bg-zinc-900 rounded-xl p-6 text-left mb-6">
          <h3 className="font-semibold mb-3 text-zinc-900 dark:text-white">ABSA Bank Transfer Instructions</h3>
          <div className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            <p><span className="font-medium text-zinc-900 dark:text-zinc-300">Bank:</span> ABSA Bank</p>
            <p><span className="font-medium text-zinc-900 dark:text-zinc-300">Branch:</span> 635001</p>
            <p><span className="font-medium text-zinc-900 dark:text-zinc-300">Account:</span> 4104385087</p>
            <p><span className="font-medium text-zinc-900 dark:text-zinc-300">Reference:</span> {orderId}</p>
          </div>
        </div>
        <p className="text-sm text-zinc-500">Our team will contact you within 1 business hour to confirm your order.</p>
        <Link href="/shop" className="inline-flex items-center gap-2 mt-6 text-amber-500 hover:underline">
          <ArrowLeft className="w-4 h-4" /> Continue Shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-zinc-400 mb-4"><svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg></div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">Your cart is empty</h1>
        <p className="text-zinc-500 mb-6">Add some products to get started</p>
        <Link href="/shop" className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-6">Shopping Cart ({count})</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => (
            <div key={item.product.id} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 flex gap-4">
              <img src={item.product.image} alt={item.product.name} className="w-24 h-24 object-cover rounded-lg" onError={e => { (e.target as HTMLImageElement).style.display = "none"; }} />
              <div className="flex-1">
                <h3 className="font-semibold text-zinc-900 dark:text-white">{item.product.name}</h3>
                <p className="text-sm text-zinc-500 mt-1">R{item.product.price.toLocaleString()} each</p>
                <div className="flex items-center gap-3 mt-3">
                  <div className="flex items-center border border-zinc-200 dark:border-zinc-700 rounded-lg">
                    <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800"><Minus className="w-4 h-4" /></button>
                    <span className="px-3 text-sm font-medium">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800"><Plus className="w-4 h-4" /></button>
                  </div>
                  <button onClick={() => removeFromCart(item.product.id)} className="text-red-500 hover:text-red-600 p-1"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-zinc-900 dark:text-white">R{(item.product.price * item.quantity).toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 h-fit">
          <h3 className="font-semibold text-lg mb-4 text-zinc-900 dark:text-white">Order Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-zinc-600 dark:text-zinc-400"><span>Subtotal</span><span>R{subtotal.toLocaleString()}</span></div>
            <div className="flex justify-between text-zinc-600 dark:text-zinc-400"><span>VAT (15%)</span><span>R{vat.toLocaleString()}</span></div>
            <div className="border-t border-zinc-200 dark:border-zinc-700 pt-2 flex justify-between font-bold text-lg text-zinc-900 dark:text-white"><span>Total</span><span className="text-amber-600">R{total.toLocaleString()}</span></div>
          </div>

          {/* Customer Form */}
          <div className="mt-6 space-y-3">
            <input type="text" placeholder="Full Name *" value={customer.name} onChange={e => setCustomer({...customer, name: e.target.value})}
              className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-transparent text-zinc-900 dark:text-white placeholder-zinc-500 text-sm" />
            <input type="email" placeholder="Email *" value={customer.email} onChange={e => setCustomer({...customer, email: e.target.value})}
              className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-transparent text-zinc-900 dark:text-white placeholder-zinc-500 text-sm" />
            <input type="tel" placeholder="Phone" value={customer.phone} onChange={e => setCustomer({...customer, phone: e.target.value})}
              className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-transparent text-zinc-900 dark:text-white placeholder-zinc-500 text-sm" />
            <input type="text" placeholder="Delivery Address" value={customer.address} onChange={e => setCustomer({...customer, address: e.target.value})}
              className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-transparent text-zinc-900 dark:text-white placeholder-zinc-500 text-sm" />
          </div>

          {/* Payment Methods */}
          <div className="mt-6 space-y-2">
            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Payment Method</p>
            <button onClick={() => setPaymentMethod("eft")} className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-colors ${paymentMethod === "eft" ? "border-amber-500 bg-amber-500/10" : "border-zinc-200 dark:border-zinc-700 hover:border-amber-500/50"}`}>
              <Building2 className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
              <div className="text-left">
                <p className="text-sm font-medium text-zinc-900 dark:text-white">ABSA Bank Transfer</p>
                <p className="text-xs text-zinc-500">Pay via EFT to our bank account</p>
              </div>
            </button>
            <button onClick={() => setPaymentMethod("payfast")} className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-colors ${paymentMethod === "payfast" ? "border-amber-500 bg-amber-500/10" : "border-zinc-200 dark:border-zinc-700 hover:border-amber-500/50"}`}>
              <CreditCard className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
              <div className="text-left">
                <p className="text-sm font-medium text-zinc-900 dark:text-white">PayFast</p>
                <p className="text-xs text-zinc-500">Card, EFT, SnapScan via PayFast</p>
              </div>
            </button>
          </div>

          <button onClick={handlePlaceOrder} disabled={!paymentMethod || !customer.name || !customer.email}
            className="mt-4 w-full bg-amber-500 hover:bg-amber-600 disabled:bg-zinc-300 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-colors">
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}