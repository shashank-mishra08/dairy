import { Award, Factory, Users } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="bg-white min-h-screen py-16">
            <div className="container mx-auto px-4 md:px-6">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">About Dhriti Enterprises</h1>
                    <p className="text-xl text-gray-600">
                        A trusted name in Kushinagar for quality dairy and agricultural products.
                    </p>
                </div>

                {/* Core Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
                    <div className="relative h-96 bg-green-100 rounded-2xl overflow-hidden shadow-lg">
                        {/* Placeholder for business image */}
                        <div className="absolute inset-0 flex items-center justify-center text-green-800 font-bold bg-green-50">
                            Business Image / Storefront
                        </div>
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Story</h2>
                        <p className="text-gray-600 mb-4 leading-relaxed">
                            Founded by <strong>Sonu Yadav</strong>, Dhriti Enterprises has grown from a small local supplier to a registered Micro-enterprise (Udyam ID: UDYAM-UP-47-0024074). We are dedicated to bridging the gap between farmers and consumers, ensuring fair prices and fresh products.
                        </p>
                        <p className="text-gray-600 mb-8 leading-relaxed">
                            Our operations cover both retail supply of dairy essentials like milk, curd, and eggs, as well as wholesale distribution of raw materials to local bakeries and businesses.
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-start gap-4">
                                <Award className="h-6 w-6 text-green-600 shrink-0" />
                                <div>
                                    <h4 className="font-bold text-gray-900">Government Registered</h4>
                                    <p className="text-sm text-gray-500">Fully compliant with GST and MSME regulations.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Factory className="h-6 w-6 text-green-600 shrink-0" />
                                <div>
                                    <h4 className="font-bold text-gray-900">Direct Sourcing</h4>
                                    <p className="text-sm text-gray-500">We source directly from local farms to ensure freshness.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats/Info */}
                <div className="bg-gray-900 rounded-2xl p-8 md:p-12 text-white text-center">
                    <h3 className="text-2xl font-bold mb-8">Business Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-4 border border-gray-700 rounded-lg">
                            <p className="text-gray-400 text-sm uppercase tracking-wider mb-2">Registration Type</p>
                            <p className="text-xl font-bold">Micro Enterprise</p>
                        </div>
                        <div className="p-4 border border-gray-700 rounded-lg">
                            <p className="text-gray-400 text-sm uppercase tracking-wider mb-2">Location</p>
                            <p className="text-xl font-bold">Kushinagar, UP</p>
                        </div>
                        <div className="p-4 border border-gray-700 rounded-lg">
                            <p className="text-gray-400 text-sm uppercase tracking-wider mb-2">Key Activities</p>
                            <p className="text-xl font-bold">Retail & Wholesale Trade</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
