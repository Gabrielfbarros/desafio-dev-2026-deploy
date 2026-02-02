"use client";

import React, { createContext, useContext } from "react";
import { Product } from "@/types/product";
import {useCart} from "./useCart";

interface CartContextType {
    items: (Product & { quantity: number })[];
    addItem: (product: Product, quantity?: number) => void;
    removeItem: (productId: number) => void;
    updateQuantity: (productId: number, quantity: number) => void;
    total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({children}: {children: React.ReactNode}) {
    const cart = useCart();
    return (
        <CartContext.Provider value={cart}>
            {children}
        </CartContext.Provider>
    );
}

export function useCartContext() {
    const context = useContext(CartContext);
    if(!context) {
        throw new Error ('useCartContext deve ser usado dentro de CartProvider')
    }
    return context;
}
