
import React, { useState, useMemo } from 'react';
import { useCart } from '../contexts/CartContext.tsx';
import type { CheckoutForm, CheckoutFormErrors } from '../types.ts';

interface CheckoutPageProps {
    onBackToMarketplace: () => void;
    onPlaceOrder: (formData: CheckoutForm, shippingCost: number) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onBackToMarketplace, onPlaceOrder }) => {
    const { cartItems, totalPrice } = useCart();
    const [shippingCost, setShippingCost] = useState<number | null>(null);
    const [formData, setFormData] = useState<CheckoutForm>({
        fullName: '',
        email: '',
        cep: '',
        address: '',
        number: '',
        complement: '',
        city: '',
        state: '',
    });
    const [errors, setErrors] = useState<CheckoutFormErrors>({});

    const formattedTotalPrice = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalPrice);
    const formattedTotalWithShipping = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalPrice + (shippingCost || 0));

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const validateForm = (): boolean => {
        const newErrors: CheckoutFormErrors = {};
        if (!formData.fullName.trim()) newErrors.fullName = 'Nome é obrigatório.';
        if (!formData.email.trim()) {
            newErrors.email = 'Email é obrigatório.';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email inválido.';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        if (validateForm() && shippingCost !== null) {
            onPlaceOrder(formData, shippingCost);
        } else if (shippingCost === null) {
            alert('Por favor, selecione uma opção de frete.');
        }
    };

    const isFormValid = useMemo(() => {
       return formData.fullName.trim() !== '' && /\S+@\S+\.\S+/.test(formData.email) && shippingCost !== null;
    }, [formData, shippingCost]);

    return (
        <div className="bg-gray-50 py-12">
            <div className="container mx-auto px-6">
                <button onClick={onBackToMarketplace} className="mb-8 text-brand-primary font-semibold hover:underline">
                    &larr; Continuar comprando
                </button>
                <h1 className="text-4xl font-bold font-serif text-brand-primary mb-8 text-center">Finalizar Compra</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Formulários */}
                    <div className="lg:col-span-2 bg-white p-8 rounded-lg shadow-md space-y-8">
                        <div>
                            <h2 className="text-2xl font-semibold font-serif text-brand-dark mb-4">Informações de Contato</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <input type="text" name="fullName" placeholder="Nome Completo *" value={formData.fullName} onChange={handleInputChange} className={`w-full px-3 py-2 border rounded-md ${errors.fullName ? 'border-red-500' : 'border-gray-300'}`} />
                                    {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                                </div>
                                <div>
                                    <input type="email" name="email" placeholder="Email *" value={formData.email} onChange={handleInputChange} className={`w-full px-3 py-2 border rounded-md ${errors.email ? 'border-red-500' : 'border-gray-300'}`} />
                                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                </div>
                            </div>
                        </div>
                        <div>
                            <h2 className="text-2xl font-semibold font-serif text-brand-dark mb-4">Endereço de Entrega</h2>
                            <div className="space-y-4">
                                <input type="text" name="cep" placeholder="CEP" value={formData.cep} onChange={handleInputChange} className="w-full px-3 py-2 border rounded-md" />
                                <input type="text" name="address" placeholder="Endereço" value={formData.address} onChange={handleInputChange} className="w-full px-3 py-2 border rounded-md" />
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <input type="text" name="number" placeholder="Número" value={formData.number} onChange={handleInputChange} className="w-full px-3 py-2 border rounded-md" />
                                    <input type="text" name="complement" placeholder="Complemento" value={formData.complement} onChange={handleInputChange} className="md:col-span-2 w-full px-3 py-2 border rounded-md" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input type="text" name="city" placeholder="Cidade" value={formData.city} onChange={handleInputChange} className="w-full px-3 py-2 border rounded-md" />
                                    <input type="text" name="state" placeholder="Estado" value={formData.state} onChange={handleInputChange} className="w-full px-3 py-2 border rounded-md" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Resumo do Pedido */}
                    <div className="lg:col-span-1 bg-white p-8 rounded-lg shadow-md h-fit sticky top-24">
                        <h2 className="text-2xl font-semibold font-serif text-brand-dark mb-6 border-b pb-4">Resumo do Pedido</h2>
                        <div className="space-y-3 mb-6 max-h-64 overflow-y-auto pr-2">
                            {cartItems.map(item => (
                                <div key={item.id} className="flex justify-between items-center text-sm">
                                    <div className="flex items-center space-x-2">
                                        <img src={item.imageUrl} alt={item.name} className="w-12 h-12 object-cover rounded"/>
                                        <span className="flex-grow">{item.name} (x{item.quantity})</span>
                                    </div>
                                    <span className="font-medium whitespace-nowrap">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price * item.quantity)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="space-y-2 border-t pt-4">
                             <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>{formattedTotalPrice}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Frete</span>
                                <span>{shippingCost !== null ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(shippingCost) : 'A calcular'}</span>
                            </div>
                        </div>
                        <div className="border-t pt-4 mt-4">
                             <h3 className="text-lg font-semibold mb-3">Opções de Frete</h3>
                             <div className="space-y-2">
                                <label className="flex items-center p-3 border rounded-md cursor-pointer hover:bg-gray-50">
                                    <input type="radio" name="shipping" className="h-4 w-4 text-brand-primary focus:ring-brand-accent" onChange={() => setShippingCost(15.00)} />
                                    <span className="ml-3 flex-grow">Entrega Padrão</span>
                                    <span className="font-semibold">R$ 15,00</span>
                                </label>
                                 <label className="flex items-center p-3 border rounded-md cursor-pointer hover:bg-gray-50">
                                    <input type="radio" name="shipping" className="h-4 w-4 text-brand-primary focus:ring-brand-accent" onChange={() => setShippingCost(35.00)} />
                                    <span className="ml-3 flex-grow">Entrega Expressa</span>
                                    <span className="font-semibold">R$ 35,00</span>
                                </label>
                             </div>
                        </div>
                         <div className="flex justify-between text-xl font-bold border-t mt-6 pt-4">
                            <span>Total</span>
                            <span>{formattedTotalWithShipping}</span>
                        </div>
                        <button 
                            onClick={handleSubmit}
                            disabled={!isFormValid}
                            className="mt-6 w-full bg-brand-primary text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-brand-dark transition-colors duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
                        >
                            Finalizar Pagamento
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};