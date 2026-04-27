import React, { useState } from 'react';
import { useAuth } from './context/AuthContext';
import { useStore } from './context/StoreContext';
import { RoleSelection } from './components/auth/RoleSelection';
import { AuthForm } from './components/auth/AuthForm';
import { BuyerDashboard } from './components/buyer/BuyerDashboard';
import { SellerDashboard } from './components/seller/SellerDashboard';
import { CheckoutFlow } from './components/checkout/CheckoutFlow';
import { OrderSuccess } from './components/checkout/OrderSuccess';
import { Product, CartItem } from './types';

function AppContent() {
  const { user, role, setRole, isLoading, currentView, setCurrentView } = useAuth();
  const { checkoutProduct, setCheckoutProduct, cart } = useStore();
  const [orderId, setOrderId] = useState<string | null>(null);

  const startCheckout = (product: Product) => {
    setCheckoutProduct(product);
    setCurrentView('checkout');
  };

  const handleOrderSuccess = (id: string) => {
    setOrderId(id);
    setCurrentView('success');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (currentView === 'checkout') {
    const checkoutItems: CartItem[] = checkoutProduct 
      ? [{ id: checkoutProduct.id, product: checkoutProduct, quantity: 1 }]
      : cart; 

    if (checkoutItems.length === 0) {
      setCurrentView('dashboard');
      return null;
    }

    return (
      <CheckoutFlow 
        items={checkoutItems} 
        onBack={() => { setCheckoutProduct(null); setCurrentView('dashboard'); }} 
        onSuccess={handleOrderSuccess} 
      />
    );
  }

  if (currentView === 'success' && orderId) {
    return <OrderSuccess orderId={orderId} onReturn={() => { setCheckoutProduct(null); setCurrentView('dashboard'); }} />;
  }

  // 1. If not authenticated and no role selected, show Role Selection
  if (!user && !role) {
    return <RoleSelection onSelect={setRole} />;
  }

  // 2. If no user but role selected, show Login/Signup
  if (!user && role) {
    return <AuthForm onBack={() => setRole(null)} />;
  }

  // 3. User is authenticated, redirect based on role
  if (user?.role === 'seller') {
    if (currentView === 'cart') return <BuyerDashboard onBuy={startCheckout} initialView="cart" />;
    if (currentView === 'orders') return <BuyerDashboard onBuy={startCheckout} initialView="orders" />;
    return <SellerDashboard onBuy={startCheckout} />;
  }

  return <BuyerDashboard 
    onBuy={startCheckout} 
    initialView={currentView === 'cart' ? 'cart' : currentView === 'orders' ? 'orders' : 'market'} 
  />;
}

export default function App() {
  return <AppContent />;
}