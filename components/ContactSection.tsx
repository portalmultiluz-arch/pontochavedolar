import React from 'react';

export const ContactSection: React.FC = () => {
    return (
        <section id="contact" className="bg-brand-primary text-white">
            <div className="container mx-auto px-6 py-16 sm:py-20 text-center">
                <h2 className="text-3xl sm:text-4xl font-bold font-serif mb-4">Fale Conosco</h2>
                <p className="text-lg text-brand-light mb-8 max-w-3xl mx-auto">
                    Tem alguma dúvida, sugestão ou quer saber mais sobre um produto? Adoraríamos ouvir você!
                </p>
                <a 
                    href="mailto:contato@pontochavedolar.com"
                    className="bg-brand-accent text-brand-dark font-bold py-3 px-8 rounded-lg text-lg shadow-xl hover:bg-opacity-90 transform hover:-translate-y-1 transition-all duration-300 inline-block"
                >
                    Enviar um Email
                </a>
            </div>
        </section>
    );
};