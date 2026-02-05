import Link from "next/link";
import { ArrowRight, Star, Truck, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 to-green-100 py-20 lg:py-32 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-6">
              Fresh from Bardiha, <br />
              <span className="text-green-600">Straight to You.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl">
              Dhriti Enterprises serves Kushinagar with premium dairy, bakery items, and agricultural raw materials.
              Reliable wholesale supplies and fresh retail products.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/shop" className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl">
                Shop Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link href="/inquiry" className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-green-700 bg-white border border-green-200 rounded-lg hover:bg-green-50 transition-colors">
                Wholesale Inquiry
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-green-200 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-72 h-72 bg-yellow-200 rounded-full blur-3xl opacity-30"></div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Dhriti Enterprises?</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">We are a registered Micro-enterprise committed to quality and trust.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <Truck className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Local Delivery</h3>
              <p className="text-gray-600">
                Fast delivery within our service radius in Kushinagar. We ensure your dairy reaches you fresh.
              </p>
            </div>

            <div className="p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Verified Quality</h3>
              <p className="text-gray-600">
                Registered under UDYAM and GST. We adhere to high standards for all our agricultural products.
              </p>
            </div>

            <div className="p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-6">
                <Star className="h-6 w-6 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Wholesale Rates</h3>
              <p className="text-gray-600">
                Competitive pricing for B2B partners. Bulk orders for raw materials available on request.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Partner with us for your business</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Whether you run a bakery, a restaurant, or a retail shop, we have the raw materials and supplies you need.
          </p>
          <Link href="/contact" className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-gray-900 bg-green-400 rounded-lg hover:bg-green-500 transition-colors">
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
}
