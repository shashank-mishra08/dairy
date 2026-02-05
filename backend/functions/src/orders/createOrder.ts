import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

const db = admin.firestore();

interface OrderItem {
    product_id: string;
    name: string;
    quantity: number;
    price: number;
    gst_rate: number;
    image_url?: string;
}

interface CreateOrderData {
    customer_name: string;
    customer_phone: string;
    items: OrderItem[];
    delivery_location: {
        lat: number;
        lng: number;
        address: string;
    };
    order_type: 'retail' | 'wholesale';
}

/**
 * Create a new order
 * Validates stock and creates order document
 */
export const createOrder = functions.https.onCall(async (data: CreateOrderData, context) => {
    try {
        // Validate items and check stock
        for (const item of data.items) {
            const productDoc = await db.collection('products').doc(item.product_id).get();

            if (!productDoc.exists) {
                throw new functions.https.HttpsError('not-found', `Product ${item.product_id} not found`);
            }

            const product = productDoc.data();
            if (product && product.stock_quantity < item.quantity) {
                throw new functions.https.HttpsError(
                    'failed-precondition',
                    `Insufficient stock for ${item.name}. Available: ${product.stock_quantity}`
                );
            }
        }

        // Calculate totals
        const subtotal = data.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const gst_total = data.items.reduce((sum, item) => {
            return sum + (item.price * item.quantity * item.gst_rate);
        }, 0);
        const total_amount = subtotal + gst_total;

        // Create order
        const orderRef = await db.collection('orders').add({
            customer_id: context.auth?.uid || 'guest',
            customer_name: data.customer_name,
            customer_phone: data.customer_phone,
            items: data.items,
            subtotal,
            gst_total,
            total_amount,
            status: 'pending',
            delivery_location: data.delivery_location,
            order_type: data.order_type,
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
        });

        functions.logger.info(`Order created: ${orderRef.id}`);

        return {
            success: true,
            orderId: orderRef.id,
            total: total_amount
        };
    } catch (error: any) {
        functions.logger.error('Error creating order:', error);
        throw new functions.https.HttpsError('internal', error.message);
    }
});

/**
 * Update order status
 * Admin only - reduces stock when order is delivered
 */
export const updateOrderStatus = functions.https.onCall(async (data: { orderId: string; status: string }, context) => {
    // Check if user is admin
    if (!context.auth || !context.auth.token.admin) {
        throw new functions.https.HttpsError('permission-denied', 'Admin access required');
    }

    try {
        const orderRef = db.collection('orders').doc(data.orderId);
        const orderDoc = await orderRef.get();

        if (!orderDoc.exists) {
            throw new functions.https.HttpsError('not-found', 'Order not found');
        }

        const order = orderDoc.data();
        const oldStatus = order?.status;

        // Update order status
        await orderRef.update({
            status: data.status,
            updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        });

        // If status changed to 'delivered', reduce stock
        if (data.status === 'delivered' && oldStatus !== 'delivered' && order) {
            const batch = db.batch();

            for (const item of order.items) {
                const productRef = db.collection('products').doc(item.product_id);
                batch.update(productRef, {
                    stock_quantity: admin.firestore.FieldValue.increment(-item.quantity)
                });
            }

            await batch.commit();
            functions.logger.info(`Stock reduced for order: ${data.orderId}`);
        }

        return { success: true };
    } catch (error: any) {
        functions.logger.error('Error updating order status:', error);
        throw new functions.https.HttpsError('internal', error.message);
    }
});
