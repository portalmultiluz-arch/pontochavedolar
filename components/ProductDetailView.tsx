

import React, { useState } from 'react';
import type { Product } from '../types.ts';
import { useCart } from '../contexts/CartContext.tsx';
import { useNotification } from '../contexts/NotificationContext.tsx';

interface ProductDetailViewProps {
    product: Product;
    onBack: () => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({ product, onBack }) => {
    const [mainImage, setMainImage] = useState(product.imageUrl);
    const { addToCart } = useCart();
    const { showNotification } = useNotification();

    const formattedPrice = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(product.price);

    const handleAddToCart = () => {
        addToCart(product);
        showNotification('Produto adicionado ao carrinho!');
    };

    return (
        <div className="container mx-auto px-6 py-12">
             <button onClick={onBack} className="mb-8 text-brand-primary font-semibold hover:underline">
                &larr; Voltar para todos os produtos
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                {/* Image Gallery */}
                <div>
                    <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-4">
                         <img src={mainImage} alt={product.name} className="w-full h-96 object-cover" />
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                        {[product.imageUrl, ...product.gallery].slice(0, 4).map((img, index) => (
                             <div key={index} className="cursor-pointer border-2 hover:border-brand-accent rounded-md overflow-hidden" onClick={() => setMainImage(img)}>
                                <img src={img} alt={`${product.name} thumbnail ${index + 1}`} className="w-full h-24 object-cover" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Product Info */}
                <div>
                    <h1 className="text-4xl font-bold font-serif text-brand-primary mb-4">{product.name}</h1>
                    <p className="text-3xl font-semibold text-brand-dark mb-6">{formattedPrice}</p>
                    <p className="text-gray-700 leading-relaxed mb-6">{product.description}</p>
                    
                    <div className="bg-gray-100 p-4 rounded-lg mb-6">
                        <span className={`font-semibold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {product.stock > 0 ? `${product.stock} unidades em estoque` : 'Produto esgotado'}
                        </span>
                    </div>

                    <button 
                        onClick={handleAddToCart}
                        disabled={product.stock === 0}
                        className="w-full bg-brand-primary text-white font-bold py-4 px-6 rounded-lg text-lg shadow-lg hover:bg-brand-dark transition-colors duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                        Adicionar ao Carrinho
                    </button>
                </div>
            </div>
        </div>
    );
};