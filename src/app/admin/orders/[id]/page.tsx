"use client";

import { MOCK_ORDERS } from "@/lib/admin/mockData";
import { ArrowLeft, MapPin, Phone, User, Package, Calendar } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useParams } from "next/navigation";

export default function OrderDetailPage() {
    const params = useParams();
    const orderId = params.id as string;

    const order = MOCK_ORDERS.find(o => o.id === orderId);
    const [status, setStatus] = useState(order?.status || "pending");

    if (!order) {
        return (
            <div className="p-8">
                <div className="text-center py-20">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Not Found</h2>
                    <p className="text-gray-500 mb-6">The order you're looking for doesn't exist.</p>
                    <Link href="/admin/orders" className="text-green-600 hover:text-green-700 font-medium">
                        ← Back to Orders
                    </Link>
                </div>
            </div>
        );
    }

    const handleStatusUpdate = () => {
        // In real app, this would update Firestore
        alert(`Order ${orderId} status updated to: ${status}`);
    };

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <Link href="/admin/orders" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4">
                    <ArrowLeft className="h-4 w-4" />
                    Back to Orders
                </Link>
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Order {order.id}</h1>
                        <p className="text-gray-500">Placed on {new Date(order.createdAt).toLocaleString()}</p>
                    </div>
                    <span className={`px-4 py-2 rounded-full text-sm font-medium ${status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                                status === 'delivered' ? 'bg-green-100 text-green-800' :
                                    'bg-gray-100 text-gray-800'
                        }`}>
                        {status}
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Order Details */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Customer Info */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Customer Information</h2>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3">
                                <User className="h-5 w-5 text-gray-400" />
                                <div>
                                    <p className="text-sm text-gray-500">Name</p>
                                    <p className="font-medium text-gray-900">{order.customer_name}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="h-5 w-5 text-gray-400" />
                                <div>
                                    <p className="text-sm text-gray-500">Phone</p>
                                    <p className="font-medium text-gray-900">{order.customer_phone}</p>
                                </div>
                            </div>
                            {order.delivery_location && (
                                <div className="flex items-start gap-3">
                                    <MapPin className="h-5 w-5 text-gray-400 mt-1" />
                                    <div>
                                        <p className="text-sm text-gray-500">Delivery Address</p>
                                        <p className="font-medium text-gray-900">{order.delivery_location.address}</p>
                                        <p className="text-xs text-gray-400 mt-1">
                                            Coordinates: {order.delivery_location.lat}, {order.delivery_location.lng}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Order Items */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Order Items</h2>
                        <div className="space-y-4">
                            {order.items.map((item, index) => (
                                <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                                    <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden shrink-0">
                                        {item.image_url ? (
                                            <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <Package className="h-6 w-6 text-gray-400" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium text-gray-900">{item.name}</p>
                                        <p className="text-sm text-gray-500">
                                            ₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-gray-900">₹{item.price * item.quantity}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Order Summary */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>
                        <div className="space-y-3">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>₹{order.subtotal}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>GST (5%)</span>
                                <span>₹{order.gst_total}</span>
                            </div>
                            <div className="border-t border-gray-200 pt-3 flex justify-between font-bold text-gray-900 text-lg">
                                <span>Total</span>
                                <span>₹{order.total_amount}</span>
                            </div>
                            <div className="pt-3 border-t border-gray-200">
                                <p className="text-sm text-gray-500">Order Type</p>
                                <span className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-medium ${order.order_type === 'wholesale'
                                        ? 'bg-amber-100 text-amber-800'
                                        : 'bg-blue-100 text-blue-800'
                                    }`}>
                                    {order.order_type}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Status Update */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Update Status</h2>
                        <div className="space-y-4">
                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value as any)}
                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                            >
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="delivered">Delivered</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                            <button
                                onClick={handleStatusUpdate}
                                className="w-full py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors"
                            >
                                Update Status
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
