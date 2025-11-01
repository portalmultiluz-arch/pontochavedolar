
import React from 'react';
import { IconLogo } from './IconLogo.tsx';
import { CartIcon } from './CartIcon.tsx';

interface HeaderProps {
    onNavigate: (sectionId?: string) => void;
    onCartClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, onCartClick }) => {
    return (
        <header className="bg-brand-light/80 backdrop-blur-sm sticky top-0 z-40 shadow-sm">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <button onClick={() => onNavigate()} className="flex items-center space-x-3 cursor-pointer">
                    <IconLogo className="h-8 w-8 text-brand-primary" />
                    <span className="text-2xl font-bold font-serif text-brand-primary">Ponto Chave do Lar</span>
                </button>
                <div className="flex items-center space-x-6">
                    <nav className="hidden md:flex items-center space-x-8">
                        <a href="#top" onClick={(e) => { e.preventDefault(); onNavigate(); }} className="text-brand-dark hover:text-brand-accent transition-colors duration-300">Início</a>
                        <a href="#products" onClick={(e) => { e.preventDefault(); onNavigate('products'); }} className="text-brand-dark hover:text-brand-accent transition-colors duration-300">Produtos</a>
                        <a href="#about-us" onClick={(e) => { e.preventDefault(); onNavigate('about-us'); }} className="text-brand-dark hover:text-brand-accent transition-colors duration-300">Sobre Nós</a>
                        <a href="#contact" onClick={(e) => { e.preventDefault(); onNavigate('contact'); }} className="text-brand-dark hover:text-brand-accent transition-colors duration-300">Contato</a>
                    </nav>
                    <div className="flex items-center space-x-4">
                         <CartIcon onClick={onCartClick} />
                    </div>
                </div>
            </div>
        </header>
    );
};