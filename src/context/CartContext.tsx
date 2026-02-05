"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { Product, CartItem } from "@/types";

interface CartContextType {
    items: CartItem[];
    addToCart: (product: Product) => void;
    removeFromCart: (productId: string) => void;
    clearCart: () => void;
    cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);

    // Hydrate from local storage on mount
    useEffect(() => {
        const saved = localStorage.getItem("cart");
        if (saved) {
            try {
                setItems(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse cart", e);
            }
        }
    }, []);

    // Save to local storage on change
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(items));
    }, [items]);

    const addToCart = (product: Product) => {
        setItems((prev) => {
            const existing = prev.find((item) => item.product_id === product.id);
            if (existing) {
                return prev.map((item) =>
                    item.product_id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            // Determine price based on sale type context - usually depends on user selection
            // For simplicity, we default to Retail Price currently. 
            // If wholesale, we should ideally know the user intent or passed from card.
            // We will assume retail price by default unless marked otherwise.
            // But typically wholesale is a bulk buy.
            // Let's use retail price for logic unless productId implies bulk.
            // Refactoring Product Card to pass price might be better, or logic here.
            // For MVP, we stick to retail price in cart for basic flow.

            const price = product.sale_type === 'wholesale' ? product.price_wholesale : product.price_retail;

            return [
                ...prev,
                {
                    product_id: product.id,
                    name: product.name,
                    quantity: 1,
                    price: price,
                    gst_rate: 0.05, // Hardcoded 5% for now, can be dynamic
                    image_url: product.image_url
                },
            ];
        });
    };

    const removeFromCart = (productId: string) => {
        setItems((prev) => prev.filter((item) => item.product_id !== productId));
    };

    const clearCart = () => setItems([]);

    const cartTotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    return (
        <CartContext.Provider value={{ items, addToCart, removeFromCart, clearCart, cartTotal }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}
