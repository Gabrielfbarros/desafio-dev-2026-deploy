"use client";

import { useCartContext } from "./CartContext";

interface CartDrawerProps {
  onClose: () => void;
}

export default function CartDrawer({ onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, total } = useCartContext();

  return (
    <div className="fixed inset-0  z-40">
      <div className="fixed right-0 top-0 h-full w-full max-w-sm bg-white shadow-lg z-50 overflow-y-auto">
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="text-2xl font-bold text-green-700">Carrinho</h2>
          <button
            onClick={onClose}
            className="text-2xl font-bold text-green-950 hover:bg-gray-100 p-2 rounded cursor-pointer"
          >
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <div className="p-6 text-center text-green-500">
            Seu carrinho está vazio
          </div>
        ) : (
          <>
            <div className="p-6 space-y-4 pb-48">
              {items.map((item) => {
                const itemSubtotal = item.price * item.quantity;
                const maxStock =
                  (item as any).stock ?? (item as any).amount ?? Infinity;
                const isMax = item.quantity >= maxStock;
                return (
                  <div
                    key={item.id}
                    className="border border-gray-200 rounded-lg p-4 flex gap-4 hover:shadow-md transition bg-white"
                  >
                    {/* Imagem */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />

                    {/* Detalhes */}
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800 mb-1">
                        {item.name}
                      </h4>

                      {/* Preço Unitário */}
                      <p className="text-sm text-gray-600 mb-2">
                        Preço unitário:{" "}
                        <span className="text-green-600 font-semibold">
                          R$ {item.price.toFixed(2)}
                        </span>
                      </p>

                      {/* Controle de quantidade */}
                      <div className="flex gap-2 mb-3 items-center">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="bg-gray-400 px-2 py-1 rounded hover:bg-gray-500 transition cursor-pointer"
                        >
                          −
                        </button>
                        <span className="px-3 py-1 bg-gray-300 rounded text-green-900 text-sm font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="bg-gray-400 px-2 py-1 rounded hover:bg-gray-500 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                          disabled={isMax}
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="ml-auto text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded transition cursor-pointer"
                        >
                          🗑️
                        </button>
                      </div>

                      {/* Subtotal do Item */}
                      <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                        <span className="text-sm text-gray-600">Subtotal:</span>
                        <span className="font-bold text-green-600">
                          R$ {itemSubtotal.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Resumo e Total */}
            <div className="fixed bottom-0 right-0 w-full max-w-sm bg-white border-t border-gray-200 shadow-lg">
              <div className="p-6 space-y-4">
                {/* Quantidade total de itens */}
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Total de itens:</span>
                  <span className="font-semibold">
                    {items.reduce((sum, item) => sum + item.quantity, 0)}{" "}
                    produto(s)
                  </span>
                </div>

                {/* Separador */}
                <div className="border-t border-gray-200"></div>

                {/* Subtotal */}
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="font-medium text-green-700">R$ {total.toFixed(2)}</span>
                </div>

                {/* Frete (opcional) */}
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Frete:</span>
                  <span className="font-medium text-green-600">Grátis</span>
                </div>

                {/* Separador Final */}
                <div className="border-t-2 border-gray-300"></div>

                {/* Total Final */}
                <div className="flex justify-between text-lg font-bold">
                  <span className="text-gray-800">Total:</span>
                  <span className="text-green-600">R$ {total.toFixed(2)}</span>
                </div>

                {/* Botão Checkout */}
                <button className="w-full bg-green-500 text-white py-3 rounded-lg font-bold hover:bg-green-600 transition shadow-md cursor-pointer">
                  Ir para Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
