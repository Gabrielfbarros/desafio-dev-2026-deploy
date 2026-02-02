"use client";

import { useState } from "react";
import Link from "next/link";
import { useCartContext } from "./Cart/CartContext";
import CartDrawer from "./Cart/CartDrawer";
import { useSearch } from "./SearchContext";

export default function Header() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { items } = useCartContext();
  const { search, setSearch } = useSearch();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="fixed top-0 left-0 right-0 bg-slate-900 text-white shadow-lg z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center gap-4">
        <Link href="/" className="text-2xl font-bold">
          {" "}
          💻 DevShop{" "}
        </Link>

        <div className="hidden md:flex flex-1 max-w-md mx-4">
          <input
            type="text"
            placeholder="Buscar produtos..."
            className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500 transition-colors"
            value={search} 
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button
          onClick={() => setIsCartOpen(!isCartOpen)}
          className="relative p-2 hover:bg-slate-800 rounded-lg transition cursor-pointer"
        >
          🛒 Carrinho
          {itemCount > 0 && (
            <span className="absolute -top-1 right-1 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
              {itemCount}
            </span>
          )}
        </button>
      </div>

      {isCartOpen && <CartDrawer onClose={() => setIsCartOpen(false)} />}
    </header>
  );
}
