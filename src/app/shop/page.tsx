"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingCart, Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { Product } from "@/lib/types";

const categories = [
  { value: "all", label: "All Products" },
  { value: "solar", label: "Solar" },
  { value: "telecom", label: "Telecom" },
  { value: "isp", label: "ISP Equipment" },
  { value: "accessories", label: "Accessories" },
];

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("all");
  const { addToCart } = useCart();

  useEffect(() => {
    fetch("/api/products/manage")
      .then(r => r.json())
      .then(data => { setProducts(Array.isArray(data) ? data : []); setLoading(false); })
      .catch(() => { setProducts([]); setLoading(false); });
  }, []);

  const filtered = category === "all" ? products : products.filter(p => p.category === category);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">Shop</h1>
          <p className="text-zinc-600 dark:text-zinc-400 mt-1">Browse our range of solar and ISP equipment</p>
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-zinc-500" />
          <div className="flex gap-2 flex-wrap">
            {categories.map(c => (
              <button key={c.value} onClick={() => setCategory(c.value)}
                className={cn("px-3 py-1.5 text-sm rounded-lg transition-colors",
                  category === c.value ? "bg-amber-500 text-white" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700")}>
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="bg-zinc-100 dark:bg-zinc-900 rounded-xl h-72 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(p => (
            <div key={p.id} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden group hover:border-amber-500/50 transition-all">
              <div className="aspect-square bg-zinc-100 dark:bg-zinc-800 overflow-hidden relative">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" onError={e => { (e.target as HTMLImageElement).style.display = "none"; }} />
                {p.badge && (
                  <span className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded">
                    {p.badge}
                  </span>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-zinc-900 dark:text-white">{p.name}</h3>
                <p className="text-sm text-zinc-500 mt-1">{p.shortDescription}</p>
                <div className="flex items-center justify-between mt-3">
                  <div>
                    <span className="text-xl font-bold text-amber-600">R{p.price.toLocaleString()}</span>
                    {p.originalPrice && (
                      <span className="text-sm text-zinc-400 line-through ml-2">R{p.originalPrice.toLocaleString()}</span>
                    )}
                  </div>
                  <button onClick={() => addToCart(p)} className="bg-amber-500 hover:bg-amber-600 text-white p-2 rounded-lg transition-colors">
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="text-zinc-500">No products found in this category.</p>
          <button onClick={() => setCategory("all")} className="mt-3 text-amber-500 hover:underline">View all products</button>
        </div>
      )}
    </div>
  );
}