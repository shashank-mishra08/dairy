"use client";

import { useState } from "react";
import ProductCard from "@/components/shop/ProductCard";
import { MOCK_PRODUCTS } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export default function ShopPage() {
    const [activeTab, setActiveTab] = useState<'retail' | 'wholesale'>('retail');

    const filteredProducts = MOCK_PRODUCTS.filter(product => {
        if (product.sale_type === 'both') return true;
        return product.sale_type === activeTab;
    });

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Shop Products</h1>
                        <p className="text-gray-500 mt-1">Browse our range of fresh dairy and raw materials.</p>
                    </div>

                    {/* Tabs */}
                    <div className="flex p-1 bg-white rounded-xl border border-gray-200 shadow-sm">
                        <button
                            onClick={() => setActiveTab('retail')}
                            className={cn(
                                "px-6 py-2 rounded-lg text-sm font-medium transition-all",
                                activeTab === 'retail'
                                    ? "bg-green-600 text-white shadow-sm"
                                    : "text-gray-600 hover:bg-gray-50"
                            )}
                        >
                            Retail (Daily Needs)
                        </button>
                        <button
                            onClick={() => setActiveTab('wholesale')}
                            className={cn(
                                "px-6 py-2 rounded-lg text-sm font-medium transition-all",
                                activeTab === 'wholesale'
                                    ? "bg-green-600 text-white shadow-sm"
                                    : "text-gray-600 hover:bg-gray-50"
                            )}
                        >
                            Wholesale (Business)
                        </button>
                    </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                {filteredProducts.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-gray-500">No products found in this category.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
