import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

/**
 * Triggered when a new user is created in Firebase Auth
 * Sets custom claims for admin users
 */
export const onUserCreate = functions.auth.user().onCreate(async (user) => {
    const email = user.email;

    if (!email) return;

    // Check if this is an admin email
    const adminEmails = [
        'admin@dhritienterprises.com',
        'sonu@dhritienterprises.com'
    ];

    if (adminEmails.includes(email.toLowerCase())) {
        try {
            // Set custom admin claim
            await admin.auth().setCustomUserClaims(user.uid, { admin: true });

            functions.logger.info(`Admin claim set for user: ${email}`);

            // Optionally: Send welcome email
            // await sendWelcomeEmail(email);
        } catch (error) {
            functions.logger.error('Error setting admin claim:', error);
        }
    }
});
