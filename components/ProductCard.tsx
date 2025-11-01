

import React from 'react';
import type { Product } from '../types.ts';
import { useCart } from '../contexts/CartContext.tsx';
import { useNotification } from '../contexts/NotificationContext.tsx';

interface ProductCardProps {
    product: Product;
    onViewProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onViewProduct }) => {
    const { addToCart } = useCart();
    const { showNotification } = useNotification();
    
    const formattedPrice = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(product.price);

    const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        addToCart(product);
        showNotification('Produto adicionado ao carrinho!');
    };

    return (
        <div 
            className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col group cursor-pointer"
            onClick={() => onViewProduct(product)}
        >
            <div className="overflow-hidden">
                <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold font-serif text-brand-primary mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm flex-grow mb-4 line-clamp-3">{product.description}</p>
                <div className="mt-auto">
                    <p className="text-2xl font-semibold text-brand-dark mb-4">{formattedPrice}</p>
                    <button 
                        onClick={handleAddToCart}
                        className="w-full bg-brand-secondary text-brand-dark font-bold py-2 px-4 rounded-md hover:bg-brand-accent hover:text-white transition-colors duration-300"
                    >
                        Adicionar ao Carrinho
                    </button>
                </div>
            </div>
        </div>
    );
};