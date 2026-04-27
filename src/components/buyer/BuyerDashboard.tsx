import React, { useState, useMemo } from 'react';
import { Header } from '../Header';
import { Sidebar } from '../Sidebar';
import { ProductGrid } from '../ProductGrid';
import { useStore } from '../../context/StoreContext';
import { Product } from '../../types';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ArrowRight, Zap, Target, LayoutGrid, Award } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

import { CartPage } from '../CartPage';
import { BuyerOrders } from './BuyerOrders';

export const BuyerDashboard: React.FC<{ onBuy: (product: Product) => void, initialView?: string }> = ({ onBuy, initialView }) => {
  const { products: MOCK_PRODUCTS } = useStore();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { logout, setCurrentView } = useAuth();
  const [activeView, setActiveView] = useState<'market' | 'cart' | 'orders'>(
    initialView === 'cart' ? 'cart' : initialView === 'orders' ? 'orders' : 'market'
  );

  React.useEffect(() => {
    if (initialView === 'cart') setActiveView('cart');
    else if (initialView === 'market') setActiveView('market');
    else if (initialView === 'orders') setActiveView('orders');
  }, [initialView]);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return MOCK_PRODUCTS;
    return MOCK_PRODUCTS.filter(product => product.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-amber-200">
      <Header />

      <main className="flex-1 max-w-screen-2xl mx-auto px-4 py-8 flex flex-col gap-8 w-full">
        {/* Sub Navigation */}
        <div className="flex items-center gap-1 bg-white border border-slate-200 p-1 rounded-xl self-start">
          <button 
            onClick={() => setActiveView('market')}
            className={`px-6 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${
              activeView === 'market' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            Market
          </button>
          <button 
            onClick={() => setActiveView('cart')}
            className={`px-6 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${
              activeView === 'cart' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            Cart
          </button>
          <button 
            onClick={() => setActiveView('orders')}
            className={`px-6 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${
              activeView === 'orders' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            Orders & Tracking
          </button>
        </div>

        <div className="flex items-start gap-8 w-full">
          {activeView === 'cart' ? (
            <div className="flex-1">
              <CartPage 
                onCheckout={() => setCurrentView('checkout')} 
                onContinueShopping={() => setActiveView('market')} 
              />
            </div>
          ) : activeView === 'orders' ? (
            <div className="flex-1">
              <BuyerOrders />
            </div>
          ) : (
            <>
            <Sidebar 
              selectedCategory={selectedCategory} 
              onSelectCategory={setSelectedCategory} 
            />

            <div className="flex-1 flex flex-col gap-8 min-w-0">
          {/* Hero Banner Area */}
          <section className="relative h-[240px] rounded-xl overflow-hidden bg-slate-900 shadow-xl group">
            <img 
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1600" 
              alt="E-commerce Banner" 
              className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/60 to-transparent flex flex-col justify-center p-8 md:p-12">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-amber-500 font-bold text-[10px] uppercase tracking-[0.25em] mb-3"
              >
                <Award className="w-3.5 h-3.5" /> Direct From Source Deals
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl md:text-4xl font-black text-white max-w-md leading-tight tracking-tight"
              >
                Premium Quality. <br/><span className="text-amber-500 underline decoration-amber-500/30 underline-offset-8">Unbeatable Prices.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-slate-400 mt-4 max-w-sm text-xs md:text-sm font-medium leading-relaxed"
              >
                Authenticated inventory from the world's leading brands, shipped directly to your doorstep.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap gap-3 mt-6"
              >
                <button className="bg-amber-500 hover:bg-amber-600 text-slate-950 px-6 py-2.5 rounded-md font-black text-xs uppercase tracking-widest transition-all flex items-center gap-2 group">
                  Browse Sale <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            </div>
          </section>

          {/* Product Grid Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
            <div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                {selectedCategory === 'All' ? 'Market Catalogs' : selectedCategory}
                <span className="bg-slate-200 text-slate-600 text-[10px] px-2 py-0.5 rounded font-black">
                  {filteredProducts.length} Items Available
                </span>
              </h2>
              <div className="flex items-center gap-4 mt-1">
                <p className="text-slate-500 text-[11px] font-medium flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-green-600" />
                  Free 2-Day Delivery
                </p>
                <span className="w-1 h-1 bg-slate-300 rounded-full" />
                <p className="text-slate-500 text-[11px] font-medium flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                  Price Protection
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <select className="text-xs font-bold border border-slate-200 p-2 rounded-md bg-white text-slate-700 outline-none focus:border-amber-500">
                <option>Featured Items</option>
                <option>Price: Low to High</option>
                <option>Customer Ratings</option>
              </select>
              <div className="flex bg-white border border-slate-200 rounded-md p-1">
                <button className="p-1.5 bg-slate-950 text-white rounded">
                  <LayoutGrid className="w-3.5 h-3.5" />
                </button>
                <button className="p-1.5 text-slate-400 hover:text-slate-600 transition-colors">
                  <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                </button>
              </div>
            </div>
          </div>

          {/* Products View */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <ProductGrid products={filteredProducts} onBuyClick={onBuy} />
            </motion.div>
          </AnimatePresence>
            </div>
          </>
        )}
      </div>
    </main>

      <footer className="bg-white border-t border-slate-200 py-16 mt-20">
        <div className="max-w-screen-2xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-black rounded flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <span className="text-xl font-black tracking-tighter">nexus</span>
            </div>
            <p className="text-slate-500 text-xs leading-relaxed mb-6 font-medium">
              Simplifying premium retail for users globally. Your one-stop shop for modern lifestyle and technology essentials.
            </p>
            <button 
              onClick={logout}
              className="text-xs font-bold text-red-500 hover:text-red-600 transition-all uppercase tracking-widest"
            >
              Log Out Session
            </button>
          </div>
          
          <div>
            <h4 className="font-black text-[10px] text-slate-900 mb-6 uppercase tracking-[0.2em]">Sitemap</h4>
            <ul className="space-y-3 text-xs text-slate-500 font-medium">
              <li className="hover:text-amber-600 cursor-pointer">Consumer Tech</li>
              <li className="hover:text-amber-600 cursor-pointer">Fashion</li>
              <li className="hover:text-amber-600 cursor-pointer">Home Essentials</li>
              <li className="hover:text-amber-600 cursor-pointer">Offers</li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-[10px] text-slate-900 mb-6 uppercase tracking-[0.2em]">Care</h4>
            <ul className="space-y-3 text-xs text-slate-500 font-medium">
              <li className="hover:text-amber-600 cursor-pointer">Track Order</li>
              <li className="hover:text-amber-600 cursor-pointer">Refunds</li>
              <li className="hover:text-amber-600 cursor-pointer">Verified Reviews</li>
              <li className="hover:text-amber-600 cursor-pointer">Contact Support</li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-[10px] text-slate-900 mb-6 uppercase tracking-[0.2em]">Contact</h4>
            <ul className="space-y-3 text-xs text-slate-500 font-medium font-mono">
              <li>help@nexus.store</li>
              <li>+1-800-NEXUS-HUB</li>
              <li>Mumbai, IN</li>
            </ul>
          </div>
        </div>
        <div className="max-w-screen-2xl mx-auto px-4 mt-20 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-bold text-slate-400">© 2024 NEXUS RETAIL VENTURES. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>
    </div>
  );
};
