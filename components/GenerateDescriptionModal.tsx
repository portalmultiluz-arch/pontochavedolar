

import React, { useState, useCallback } from 'react';
import { generateProductDescription } from '../services/geminiService.ts';
import type { Product } from '../types.ts';
import { LoadingSpinner } from './LoadingSpinner.tsx';

interface GenerateDescriptionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onProductCreate: (product: Omit<Product, 'id' | 'imageUrl' | 'gallery' | 'stock'>) => void;
}

export const GenerateDescriptionModal: React.FC<GenerateDescriptionModalProps> = ({ isOpen, onClose, onProductCreate }) => {
    const [productName, setProductName] = useState('');
    const [keywords, setKeywords] = useState('');
    const [generatedDescription, setGeneratedDescription] = useState('');
    const [suggestedPrice, setSuggestedPrice] = useState<number | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleGenerate = useCallback(async () => {
        if (!productName || !keywords) {
            setError('Por favor, preencha o nome do produto e as palavras-chave.');
            return;
        }
        setIsLoading(true);
        setError('');
        setGeneratedDescription('');
        setSuggestedPrice(null);
        try {
            const result = await generateProductDescription(productName, keywords);
            setGeneratedDescription(result.description);
            setSuggestedPrice(result.suggestedPrice);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Ocorreu um erro desconhecido.');
        } finally {
            setIsLoading(false);
        }
    }, [productName, keywords]);

    const handleCreateProduct = useCallback(() => {
        if (productName && generatedDescription && suggestedPrice !== null) {
            onProductCreate({
                name: productName,
                description: generatedDescription,
                price: suggestedPrice,
            });
            // Reset state for next use
            setProductName('');
            setKeywords('');
            setGeneratedDescription('');
            setSuggestedPrice(null);
        }
    }, [productName, generatedDescription, suggestedPrice, onProductCreate]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4" onClick={onClose}>
            <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-2xl transform transition-all" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold font-serif text-brand-primary">Gerar Anúncio com IA</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>

                {error && <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4 rounded" role="alert"><p>{error}</p></div>}
                
                <div className="space-y-4">
                    <div>
                        <label htmlFor="productName" className="block text-sm font-medium text-gray-700 mb-1">Nome do Produto</label>
                        <input type="text" id="productName" value={productName} onChange={e => setProductName(e.target.value)} placeholder="Ex: Luminária de Mesa Articulada" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-accent focus:border-brand-accent" />
                    </div>
                    <div>
                        <label htmlFor="keywords" className="block text-sm font-medium text-gray-700 mb-1">Características / Palavras-chave</label>
                        <input type="text" id="keywords" value={keywords} onChange={e => setKeywords(e.target.value)} placeholder="Ex: design moderno, metal, bivolt, cor preta" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-accent focus:border-brand-accent" />
                    </div>
                </div>

                <div className="mt-6">
                    <button onClick={handleGenerate} disabled={isLoading} className="w-full flex justify-center items-center bg-brand-primary text-white font-semibold py-2.5 px-4 rounded-lg shadow-md hover:bg-brand-dark transition-colors duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed">
                        {isLoading ? <><LoadingSpinner /> Gerando...</> : 'Gerar Descrição e Preço'}
                    </button>
                </div>
                
                {(generatedDescription || isLoading) && (
                    <div className="mt-6 p-4 border-t border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">Resultado da IA:</h3>
                        {isLoading ? (
                            <div className="text-center p-4 text-gray-500">
                                <p>Nossa IA está criando a melhor descrição para seu produto...</p>
                            </div>
                        ) : (
                            <div className="bg-green-50 p-4 rounded-md border border-green-200 space-y-3">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 uppercase">Descrição Sugerida</label>
                                    <p className="text-gray-700">{generatedDescription}</p>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 uppercase">Preço Sugerido</label>
                                    <p className="text-brand-dark font-bold text-lg">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(suggestedPrice || 0)}</p>
                                </div>
                            </div>
                        )}
                    </div>
                )}


                <div className="mt-6 pt-4 border-t">
                    <button 
                        onClick={handleCreateProduct} 
                        disabled={!generatedDescription || !suggestedPrice}
                        className="w-full bg-brand-accent text-brand-dark font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-opacity-90 transition-colors duration-300 disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
                    >
                        Adicionar Produto à Página
                    </button>
                </div>
            </div>
        </div>
    );
};