"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/types/product";
import { useSearch } from "@/components/SearchContext";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { search } = useSearch();

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()),
  );

  if (loading) return <div className="text-center py-12">Carregando...</div>;

  return (
    <main className="max-w-6xl mx-auto px-4 py-8 text-green-700">
      <h1 className="text-4xl font-bold mb-2">Bem-vindo ao DevShop</h1>
      <p className="text-green-600 mb-8">Produtos tech para desenvolvedores</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="text-center col-span-full py-10 text-slate-500">
            Nenhum produto encontrado para "{search}"
          </p>
        )}
      </div>
    </main>
  );
}
