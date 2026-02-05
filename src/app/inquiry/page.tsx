"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function InquiryPage() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Logic to send data to backend Would go here
        console.log("Inquiry submitted");
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
                <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full text-center">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Send className="h-8 w-8" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Request Sent!</h2>
                    <p className="text-gray-600 mb-6">
                        Thank you for your interest. Our team will review your requirements and get back to you with a wholesale quote shortly.
                    </p>
                    <button
                        onClick={() => setSubmitted(false)}
                        className="text-green-600 font-medium hover:underline"
                    >
                        Submit another request
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-16">
            <div className="container mx-auto px-4 max-w-2xl">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Wholesale Inquiry</h1>
                    <p className="text-gray-600">
                        Looking for bulk supplies of raw materials or dairy? Fill out the form below for a custom quote.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Business Name</label>
                            <input required type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" placeholder="Enter business name" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Contact Person</label>
                            <input required type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" placeholder="Your name" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                        <input required type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" placeholder="+91 00000 00000" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Requirement Details</label>
                        <textarea required rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" placeholder="Tell us what products and quantities you need..." />
                    </div>

                    <button type="submit" className="w-full flex items-center justify-center py-4 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors">
                        Send Request
                        <Send className="ml-2 h-5 w-5" />
                    </button>
                </form>
            </div>
        </div>
    );
}
