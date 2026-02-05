import { Order } from "@/types";

export const MOCK_ORDERS: Order[] = [
    {
        id: "ORD-001",
        customer_id: "guest",
        customer_name: "Rajesh Kumar",
        customer_phone: "+91 98765 43210",
        items: [
            {
                product_id: "1",
                name: "Fresh Cow Milk",
                quantity: 5,
                price: 60,
                gst_rate: 0.05,
                image_url: "https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=600&auto=format&fit=crop"
            },
            {
                product_id: "5",
                name: "Farm Fresh Eggs",
                quantity: 2,
                price: 180,
                gst_rate: 0.05,
                image_url: "https://images.unsplash.com/photo-1587486913049-53fc88980fa1?q=80&w=600&auto=format&fit=crop"
            }
        ],
        subtotal: 660,
        gst_total: 33,
        total_amount: 693,
        status: "pending",
        delivery_location: {
            lat: 26.875,
            lng: 83.780,
            address: "Village Road, Bardiha, Kushinagar"
        },
        order_type: "retail",
        createdAt: "2026-02-05T10:30:00"
    },
    {
        id: "ORD-002",
        customer_id: "guest",
        customer_name: "Priya Bakery",
        customer_phone: "+91 87654 32109",
        items: [
            {
                product_id: "4",
                name: "Refined Wheat Flour (Maida)",
                quantity: 50,
                price: 28,
                gst_rate: 0.05,
                image_url: "https://images.unsplash.com/photo-1627485937980-221c88ac04f9?q=80&w=600&auto=format&fit=crop"
            },
            {
                product_id: "6",
                name: "Sugar (S-30)",
                quantity: 30,
                price: 38,
                gst_rate: 0.05,
                image_url: "https://images.unsplash.com/photo-1612198188060-c7c2a39663ee?q=80&w=600&auto=format&fit=crop"
            }
        ],
        subtotal: 2540,
        gst_total: 127,
        total_amount: 2667,
        status: "confirmed",
        delivery_location: {
            lat: 26.868,
            lng: 83.785,
            address: "Main Market, Bardiha"
        },
        order_type: "wholesale",
        createdAt: "2026-02-04T14:20:00"
    },
    {
        id: "ORD-003",
        customer_id: "guest",
        customer_name: "Amit Singh",
        customer_phone: "+91 76543 21098",
        items: [
            {
                product_id: "2",
                name: "Desi Ghee (Pure)",
                quantity: 2,
                price: 800,
                gst_rate: 0.05,
                image_url: "https://images.unsplash.com/photo-1631452180519-c0b5fe696491?q=80&w=600&auto=format&fit=crop"
            }
        ],
        subtotal: 1600,
        gst_total: 80,
        total_amount: 1680,
        status: "delivered",
        delivery_location: {
            lat: 26.872,
            lng: 83.781,
            address: "Near Degree College, Bardiha"
        },
        order_type: "retail",
        createdAt: "2026-02-03T09:15:00"
    },
    {
        id: "ORD-004",
        customer_id: "guest",
        customer_name: "Sunita Devi",
        customer_phone: "+91 65432 10987",
        items: [
            {
                product_id: "3",
                name: "Fresh Paneer",
                quantity: 3,
                price: 380,
                gst_rate: 0.05,
                image_url: "https://images.unsplash.com/photo-1631452180539-75e9b724458d?q=80&w=600&auto=format&fit=crop"
            },
            {
                product_id: "1",
                name: "Fresh Cow Milk",
                quantity: 10,
                price: 60,
                gst_rate: 0.05,
                image_url: "https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=600&auto=format&fit=crop"
            }
        ],
        subtotal: 1740,
        gst_total: 87,
        total_amount: 1827,
        status: "pending",
        delivery_location: {
            lat: 26.869,
            lng: 83.784,
            address: "Station Road, Bardiha"
        },
        order_type: "retail",
        createdAt: "2026-02-05T11:45:00"
    },
    {
        id: "ORD-005",
        customer_id: "guest",
        customer_name: "Gupta Sweets",
        customer_phone: "+91 54321 09876",
        items: [
            {
                product_id: "2",
                name: "Desi Ghee (Pure)",
                quantity: 10,
                price: 700,
                gst_rate: 0.05,
                image_url: "https://images.unsplash.com/photo-1631452180519-c0b5fe696491?q=80&w=600&auto=format&fit=crop"
            }
        ],
        subtotal: 7000,
        gst_total: 350,
        total_amount: 7350,
        status: "confirmed",
        delivery_location: {
            lat: 26.871,
            lng: 83.782,
            address: "Sweet Market, Bardiha"
        },
        order_type: "wholesale",
        createdAt: "2026-02-04T16:30:00"
    }
];

export const MOCK_INQUIRIES = [
    {
        id: "INQ-001",
        businessName: "Sharma Restaurant",
        contactPerson: "Ramesh Sharma",
        phone: "+91 99999 88888",
        requirements: "Need regular supply of milk (50L daily) and eggs (100 pieces daily) for restaurant",
        status: "new" as const,
        createdAt: "2026-02-05T08:00:00"
    },
    {
        id: "INQ-002",
        businessName: "Modern Bakery",
        contactPerson: "Neha Verma",
        phone: "+91 88888 77777",
        requirements: "Bulk order: 200kg Maida, 100kg Sugar monthly basis",
        status: "contacted" as const,
        createdAt: "2026-02-04T12:30:00"
    },
    {
        id: "INQ-003",
        businessName: "Kushinagar Dairy",
        contactPerson: "Vijay Yadav",
        phone: "+91 77777 66666",
        requirements: "Looking for wholesale partnership for raw milk supply - 500L per week",
        status: "quoted" as const,
        createdAt: "2026-02-03T10:15:00"
    }
];
