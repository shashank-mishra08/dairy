"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { authService } from './authService';

interface AuthContextType {
    currentUser: User | null;
    loading: boolean;
    isAdmin: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        // Set a timeout to prevent infinite loading
        const timeout = setTimeout(() => {
            setLoading(false);
        }, 2000);

        try {
            const unsubscribe = onAuthStateChanged(auth, async (user) => {
                clearTimeout(timeout);
                setCurrentUser(user);

                if (user) {
                    // Check admin status
                    try {
                        const adminStatus = await authService.isAdmin();
                        setIsAdmin(adminStatus);
                    } catch (error) {
                        console.error('Error checking admin status:', error);
                        setIsAdmin(false);
                    }
                } else {
                    setIsAdmin(false);
                }

                setLoading(false);
            });

            return () => {
                clearTimeout(timeout);
                unsubscribe();
            };
        } catch (error) {
            console.error('Firebase auth error:', error);
            clearTimeout(timeout);
            setLoading(false);
        }
    }, []);

    const login = async (email: string, password: string) => {
        await authService.signInWithEmail(email, password);
    };

    const logout = async () => {
        await authService.signOut();
    };

    const resetPassword = async (email: string) => {
        await authService.sendPasswordResetEmail(email);
    };

    const value = {
        currentUser,
        loading,
        isAdmin,
        login,
        logout,
        resetPassword,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
