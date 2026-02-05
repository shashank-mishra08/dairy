"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth/useAuth';

export default function AdminGuard({ children }: { children: React.ReactNode }) {
    const { currentUser, isAdmin, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading) {
            if (!currentUser) {
                // Not logged in, redirect to login
                router.push('/admin/login');
            } else if (!isAdmin) {
                // Logged in but not admin, redirect to home
                router.push('/');
            }
        }
    }, [currentUser, isAdmin, loading, router]);

    // Show loading state
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    // Show nothing while redirecting
    if (!currentUser || !isAdmin) {
        return null;
    }

    // User is authenticated and is admin
    return <>{children}</>;
}
