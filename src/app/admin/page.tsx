"use client";

import StatsCard from "@/components/admin/StatsCard";
import { MOCK_ORDERS } from "@/lib/admin/mockData";
import { MOCK_PRODUCTS } from "@/lib/mockData";
import {
    ShoppingBag,
    DollarSign,
    Package,
    AlertTriangle,
    Eye,
    Clock
} from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
    // Calculate stats
    const totalOrders = MOCK_ORDERS.length;
    const pendingOrders = MOCK_ORDERS.filter(o => o.status === "pending").length;
    const totalRevenue = MOCK_ORDERS.reduce((sum, order) => sum + order.total_amount, 0);
    const lowStockProducts = MOCK_PRODUCTS.filter(p => p.stock_quantity < 20);

    // Recent orders (last 5)
    const recentOrders = MOCK_ORDERS.slice(0, 5);

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
                <p className="text-gray-500">Welcome back! Here's what's happening with your business.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatsCard
                    title="Total Orders"
                    value={totalOrders}
                    icon={ShoppingBag}
                    trend="+12% from last week"
                    trendUp={true}
                    bgColor="bg-blue-100"
                />
                <StatsCard
                    title="Pending Orders"
                    value={pendingOrders}
                    icon={Clock}
                    bgColor="bg-yellow-100"
                />
                <StatsCard
                    title="Total Revenue"
                    value={`₹${totalRevenue.toLocaleString()}`}
                    icon={DollarSign}
                    trend="+8% from last month"
                    trendUp={true}
                    bgColor="bg-green-100"
                />
                <StatsCard
                    title="Low Stock Items"
                    value={lowStockProducts.length}
                    icon={AlertTriangle}
                    bgColor="bg-red-100"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Orders */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-gray-900">Recent Orders</h2>
                        <Link href="/admin/orders" className="text-sm text-green-600 hover:text-green-700 font-medium">
                            View All →
                        </Link>
                    </div>

                    <div className="space-y-4">
                        {recentOrders.map((order) => (
                            <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-1">
                                        <p className="font-bold text-gray-900">{order.id}</p>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                order.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                                                    order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                                                        'bg-gray-100 text-gray-800'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-600">{order.customer_name} • {order.items.length} items</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-gray-900">₹{order.total_amount}</p>
                                    <Link
                                        href={`/admin/orders/${order.id}`}
                                        className="text-sm text-green-600 hover:underline flex items-center justify-end gap-1 mt-1"
                                    >
                                        <Eye className="h-3 w-3" />
                                        View
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Low Stock Alerts */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-gray-900">Low Stock</h2>
                        <Link href="/admin/inventory" className="text-sm text-green-600 hover:text-green-700 font-medium">
                            Manage →
                        </Link>
                    </div>

                    <div className="space-y-3">
                        {lowStockProducts.length === 0 ? (
                            <p className="text-sm text-gray-500 text-center py-8">All products are well stocked!</p>
                        ) : (
                            lowStockProducts.slice(0, 5).map((product) => (
                                <div key={product.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-100">
                                    <div>
                                        <p className="font-medium text-gray-900 text-sm">{product.name}</p>
                                        <p className="text-xs text-gray-500">{product.category}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-bold text-red-600">{product.stock_quantity} {product.unit}</p>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
