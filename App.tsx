
import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { ProductGrid } from './components/ProductGrid.tsx';
import { Footer } from './components/Footer.tsx';
import { GenerateDescriptionModal } from './components/GenerateDescriptionModal.tsx';
import { ProductDetailView } from './components/ProductDetailView.tsx';
import { CartSidebar } from './components/CartSidebar.tsx';
import { Notification } from './components/Notification.tsx';
import { LoadingSpinner } from './components/LoadingSpinner.tsx';
import { LoginPage } from './components/LoginPage.tsx';
import { AdminDashboard } from './components/AdminDashboard.tsx';
import { fetchProducts, fetchDailyOffer, fetchPromoContent } from './services/productService.ts';
import type { Product, DailyOffer, PromoContent, View, CheckoutForm, ConfirmedOrder } from './types.ts';
import { AboutUs } from './components/AboutUs.tsx';
import { ContactSection } from './components/ContactSection.tsx';
import { DailyOfferBanner } from './components/DailyOfferBanner.tsx';
import { ChatbotWidget } from './components/ChatbotWidget.tsx';
import { CheckoutPage } from './components/CheckoutPage.tsx';
import { OrderConfirmationPage } from './components/OrderConfirmationPage.tsx';
import { useCart } from './contexts/CartContext.tsx';

