import {
    signInWithEmailAndPassword,
    signOut as firebaseSignOut,
    sendPasswordResetEmail,
    RecaptchaVerifier,
    signInWithPhoneNumber,
    ConfirmationResult,
    User
} from 'firebase/auth';
import { auth } from '@/lib/firebase';

export class AuthService {
    private confirmationResult: ConfirmationResult | null = null;

    /**
     * Sign in admin with email and password
     */
    async signInWithEmail(email: string, password: string): Promise<User> {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);

            // Check if user has admin claim
            const idTokenResult = await userCredential.user.getIdTokenResult();
            if (!idTokenResult.claims.admin) {
                await this.signOut();
                throw new Error('Unauthorized: Admin access required');
            }

            return userCredential.user;
        } catch (error: any) {
            throw new Error(this.getErrorMessage(error.code));
        }
    }

    /**
     * Sign out current user
     */
    async signOut(): Promise<void> {
        try {
            await firebaseSignOut(auth);
        } catch (error: any) {
            throw new Error('Failed to sign out');
        }
    }

    /**
     * Send password reset email
     */
    async sendPasswordResetEmail(email: string): Promise<void> {
        try {
            await sendPasswordResetEmail(auth, email);
        } catch (error: any) {
            throw new Error(this.getErrorMessage(error.code));
        }
    }

    /**
     * Initialize phone verification (for password reset)
     */
    async initPhoneVerification(phoneNumber: string, recaptchaContainerId: string): Promise<void> {
        try {
            const recaptchaVerifier = new RecaptchaVerifier(auth, recaptchaContainerId, {
                size: 'invisible',
            });

            this.confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, recaptchaVerifier);
        } catch (error: any) {
            throw new Error(this.getErrorMessage(error.code));
        }
    }

    /**
     * Verify phone OTP code
     */
    async verifyPhoneCode(code: string): Promise<User> {
        try {
            if (!this.confirmationResult) {
                throw new Error('Phone verification not initiated');
            }

            const result = await this.confirmationResult.confirm(code);
            return result.user;
        } catch (error: any) {
            throw new Error('Invalid verification code');
        }
    }

    /**
     * Get current authenticated user
     */
    getCurrentUser(): User | null {
        return auth.currentUser;
    }

    /**
     * Check if current user is admin
     */
    async isAdmin(): Promise<boolean> {
        const user = this.getCurrentUser();
        if (!user) return false;

        try {
            const idTokenResult = await user.getIdTokenResult();
            return !!idTokenResult.claims.admin;
        } catch {
            return false;
        }
    }

    /**
     * Convert Firebase error codes to user-friendly messages
     */
    private getErrorMessage(errorCode: string): string {
        switch (errorCode) {
            case 'auth/invalid-email':
                return 'Invalid email address';
            case 'auth/user-disabled':
                return 'This account has been disabled';
            case 'auth/user-not-found':
                return 'No account found with this email';
            case 'auth/wrong-password':
                return 'Incorrect password';
            case 'auth/too-many-requests':
                return 'Too many failed attempts. Please try again later';
            case 'auth/network-request-failed':
                return 'Network error. Please check your connection';
            default:
                return 'Authentication failed. Please try again';
        }
    }
}

export const authService = new AuthService();
