
import React from 'react';
import type { Product, PromoContent } from '../types.ts';
import { ProductCard } from './ProductCard.tsx';
import { PromoCard } from './PromoCard.tsx';

interface ProductGridProps {
    products: Product[];
    promoContent: PromoContent[];
    onViewProduct: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products, promoContent, onViewProduct }) => {
    // Combina os produtos com o conteúdo promocional, colocando o conteúdo promocional no final.
    // Esta abordagem é mais simples, robusta e corrige o erro de compilação.
    const combinedItems: (Product | PromoContent)[] = [...products, ...promoContent];

    return (
        <section className="py-16 sm:py-24 bg-brand-light">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold font-serif text-brand-primary">Nossos Anúncios</h2>
                    <p className="text-lg text-gray-600 mt-2 max-w-2xl mx-auto">Confira os produtos mais recentes adicionados à nossa plataforma.</p>
                </div>
                {combinedItems.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {combinedItems.map((item) => {
                            if ('price' in item) { // É um Product
                                return <ProductCard key={`prod-${item.id}`} product={item} onViewProduct={onViewProduct} />;
                            } else { // É um PromoContent
                                return <PromoCard key={`promo-${item.id}`} content={item} />;
                            }
                        })}
                    </div>
                ) : (
                    <div className="text-center py-16 px-6 bg-white rounded-lg shadow-md">
                        <h3 className="text-2xl font-semibold text-brand-primary">Nenhum produto por aqui ainda.</h3>
                        <p className="mt-2 text-gray-500">Volte para a área de administração para adicionar novos produtos.</p>
                    </div>
                )}
            </div>
        </section>
    );
};