"use client";

import Link from "next/link";
import { ShoppingCart, Menu, User, LogOut } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/lib/auth/useAuth";

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { items } = useCart();
    const { currentUser, logout } = useAuth();

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <span className="text-xl font-bold text-green-700">Dhriti Enterprises</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        <Link href="/" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors">
                            Home
                        </Link>
                        <Link href="/shop" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors">
                            Shop (Retail & Wholesale)
                        </Link>
                        <Link href="/about" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors">
                            About Us
                        </Link>
                        <Link href="/contact" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors">
                            Contact
                        </Link>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        <Link href="/cart" className="relative p-2 text-gray-700 hover:bg-gray-100 rounded-full transition-colors" aria-label="Cart">
                            <ShoppingCart className="h-5 w-5" />
                            {/* Cart Badge */}
                            {items.length > 0 && (
                                <span className="absolute top-0 right-0 h-4 w-4 bg-green-600 rounded-full text-[10px] font-bold text-white flex items-center justify-center">
                                    {items.length}
                                </span>
                            )}
                        </Link>

                        {/* User Menu */}
                        {currentUser ? (
                            <div className="hidden md:flex items-center gap-2">
                                <span className="text-sm text-gray-600">
                                    {currentUser.email?.split('@')[0]}
                                </span>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:text-red-600 transition-colors"
                                >
                                    <LogOut className="h-4 w-4" />
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <Link href="/login" className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-full hover:bg-green-700 transition-colors">
                                <User className="h-4 w-4" />
                                Login
                            </Link>
                        )}

                        <button
                            className="md:hidden p-2 text-gray-700"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            <Menu className="h-6 w-6" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden border-t border-gray-200 bg-white px-4 py-4 space-y-4">
                    <Link href="/" className="block text-sm font-medium text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
                    <Link href="/shop" className="block text-sm font-medium text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>Shop</Link>
                    <Link href="/about" className="block text-sm font-medium text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
                    <Link href="/contact" className="block text-sm font-medium text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>

                    {currentUser ? (
                        <>
                            <div className="text-sm text-gray-600 pt-2 border-t">
                                Logged in as: {currentUser.email}
                            </div>
                            <button
                                onClick={() => {
                                    handleLogout();
                                    setIsMobileMenuOpen(false);
                                }}
                                className="block w-full text-center px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <Link href="/login" className="block w-full text-center px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg">Login</Link>
                    )}
                </div>
            )}
        </nav>
    );
}
