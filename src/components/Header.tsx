import React from 'react';
import { Search, ShoppingCart, User, Menu, Bell, HelpCircle, Package } from 'lucide-react';
import { motion } from 'motion/react';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';

export const Header: React.FC = () => {
  const { totalCartItems: totalItems } = useStore();
  const { setCurrentView } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full bg-[#131921] text-white shadow-md">
      {/* Top utility bar */}
      <div className="bg-[#232f3e] px-4 py-1.5 flex justify-end gap-6 text-[10px] font-bold uppercase tracking-wider text-slate-300 border-b border-white/5">
        <span className="hover:text-white cursor-pointer transition-colors" onClick={() => setCurrentView('dashboard')}>Dashboard</span>
        <span className="hover:text-white cursor-pointer transition-colors" onClick={() => setCurrentView('orders')}>Track Orders</span>
        <span className="hover:text-white cursor-pointer transition-colors">Bulk Orders</span>
        <span className="hover:text-white cursor-pointer transition-colors">Help & Tutorials</span>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 h-16 flex items-center gap-4 md:gap-8">
        {/* Logo */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button className="md:hidden p-2 hover:bg-white/10 rounded-lg">
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 cursor-pointer group" id="logo" onClick={() => setCurrentView('dashboard')}>
            <div className="w-9 h-9 bg-amber-500 rounded flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
              <span className="text-slate-950 font-black text-xl italic leading-none">N</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-black tracking-tighter uppercase italic">nexus</span>
              <span className="text-[8px] font-bold tracking-[0.3em] text-amber-500 uppercase">Reseller</span>
            </div>
          </div>
        </div>

        {/* Search Bar - Professional/Amazon Vibe */}
        <div className="hidden md:flex flex-1 max-w-2xl relative group">
          <div className="flex w-full">
            <button className="bg-slate-100 text-slate-600 text-xs px-4 rounded-l-md border-r border-slate-200 hover:bg-slate-200 transition-colors">
              All
            </button>
            <input
              type="text"
              placeholder="Search wholesale products, brands or IDs..."
              className="flex-1 bg-white border-none focus:ring-0 focus:outline-none py-2.5 px-4 text-slate-900 text-sm placeholder:text-slate-400"
              id="search-input"
            />
            <button className="bg-amber-500 hover:bg-amber-600 text-slate-950 px-5 rounded-r-md transition-colors flex items-center justify-center group">
              <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-6 ml-auto">
          <div className="hidden lg:flex flex-col items-start cursor-pointer group">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Greetings</span>
            <div className="flex items-center gap-1">
              <span className="text-sm font-black group-hover:text-amber-500 transition-colors">Reseller Pro</span>
              <User className="w-3.5 h-3.5 text-amber-500" />
            </div>
          </div>
          
          <div className="hidden lg:flex flex-col items-start cursor-pointer group" onClick={() => setCurrentView('inventory')}>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Inventory</span>
            <div className="flex items-center gap-1">
              <span className="text-sm font-black group-hover:text-amber-500 transition-colors">My Listings</span>
            </div>
          </div>

          <motion.div 
            whileHover={{ scale: 1.05 }}
            onClick={() => setCurrentView('cart')}
            className="relative cursor-pointer py-1 group flex items-center"
          >
            <ShoppingCart className="w-8 h-8 text-white group-hover:text-amber-500 transition-colors" />
            {totalItems > 0 && (
              <span className="absolute -top-1 right-0 bg-amber-500 text-slate-950 text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-lg border-2 border-[#131921]">
                {totalItems}
              </span>
            )}
            <span className="hidden sm:inline-block ml-2 text-sm font-black uppercase tracking-tighter">Cart</span>
          </motion.div>
        </div>
      </div>
    </header>
  );
};
