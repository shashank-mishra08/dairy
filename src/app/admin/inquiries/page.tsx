"use client";

import { useState } from "react";
import { MOCK_INQUIRIES } from "@/lib/admin/mockData";
import { Phone, User, Calendar, MessageSquare } from "lucide-react";

export default function InquiriesPage() {
    const [inquiries, setInquiries] = useState(MOCK_INQUIRIES);

    const updateStatus = (id: string, newStatus: string) => {
        setInquiries(prev => prev.map(inq =>
            inq.id === id ? { ...inq, status: newStatus as any } : inq
        ));
    };

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Wholesale Inquiries</h1>
                <p className="text-gray-500">Manage customer inquiries and bulk order requests</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500 mb-1">Total Inquiries</p>
                    <p className="text-3xl font-bold text-gray-900">{inquiries.length}</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500 mb-1">New</p>
                    <p className="text-3xl font-bold text-blue-600">{inquiries.filter(i => i.status === 'new').length}</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500 mb-1">Contacted</p>
                    <p className="text-3xl font-bold text-yellow-600">{inquiries.filter(i => i.status === 'contacted').length}</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500 mb-1">Quoted</p>
                    <p className="text-3xl font-bold text-green-600">{inquiries.filter(i => i.status === 'quoted').length}</p>
                </div>
            </div>

            {/* Inquiries List */}
            <div className="space-y-4">
                {inquiries.map((inquiry) => (
                    <div key={inquiry.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <h3 className="text-xl font-bold text-gray-900">{inquiry.businessName}</h3>
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${inquiry.status === 'new' ? 'bg-blue-100 text-blue-800' :
                                            inquiry.status === 'contacted' ? 'bg-yellow-100 text-yellow-800' :
                                                inquiry.status === 'quoted' ? 'bg-green-100 text-green-800' :
                                                    'bg-gray-100 text-gray-800'
                                        }`}>
                                        {inquiry.status}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-500 mb-4">Inquiry ID: {inquiry.id}</p>
                            </div>
                            <div className="text-right text-sm text-gray-500">
                                <Calendar className="h-4 w-4 inline mr-1" />
                                {new Date(inquiry.createdAt).toLocaleDateString()}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="flex items-center gap-3">
                                <User className="h-5 w-5 text-gray-400" />
                                <div>
                                    <p className="text-xs text-gray-500">Contact Person</p>
                                    <p className="font-medium text-gray-900">{inquiry.contactPerson}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="h-5 w-5 text-gray-400" />
                                <div>
                                    <p className="text-xs text-gray-500">Phone</p>
                                    <p className="font-medium text-gray-900">{inquiry.phone}</p>
                                </div>
                            </div>
                        </div>

                        <div className="mb-4">
                            <div className="flex items-start gap-3">
                                <MessageSquare className="h-5 w-5 text-gray-400 mt-1" />
                                <div className="flex-1">
                                    <p className="text-xs text-gray-500 mb-1">Requirements</p>
                                    <p className="text-gray-900">{inquiry.requirements}</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3 pt-4 border-t border-gray-100">
                            <select
                                value={inquiry.status}
                                onChange={(e) => updateStatus(inquiry.id, e.target.value)}
                                className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-sm"
                            >
                                <option value="new">New</option>
                                <option value="contacted">Contacted</option>
                                <option value="quoted">Quoted</option>
                                <option value="closed">Closed</option>
                            </select>
                            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">
                                Add Note
                            </button>
                            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                                Send Quote
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {inquiries.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-gray-500">No inquiries yet.</p>
                </div>
            )}
        </div>
    );
}
