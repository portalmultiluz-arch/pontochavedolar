import React from 'react';

interface HeroProps {
    onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
    return (
        <div className="relative bg-cover bg-center h-[60vh] text-white" style={{ backgroundImage: "url('https://picsum.photos/seed/hero/1200/800')" }}>
            <div className="absolute inset-0 bg-brand-dark bg-opacity-50" />
            <div className="relative container mx-auto px-6 h-full flex flex-col justify-center items-start">
                <h1 className="text-4xl md:text-6xl font-bold font-serif leading-tight mb-4 max-w-2xl">
                    Sua Casa, Seu Conforto.
                </h1>
                <p className="text-lg md:text-xl mb-8 max-w-xl font-light">
                    Descubra produtos que transformam seu lar, selecionados com carinho para o seu dia a dia.
                </p>
                <a
                    href="#products"
                    onClick={(e) => {
                        e.preventDefault();
                        onNavigate('products');
                    }}
                    className="bg-brand-accent text-brand-dark font-bold py-3 px-8 rounded-lg text-lg shadow-xl hover:bg-opacity-90 transform hover:-translate-y-1 transition-all duration-300"
                >
                    Ver Produtos
                </a>
            </div>
        </div>
    );
};