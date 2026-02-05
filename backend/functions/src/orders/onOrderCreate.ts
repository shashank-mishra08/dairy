import * as functions from 'firebase-functions';

/**
 * Triggered when a new order is created in Firestore
 * Sends notifications to admin
 */
export const onOrderCreate = functions.firestore
    .document('orders/{orderId}')
    .onCreate(async (snap, context) => {
        const order = snap.data();
        const orderId = context.params.orderId;

        functions.logger.info(`New order created: ${orderId}`, order);

        // TODO: Send email notification to admin
        // await sendEmailToAdmin({
        //   subject: `New Order: ${orderId}`,
        //   body: `Customer: ${order.customer_name}\nTotal: ₹${order.total_amount}`
        // });

        // TODO: Send SMS to customer
        // await sendSMS(order.customer_phone, `Your order ${orderId} has been received!`);

        return null;
    });
