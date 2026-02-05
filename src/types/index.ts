export type Product = {
    id: string;
    name: string;
    category: 'dairy' | 'bakery' | 'raw_material' | 'eggs';
    sale_type: 'retail' | 'wholesale' | 'both';
    price_retail: number;
    price_wholesale: number;
    stock_quantity: number;
    unit: 'kg' | 'liter' | 'piece' | 'packet';
    nic_code: string;
    image_url: string;
    description?: string;
};

export type CartItem = {
    product_id: string;
    name: string; // snapshots name in case it changes
    quantity: number;
    price: number; // snapshots price
    gst_rate: number; // e.g., 0.05 for 5%
    image_url: string;
};

export type Order = {
    id: string;
    customer_id: string; // or 'guest'
    customer_name?: string;
    customer_phone?: string;
    items: CartItem[];
    subtotal: number;
    gst_total: number;
    total_amount: number;
    status: 'pending' | 'confirmed' | 'delivered' | 'cancelled';
    delivery_location?: {
        lat: number;
        lng: number;
        address: string;
    };
    order_type: 'retail' | 'wholesale';
    createdAt: Date | string; // Firestore Timestamp
};

export type UserProfile = {
    uid: string;
    email: string;
    displayName?: string;
    phone?: string;
    role: 'customer' | 'admin';
    type: 'retail_consumer' | 'wholesale_partner';
    gstin?: string; // Only for wholesale partners
    address?: string;
};
