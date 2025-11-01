
import React from 'react';
import type { ConfirmedOrder } from '../types.ts';

interface OrderConfirmationPageProps {
    order: ConfirmedOrder;
    onBackToMarketplace: () => void;
}

export const OrderConfirmationPage: React.FC<OrderConfirmationPageProps> = ({ order, onBackToMarketplace }) => {
    return (
        <div className="bg-gray-50 py-12">
            <div className="container mx-auto px-6 max-w-3xl text-center">
                <div className="bg-white p-8 md:p-12 rounded-lg shadow-lg">
                    <div className="mx-auto mb-6 h-16 w-16 flex items-center justify-center rounded-full bg-green-100">
                         <svg className="h-8 w-8 text-green-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold font-serif text-brand-primary mb-3">Obrigado pela sua compra!</h1>
                    <p className="text-gray-600 mb-6">Seu pedido foi realizado com sucesso. Enviamos um email de confirmação para <span className="font-semibold text-brand-dark">{order.customerInfo.email}</span>.</p>
                    <div className="text-lg font-semibold text-brand-dark mb-8">
                        Número do Pedido: <span className="font-bold text-brand-primary">{order.id}</span>
                    </div>

                    <div className="text-left border-t border-b py-6 space-y-4">
                        <h2 className="text-xl font-semibold font-serif text-brand-dark mb-4">Resumo do Pedido</h2>
                        {order.items.map(item => (
                            <div key={item.id} className="flex justify-between items-center text-sm">
                                <span className="text-gray-600">{item.name} (x{item.quantity})</span>
                                <span className="font-medium text-gray-800">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price * item.quantity)}</span>
                            </div>
                        ))}
                         <div className="flex justify-between items-center text-sm pt-2 border-t">
                            <span className="text-gray-600">Frete</span>
                            <span className="font-medium text-gray-800">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(order.shipping)}</span>
                        </div>
                        <div className="flex justify-between items-center text-base font-bold pt-2 border-t">
                            <span className="text-brand-dark">Total</span>
                            <span className="text-brand-dark">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(order.total)}</span>
                        </div>
                    </div>

                    <button 
                        onClick={onBackToMarketplace}
                        className="mt-8 w-full md:w-auto bg-brand-primary text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-brand-dark transition-colors duration-300"
                    >
                        Voltar à Loja
                    </button>
                </div>
            </div>
        </div>
    );
};