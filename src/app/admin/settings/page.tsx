"use client";

import { useState } from "react";
import { Save, MapPin, Phone, Mail, Percent, Truck } from "lucide-react";

export default function SettingsPage() {
    const [settings, setSettings] = useState({
        businessName: "Dhriti Enterprises",
        ownerName: "Sonu Yadav",
        phone: "+91 99999 99999",
        email: "contact@dhritienterprises.com",
        address: "Near Degree College, Bardiha, Kushinagar, UP - 274304",
        deliveryRadius: 15,
        gstRate: 5,
        udyamId: "UDYAM-UP-47-0024074",
        gstin: "09AFXPY8306H1ZH"
    });

    const handleSave = () => {
        alert("Settings saved successfully!");
    };

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
                <p className="text-gray-500">Manage your business information and preferences</p>
            </div>

            <div className="max-w-4xl">
                {/* Business Information */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Business Information</h2>

                    <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Business Name</label>
                                <input
                                    type="text"
                                    value={settings.businessName}
                                    onChange={(e) => setSettings({ ...settings, businessName: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Owner Name</label>
                                <input
                                    type="text"
                                    value={settings.ownerName}
                                    onChange={(e) => setSettings({ ...settings, ownerName: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <Phone className="h-4 w-4 inline mr-1" />
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    value={settings.phone}
                                    onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <Mail className="h-4 w-4 inline mr-1" />
                                    Email
                                </label>
                                <input
                                    type="email"
                                    value={settings.email}
                                    onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                <MapPin className="h-4 w-4 inline mr-1" />
                                Address
                            </label>
                            <textarea
                                value={settings.address}
                                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                                rows={3}
                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">UDYAM ID</label>
                                <input
                                    type="text"
                                    value={settings.udyamId}
                                    disabled
                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-gray-50 text-gray-600"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">GSTIN</label>
                                <input
                                    type="text"
                                    value={settings.gstin}
                                    disabled
                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-gray-50 text-gray-600"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Operational Settings */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Operational Settings</h2>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                <Truck className="h-4 w-4 inline mr-1" />
                                Delivery Radius (km)
                            </label>
                            <input
                                type="number"
                                value={settings.deliveryRadius}
                                onChange={(e) => setSettings({ ...settings, deliveryRadius: parseInt(e.target.value) })}
                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                            />
                            <p className="text-xs text-gray-500 mt-1">Maximum distance for delivery from your shop location</p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                <Percent className="h-4 w-4 inline mr-1" />
                                Default GST Rate (%)
                            </label>
                            <input
                                type="number"
                                value={settings.gstRate}
                                onChange={(e) => setSettings({ ...settings, gstRate: parseInt(e.target.value) })}
                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                            />
                            <p className="text-xs text-gray-500 mt-1">Applied to all products by default</p>
                        </div>
                    </div>
                </div>

                {/* Save Button */}
                <div className="flex justify-end">
                    <button
                        onClick={handleSave}
                        className="flex items-center gap-2 px-8 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors shadow-lg"
                    >
                        <Save className="h-5 w-5" />
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
}
