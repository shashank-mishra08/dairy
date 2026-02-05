import * as admin from 'firebase-admin';

// Initialize Firebase Admin
admin.initializeApp();

// Export all functions
export { onUserCreate } from './auth/onCreate';
export { createOrder, updateOrderStatus } from './orders/createOrder';
export { onOrderCreate } from './orders/onOrderCreate';
export { addProduct, updateProduct, deleteProduct } from './products/productFunctions';
export { updateStock } from './products/updateStock';
