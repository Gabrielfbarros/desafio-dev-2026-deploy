'use client';

import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { Product } from '@/types/product';
import { useCartContext } from '@/components/Cart/CartContext';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProductPage({ params }: PageProps) {
  const { id } = use(params);
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);  // ✅ NOVO: estado da quantidade
  const { addItem, items } = useCartContext();

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((res) => res.json())
      .then(setProduct);
  }, [id]);

  if (!product) return <div className="text-center py-12">Carregando...</div>;

  // ✅ NOVO: Calcular quantidade já no carrinho
  const quantityInCart = items.find(item => item.id === product.id)?.quantity || 0;
  const availableToAdd = product.stock - quantityInCart;
  const canAddMore = availableToAdd > 0;

  // ✅ NOVO: Aumentar quantidade
  const handleIncreaseQuantity = () => {
    if (quantity < availableToAdd) {
      setQuantity(quantity + 1);
    }
  };

  // ✅ NOVO: Diminuir quantidade
  const handleDecreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  // ✅ NOVO: Adicionar com quantidade
  const handleAddToCart = () => {
    addItem(product, quantity);
    setQuantity(1);  // Resetar para 1
  };

  return (
    <main className="max-w-6xl mx-auto px-4 py-8 pt-24">
      <Link href="/" className="text-green-800 hover:text-green-700 underline mb-6 block text-lg">
        ← Voltar para Home
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 ">
        {/* Imagem */}
        <div className="flex items-center justify-center bg-green-200 rounded-lg p-4">
          <img
            src={product.image}
            alt={product.name}
            className="max-w-full h-auto"
          />
        </div>

        {/* Detalhes */}
        <div>
          <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
          <span className="bg-gray-200 px-3 py-1 rounded text-sm text-black font-bold">
            {product.category}
          </span>

          <p className= "mt-4 text-lg text-black">{product.description}</p>

          <div className="my-6 border-y py-4">
            <p className="text-3xl font-bold text-green-600">
              R$ {product.price.toFixed(2)}
            </p>
            <p className="text-sm mt-2 text-black">
              {quantityInCart > 0
                ? `${quantityInCart} no carrinho | ${availableToAdd} disponíveis`
                : `${product.stock} unidades em estoque`}
            </p>
          </div>

          {/* ✅ NOVO: Seletor de quantidade */}
          {canAddMore && (
            <div className="my-6 bg-green-200 p-4 rounded-lg">
              <p className="text-sm text-gray-700 font-semibold mb-3">Quantidade:</p>
              <div className="flex items-center gap-4">
                <button
                  onClick={handleDecreaseQuantity}
                  disabled={quantity <= 1}
                  className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 disabled:bg-gray-300 transition text-lg font-bold cursor-pointer"
                >
                  −
                </button>

                <span className="text-black text-2xl font-bold text-center w-12">
                  {quantity}
                </span>

                <button
                  onClick={handleIncreaseQuantity}
                  disabled={quantity >= availableToAdd}
                  className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 disabled:bg-gray-300 transition text-lg font-bold cursor-pointer"
                >
                  +
                </button>
              </div>
              <p className="text-xs text-gray-600 mt-2">
                Máximo: {availableToAdd} unidades
              </p>
            </div>
          )}

          {/* ✅ MODIFICADO: Usar handleAddToCart */}
          <button
            onClick={handleAddToCart}
            disabled={!canAddMore}
            className="w-full bg-green-500 text-white py-3 rounded-lg font-bold hover:bg-green-600 disabled:bg-gray-400 transition text-lg cursor-pointer"
          >
            {canAddMore 
              ? `Adicionar ${quantity} ao Carrinho` 
              : 'Fora de Estoque'
            }
          </button>
        </div>
      </div>
    </main>
  );
}