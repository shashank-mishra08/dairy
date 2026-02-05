import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

const db = admin.firestore();

interface ProductData {
    name: string;
    category: 'dairy' | 'bakery' | 'raw_material' | 'eggs';
    sale_type: 'retail' | 'wholesale' | 'both';
    price_retail: number;
    price_wholesale: number;
    stock_quantity: number;
    unit: 'kg' | 'liter' | 'piece' | 'packet';
    nic_code?: string;
    image_url?: string;
}

/**
 * Add a new product (Admin only)
 */
export const addProduct = functions.https.onCall(async (data: ProductData, context) => {
    // Check admin auth
    if (!context.auth || !context.auth.token.admin) {
        throw new functions.https.HttpsError('permission-denied', 'Admin access required');
    }

    try {
        const productRef = await db.collection('products').add({
            ...data,
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
        });

        functions.logger.info(`Product added: ${productRef.id}`);
        return { success: true, productId: productRef.id };
    } catch (error: any) {
        functions.logger.error('Error adding product:', error);
        throw new functions.https.HttpsError('internal', error.message);
    }
});

/**
 * Update an existing product (Admin only)
 */
export const updateProduct = functions.https.onCall(async (data: { productId: string; updates: Partial<ProductData> }, context) => {
    if (!context.auth || !context.auth.token.admin) {
        throw new functions.https.HttpsError('permission-denied', 'Admin access required');
    }

    try {
        await db.collection('products').doc(data.productId).update({
            ...data.updates,
            updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        });

        functions.logger.info(`Product updated: ${data.productId}`);
        return { success: true };
    } catch (error: any) {
        functions.logger.error('Error updating product:', error);
        throw new functions.https.HttpsError('internal', error.message);
    }
});

/**
 * Delete a product (Admin only)
 */
export const deleteProduct = functions.https.onCall(async (data: { productId: string }, context) => {
    if (!context.auth || !context.auth.token.admin) {
        throw new functions.https.HttpsError('permission-denied', 'Admin access required');
    }

    try {
        await db.collection('products').doc(data.productId).delete();

        functions.logger.info(`Product deleted: ${data.productId}`);
        return { success: true };
    } catch (error: any) {
        functions.logger.error('Error deleting product:', error);
        throw new functions.https.HttpsError('internal', error.message);
    }
});
