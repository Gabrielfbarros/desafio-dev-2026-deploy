"use client";

import { useState } from "react";
import Link from "next/link";
import { Product } from "@/types/product";
import { useCartContext } from "@/components/Cart/CartContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem, items } = useCartContext();
  const [quantity, setQuantity] = useState(1);

  // ✅ Calcular quantidade já no carrinho
  const quantityInCart =
    items.find((item) => item.id === product.id)?.quantity || 0;
  const availableToAdd = product.stock - quantityInCart;
  const canAddMore = availableToAdd > 0;

  // ✅ Aumentar quantidade
  const handleIncreaseQuantity = () => {
    if (quantity < availableToAdd) {
      setQuantity(quantity + 1);
    }
  };

  // ✅ Diminuir quantidade
  const handleDecreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  // ✅ Adicionar com quantidade
  const handleAddToCart = () => {
    addItem(product, quantity);
    setQuantity(1);
  };

  return (
    <div className="border rounded-lg overflow-hidden hover:shadow-lg transition bg-white">
      {/* Imagem */}
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition"
        />
      </div>

      {/* Conteúdo */}
      <div className="p-4">
        <h3 className="font-bold text-lg truncate text-gray-900">
          {product.name}
        </h3>
        <p className="text-sm text-gray-700 text-ellipsis line-clamp-2">
          {product.description}
        </p>

        {/* Preço */}
        <div className="flex justify-between items-center mt-4">
          <span className="text-xl font-bold text-green-600">
            R$ {product.price.toFixed(2)}
          </span>
          <span className="text-sm bg-gray-300 text-gray-900 font-semibold px-2 py-1 rounded">
            {product.stock > 0
              ? `${Math.max(0, availableToAdd)} em estoque`
              : "Fora de estoque"}
          </span>
        </div>

        {/* ✅ Seletor de quantidade */}
        {canAddMore && (
          <div className="mt-4 bg-green-50 p-3 rounded-lg flex items-center justify-between">
            <button
              onClick={handleDecreaseQuantity}
              disabled={quantity <= 1}
              className="bg-gray-300 text-gray-900 px-2 py-1 rounded hover:bg-gray-400 disabled:bg-gray-200 transition font-bold cursor-pointer"
            >
              −
            </button>
            <span className="font-bold text-lg text-black">{quantity}</span>
            <button
              onClick={handleIncreaseQuantity}
              disabled={quantity >= availableToAdd}
              className="bg-gray-300 text-gray-900 px-2 py-1 rounded hover:bg-gray-400 disabled:bg-gray-200 transition font-bold cursor-pointer"
            >
              +
            </button>
          </div>
        )}

        {/* Botões */}
        <div className="flex gap-2 mt-4">
          <Link
            href={`/products/${product.id}`}
            className="flex-1 bg-blue-500 text-white py-2 rounded hover:bg-blue-600 text-center transition font-semibold"
          >
            Ver detalhes
          </Link>
          <button
            onClick={handleAddToCart}
            disabled={!canAddMore}
            className="flex-1 bg-green-500 text-white py-2 rounded hover:bg-green-600 disabled:bg-gray-400 transition font-semibold cursor-pointer"
          >
            {canAddMore ? "Adicionar" : "Sem estoque"}
          </button>
        </div>
      </div>
    </div>
  );
}
