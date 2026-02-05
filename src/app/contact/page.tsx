import { MapPin, Phone, Mail } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="bg-gray-50 min-h-screen py-16">
            <div className="container mx-auto px-4 md:px-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-12 text-center">Contact Us</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Contact Details */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Get in Touch</h2>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                                    <MapPin className="h-6 w-6 text-green-600" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Our Address</h4>
                                    <p className="text-gray-600">
                                        Near Degree College, Bardiha,<br />
                                        Kushinagar, Uttar Pradesh - 274304
                                    </p>
                                    <p className="text-sm text-gray-500 mt-2">Lat: 26.870, Lng: 83.783</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                                    <Phone className="h-6 w-6 text-green-600" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Phone</h4>
                                    <p className="text-gray-600">+91 99999 99999</p>
                                    <p className="text-sm text-gray-500">Mon - Sat: 9:00 AM - 8:00 PM</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                                    <Mail className="h-6 w-6 text-green-600" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Email</h4>
                                    <p className="text-gray-600">contact@dhritienterprises.com</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map Placeholder */}
                    <div className="bg-gray-200 rounded-2xl overflow-hidden h-96 relative shadow-inner">
                        <iframe
                            width="100%"
                            height="100%"
                            frameBorder="0"
                            scrolling="no"
                            marginHeight={0}
                            marginWidth={0}
                            src="https://maps.google.com/maps?q=26.870,83.783&hl=es;z=14&output=embed"
                            className="absolute inset-0"
                        >
                        </iframe>
                    </div>
                </div>
            </div>
        </div>
    );
}
