import { Product } from "@/types";

export const SHOP_LOCATION = {
    lat: 26.870,
    lng: 83.783,
    address: "Near Degree College, Bardiha, Kushinagar, UP"
};

export const DELIVERY_RADIUS_KM = 15; // 15km delivery radius

/**
 * Calculate GST based on price and rate.
 * Returns both the tax amount and total price.
 */
export function calculateGST(price: number, rate: number) {
    const gstAmount = price * rate;
    return {
        gstAmount: Number(gstAmount.toFixed(2)),
        total: Number((price + gstAmount).toFixed(2))
    };
}

/**
 * Haversine formula to calculate distance between two points in km.
 */
export function getDistanceFromLatLonInKm(lat1: number, lon1: number, lat2: number, lon2: number) {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c; // Distance in km
    return d;
}

function deg2rad(deg: number) {
    return deg * (Math.PI / 180);
}

/**
 * Check if a user location is within delivery radius
 */
export function isWithinDeliveryRadius(userLat: number, userLng: number) {
    const distance = getDistanceFromLatLonInKm(
        SHOP_LOCATION.lat,
        SHOP_LOCATION.lng,
        userLat,
        userLng
    );
    return {
        isWithin: distance <= DELIVERY_RADIUS_KM,
        distance: Number(distance.toFixed(1))
    };
}
