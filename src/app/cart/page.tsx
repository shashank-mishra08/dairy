"use client";

import { useCart } from "@/context/CartContext";
import { calculateGST } from "@/lib/logic";
import { Trash2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CartPage() {
    const { items, removeFromCart, cartTotal } = useCart();
    const [mounted, setMounted] = useState(false);

    // Prevent hydration error
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>;

    const gstRate = 0.05; // 5% flat for simplicity
    const { gstAmount, total: grandTotal } = calculateGST(cartTotal, gstRate);

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-20 px-4">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Cart is Empty</h2>
                <p className="text-gray-500 mb-8">Looks like you haven't added any fresh products yet.</p>
                <Link href="/shop" className="px-8 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="container mx-auto px-4 md:px-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {items.map((item, index) => (
                            <div key={`${item.product_id}-${index}`} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                                <div className="w-20 h-20 bg-gray-100 rounded-lg shrink-0 overflow-hidden">
                                    {item.image_url ? (
                                        <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">No Img</div>
                                    )}
                                </div>

                                <div className="flex-1">
                                    <h3 className="font-bold text-gray-900 line-clamp-1">{item.name}</h3>
                                    <p className="text-sm text-gray-500">
                                        ₹{item.price} x {item.quantity}
                                    </p>
                                </div>

                                <div className="text-right">
                                    <p className="font-bold text-gray-900">₹{item.price * item.quantity}</p>
                                    <button
                                        onClick={() => removeFromCart(item.product_id)}
                                        className="text-red-500 text-sm hover:underline mt-1 flex items-center justify-end gap-1"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Checkout Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

                            <div className="space-y-4 text-sm">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal</span>
                                    <span>₹{cartTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>GST (5%)</span>
                                    <span>₹{gstAmount.toFixed(2)}</span>
                                </div>
                                <div className="border-t border-gray-100 pt-4 flex justify-between font-bold text-gray-900 text-lg">
                                    <span>Total</span>
                                    <span>₹{grandTotal.toFixed(2)}</span>
                                </div>
                            </div>

                            <button className="w-full mt-8 py-4 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-colors shadow-lg hover:shadow-green-200">
                                Proceed to Checkout
                            </button>

                            <p className="text-xs text-center text-gray-400 mt-4">
                                Secure checkout powered by Stripe/Razorpay logic
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
