import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Store, ArrowRight, CheckCircle2 } from 'lucide-react';
import { UserRole } from '../../types';

interface RoleSelectionProps {
  onSelect: (role: UserRole) => void;
}

export const RoleSelection: React.FC<RoleSelectionProps> = ({ onSelect }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 py-12 select-none">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center justify-center w-16 h-16 bg-slate-900 rounded-2xl mb-6 shadow-2xl shadow-slate-900/20"
          >
            <span className="text-white font-black text-3xl italic">N</span>
          </motion.div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-3">Welcome to Nexus</h1>
          <p className="text-slate-500 font-medium max-w-md mx-auto">
            Choose your journey on the world's most advanced digital retail ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Buyer Option */}
          <motion.div
            whileHover={{ y: -8, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect('buyer')}
            className="group relative bg-white rounded-3xl p-8 border-2 border-transparent hover:border-blue-500 shadow-xl shadow-slate-200/50 cursor-pointer transition-all overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full translate-x-12 -translate-y-12 group-hover:bg-blue-500/10 transition-colors" />
            <div className="relative z-10">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-500 transition-colors">
                <ShoppingBag className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Buyer</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-8 font-medium">
                Browse premium catalogs, discover exclusive deals, and manage your personal orders with ease.
              </p>
              <ul className="space-y-3 mb-8">
                {['Verified Products', 'Fast Shipping', 'Secure Payments'].map((feat) => (
                  <li key={feat} className="flex items-center gap-2 text-xs font-bold text-slate-400">
                    <CheckCircle2 className="w-4 h-4 text-blue-500" /> {feat}
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-2 text-blue-600 font-black text-xs uppercase tracking-widest">
                Get Started <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </div>
            </div>
          </motion.div>

          {/* Seller Option */}
          <motion.div
            whileHover={{ y: -8, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect('seller')}
            className="group relative bg-slate-900 rounded-3xl p-8 border-2 border-transparent hover:border-amber-500 shadow-xl shadow-slate-900/20 cursor-pointer transition-all overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full translate-x-12 -translate-y-12 group-hover:bg-amber-500/10 transition-colors" />
            <div className="relative z-10">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors">
                <Store className="w-7 h-7 text-amber-500 group-hover:text-slate-950 transition-colors" />
              </div>
              <h3 className="text-2xl font-black text-white mb-3 tracking-tight">Seller</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-8 font-medium">
                Access wholesale prices, automate your inventory, and list products on multiple channels instantly.
              </p>
              <ul className="space-y-3 mb-8">
                {['High Margins', 'Automated Sourcing', 'Profit Tools'].map((feat) => (
                  <li key={feat} className="flex items-center gap-2 text-xs font-bold text-slate-500">
                    <CheckCircle2 className="w-4 h-4 text-amber-500" /> {feat}
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-2 text-amber-500 font-black text-xs uppercase tracking-widest">
                Start Selling <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
