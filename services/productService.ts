
import type { Product, DailyOffer, PromoContent } from '../types.ts';
import { products as mockProducts } from '../data/products.ts';
import { dailyOffer as mockDailyOffer } from '../data/dailyOffer.ts';
import { promoContent as mockPromoContent } from '../data/promoContent.ts';

export async function fetchProducts(): Promise<Product[]> {
    try {
        const response = await fetch('/api/products');
        if (!response.ok) {
            console.error('API for products responded with an error:', response.status);
            throw new Error(`API Error: ${response.status}`);
        }
        console.log("Products fetched from API successfully!");
        return await response.json();
    } catch (error) {
        console.warn('API call to /api/products failed. Using static data as fallback.');
        await new Promise(resolve => setTimeout(resolve, 300));
        return mockProducts;
    }
}

export async function fetchDailyOffer(): Promise<DailyOffer> {
    console.log("Fetching daily offer data (mock).");
    await new Promise(resolve => setTimeout(resolve, 100));
    return mockDailyOffer;
}

export async function fetchPromoContent(): Promise<PromoContent[]> {
    console.log("Fetching promo content data (mock).");
    await new Promise(resolve => setTimeout(resolve, 100));
    return mockPromoContent;
}