function App() {
    const [products, setProducts] = useState<Product[]>([]);
    const [dailyOffer, setDailyOffer] = useState<DailyOffer | null>(null);
    const [promoContent, setPromoContent] = useState<PromoContent[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [view, setView] = useState<View>('marketplace');
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);
    const { clearCart, cartItems, totalPrice } = useCart();

    useEffect(() => {
        const loadInitialData = async () => {
            try {
                setError(null);
                setIsLoading(true);
                const [productData, offerData, promoData] = await Promise.all([
                    fetchProducts(),
                    fetchDailyOffer(),
                    fetchPromoContent()
                ]);
                setProducts(productData);
                setDailyOffer(offerData);
                setPromoContent(promoData);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Ocorreu um erro desconhecido.');
            } finally {
                setIsLoading(false);
            }
        };

        loadInitialData();
    }, []);

    const handleOpenModal = useCallback(() => setIsModalOpen(true), []);
    const handleCloseModal = useCallback(() => setIsModalOpen(false), []);
    
    const handleOpenCart = useCallback(() => setIsCartOpen(true), []);
    const handleCloseCart = useCallback(() => setIsCartOpen(false), []);

    const handleViewProduct = useCallback((product: Product) => {
        setSelectedProduct(product);
        window.scrollTo(0, 0);
    }, []);

    const handleBackToList = useCallback(() => {
        setSelectedProduct(null);
        setView('marketplace');
    }, []);
    
    const handleNavigateToAdmin = () => setView('login');
    const handleLogout = () => {
        setIsAuthenticated(false);
        setView('marketplace');
    };

    const handleLoginSuccess = () => {
        setIsAuthenticated(true);
        setView('admin');
    };
    
    const handleGoToCheckout = useCallback(() => {
        setIsCartOpen(false);
        setView('checkout');
        window.scrollTo(0, 0);
    }, []);
    
    const handlePlaceOrder = useCallback((formData: CheckoutForm, shippingCost: number) => {
        const newOrder: ConfirmedOrder = {
            id: `PCL-${Date.now()}`,
            customerInfo: formData,
            items: cartItems,
            subtotal: totalPrice,
            shipping: shippingCost,
            total: totalPrice + shippingCost,
        };
        setConfirmedOrder(newOrder);
        clearCart();
        setView('orderConfirmation');
        window.scrollTo(0, 0);
    }, [cartItems, totalPrice, clearCart]);

    const handleNavigate = useCallback((sectionId?: string) => {
        if (view !== 'marketplace' || selectedProduct) {
            setSelectedProduct(null);
            setView('marketplace');
        }
        
        setTimeout(() => {
            if (sectionId) {
                document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }, 50);
    }, [view, selectedProduct]);

    // CRUD Handlers
    const handleProductAdd = (newProductData: Omit<Product, 'id'>) => {
        const newProduct: Product = {
            ...newProductData,
            id: Date.now(),
        };
        setProducts(prevProducts => [newProduct, ...prevProducts]);
    };

    const handleProductUpdate = (updatedProduct: Product) => {
        setProducts(prevProducts =>
            prevProducts.map(p => (p.id === updatedProduct.id ? updatedProduct : p))
        );
    };

    const handleProductDelete = (productId: number) => {
        setProducts(prevProducts => prevProducts.filter(p => p.id !== productId));
    };

    const handleProductCreateFromAI = useCallback((newProductData: Omit<Product, 'id' | 'imageUrl' | 'gallery' | 'stock'>) => {
        const newProduct: Product = {
            ...newProductData,
            id: Date.now(),
            imageUrl: `https://picsum.photos/seed/${Date.now()}/600/400`,
            gallery: [`https://picsum.photos/seed/${Date.now()}-1/600/400`, `https://picsum.photos/seed/${Date.now()}-2/600/400`],
            stock: Math.floor(Math.random() * 50) + 1,
        };
        setProducts(prevProducts => [newProduct, ...prevProducts]);
        handleCloseModal();
    }, [handleCloseModal]);

    // Admin content handlers
    const handleOfferUpdate = (updatedOffer: DailyOffer) => setDailyOffer(updatedOffer);
    const handlePromoContentUpdate = (updatedPromoContent: PromoContent[]) => setPromoContent(updatedPromoContent);
    
    const renderMarketplace = () => {
        if (isLoading) {
            return (
                <div className="flex justify-center items-center h-64">
                    <div className="flex items-center space-x-3 text-brand-primary">
                        <LoadingSpinner />
                        <span className="text-xl font-semibold">Carregando produtos...</span>
                    </div>
                </div>
            );
        }

        if (error) {
            return (
                <div className="text-center py-16 px-6 bg-red-50 rounded-lg shadow-md max-w-2xl mx-auto my-12">
                    <h3 className="text-2xl font-semibold text-red-700">Oops! Algo deu errado.</h3>
                    <p className="mt-2 text-red-600">{error}</p>
                </div>
            );
        }

        if (selectedProduct) {
            return <ProductDetailView product={selectedProduct} onBack={handleBackToList} />;
        }
        
        return (
            <>
                <Hero onNavigate={handleNavigate} />
                <AboutUs />
                {dailyOffer?.isActive && <DailyOfferBanner offer={dailyOffer} />}
                <div id="products">
                    <ProductGrid products={products} promoContent={promoContent} onViewProduct={handleViewProduct} />
                </div>
                <ContactSection />
            </>
        );
    };

    const renderContent = () => {
        switch(view) {
            case 'login':
                return <LoginPage onLoginSuccess={handleLoginSuccess} />;
            case 'admin':
                if (isAuthenticated) {
                    return <AdminDashboard 
                                products={products}
                                dailyOffer={dailyOffer}
                                promoContent={promoContent}
                                onUpdateOffer={handleOfferUpdate}
                                onUpdatePromoContent={handlePromoContentUpdate}
                                onAddProduct={handleProductAdd}
                                onUpdateProduct={handleProductUpdate}
                                onDeleteProduct={handleProductDelete}
                                onLogout={handleLogout}
                                onNavigateHome={handleBackToList}
                                onGenerateAIClick={handleOpenModal}
                           />;
                }
                // Fallback to login if not authenticated
                return <LoginPage onLoginSuccess={handleLoginSuccess} />;
            case 'checkout':
                return <CheckoutPage onBackToMarketplace={handleBackToList} onPlaceOrder={handlePlaceOrder} />;
            case 'orderConfirmation':
                 if (confirmedOrder) {
                    return <OrderConfirmationPage order={confirmedOrder} onBackToMarketplace={handleBackToList} />;
                }
                 // Fallback if there's no confirmed order
                return renderMarketplace();
            case 'marketplace':
            default:
                return renderMarketplace();
        }
    }

    return (
        <div className="bg-brand-light font-sans text-brand-dark min-h-screen flex flex-col">
            <Notification />
            <Header onNavigate={handleNavigate} onCartClick={handleOpenCart} />
            <main className="flex-grow">
                {renderContent()}
            </main>
            <Footer onAdminClick={handleNavigateToAdmin} />
            <GenerateDescriptionModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onProductCreate={handleProductCreateFromAI}
            />
            <CartSidebar isOpen={isCartOpen} onClose={handleCloseCart} onCheckout={handleGoToCheckout} />
            {view === 'marketplace' && !selectedProduct && <ChatbotWidget products={products} />}
        </div>
    );
}

export default App;