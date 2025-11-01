export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    gallery: string[];
    stock: number;
}

export interface CartItem extends Product {
    quantity: number;
}

export interface DailyOffer {
    isActive: boolean;
    title: string;
    description: string;
    imageUrl: string;
    buttonText: string;
    buttonLink: string;
}

export interface PromoContent {
    id: number;
    type: 'image' | 'video';
    title: string;
    description: string;
    mediaUrl: string;
    link: string;
}

export interface CheckoutForm {
    fullName: string;
    email: string;
    cep: string;
    address: string;
    number: string;
    complement: string;
    city: string;
    state: string;
}

export interface CheckoutFormErrors {
    fullName?: string;
    email?: string;
}

export interface ConfirmedOrder {
    id: string;
    customerInfo: CheckoutForm;
    items: CartItem[];
    subtotal: number;
    shipping: number;
    total: number;
}

export type View = 'marketplace' | 'login' | 'admin' | 'checkout' | 'orderConfirmation';