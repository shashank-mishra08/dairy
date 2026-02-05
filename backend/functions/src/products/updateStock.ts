import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

const db = admin.firestore();

/**
 * Update product stock (Admin only)
 * Logs stock history
 */
export const updateStock = functions.https.onCall(async (
    data: { productId: string; adjustment: number; reason: string },
    context
) => {
    if (!context.auth || !context.auth.token.admin) {
        throw new functions.https.HttpsError('permission-denied', 'Admin access required');
    }

    try {
        const productRef = db.collection('products').doc(data.productId);
        const productDoc = await productRef.get();

        if (!productDoc.exists) {
            throw new functions.https.HttpsError('not-found', 'Product not found');
        }

        const currentStock = productDoc.data()?.stock_quantity || 0;
        const newStock = Math.max(0, currentStock + data.adjustment);

        // Update stock
        await productRef.update({
            stock_quantity: newStock,
            updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        });

        // Log stock history
        await db.collection('stock_history').add({
            productId: data.productId,
            productName: productDoc.data()?.name,
            previousStock: currentStock,
            adjustment: data.adjustment,
            newStock,
            reason: data.reason,
            adminId: context.auth.uid,
            timestamp: admin.firestore.FieldValue.serverTimestamp(),
        });

        functions.logger.info(`Stock updated for product ${data.productId}: ${currentStock} → ${newStock}`);

        return { success: true, newStock };
    } catch (error: any) {
        functions.logger.error('Error updating stock:', error);
        throw new functions.https.HttpsError('internal', error.message);
    }
});
