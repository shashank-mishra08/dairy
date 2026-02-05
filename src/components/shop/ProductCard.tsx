"use client";

import { Product } from "@/types";
import { Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
    product: Product;
    onAddToCart?: (product: Product) => void;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { addToCart } = useCart();
    const isWholesale = product.sale_type === 'wholesale';

    return (
        <div className="group relative bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300">
            {/* Image Placeholder */}
            <div className="aspect-square bg-gray-100 relative overflow-hidden">
                {product.image_url ? (
                    <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-50">
                        No Image
                    </div>
                )}

                {/* Quantity Badge */}
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-medium text-gray-700 shadow-sm border border-gray-100">
                    {product.unit}
                </div>

                {/* Wholesale Badge */}
                {isWholesale && (
                    <div className="absolute top-3 right-3 bg-amber-100 text-amber-800 px-2 py-1 rounded-md text-xs font-bold shadow-sm border border-amber-200">
                        Wholesale
                    </div>
                )}
            </div>

            <div className="p-5">
                <div className="mb-2">
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">{product.category}</p>
                    <h3 className="font-bold text-gray-900 text-lg group-hover:text-green-700 transition-colors line-clamp-1">{product.name}</h3>
                </div>

                <div className="flex items-end justify-between mt-4">
                    <div className="flex flex-col">
                        <span className="text-xs text-gray-400 mb-0.5">Price</span>
                        <span className="text-xl font-bold text-gray-900">
                            ₹{isWholesale ? product.price_wholesale : product.price_retail}
                        </span>
                    </div>

                    <button
                        onClick={() => addToCart(product)}
                        className="flex items-center justify-center w-10 h-10 rounded-full bg-green-50 text-green-600 hover:bg-green-600 hover:text-white transition-all shadow-sm"
                        aria-label="Add to cart"
                    >
                        <Plus className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </div>
    );
}
