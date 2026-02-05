import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-100 border-t border-gray-800">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand Info */}
                    <div>
                        <h3 className="text-xl font-bold text-green-400 mb-4">Dhriti Enterprises</h3>
                        <p className="text-gray-400 text-sm leading-relaxed mb-4">
                            Your trusted partner for fresh dairy, bakery products, and agricultural raw materials.
                            Serving Retail & Wholesale customers in Kushinagar.
                        </p>
                        <p className="text-xs text-gray-500">
                            UDYAM-UP-47-0024074 <br />
                            Prop. Sonu Yadav
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold text-white mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link href="/shop" className="hover:text-green-400 transition-colors">Shop All Products</Link></li>
                            <li><Link href="/inquiry" className="hover:text-green-400 transition-colors">Wholesale Inquiry</Link></li>
                            <li><Link href="/about" className="hover:text-green-400 transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="hover:text-green-400 transition-colors">Contact Support</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="font-semibold text-white mb-4">Contact Us</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li className="flex items-start gap-3">
                                <MapPin className="h-5 w-5 text-green-500 shrink-0" />
                                <span>
                                    Near Degree College, Bardiha,<br />
                                    Kushinagar, Uttar Pradesh - 274304
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="h-5 w-5 text-green-500 shrink-0" />
                                <span>+91 99999 99999</span> {/* Placeholder for phone */}
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="h-5 w-5 text-green-500 shrink-0" />
                                <span>contact@dhritienterprises.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 text-center text-xs text-gray-500">
                    <p>&copy; {new Date().getFullYear()} M/S Dhriti Enterprises. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
