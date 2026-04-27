import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { ShoppingBag, Search, ShoppingCart, User as UserIcon, CheckCircle2, ArrowRight, Star, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ListedProduct } from '../../types';
import { SellerMarket } from './SellerMarket';

export const SellerCustomerBase: React.FC<{ onBuy?: (p: any) => void }> = ({ onBuy }) => {
  const { listedProducts } = useStore();
  const [mode, setMode] = useState<'preview' | 'sourcing'>('preview');

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 overflow-y-auto">
      <div className="p-8">
        <div className="flex items-center gap-4 bg-white p-2 rounded-2xl border border-slate-200 w-fit mb-8 shadow-sm">
           <button 
            onClick={() => setMode('preview')}
            className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${mode === 'preview' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'}`}
           >
             Storefront Preview
           </button>
           <button 
            onClick={() => setMode('sourcing')}
            className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${mode === 'sourcing' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'}`}
           >
             Sourcing Market
           </button>
        </div>

        {mode === 'sourcing' ? (
          <SellerMarket onBuyClick={onBuy} />
        ) : (
          <>
            <div className="bg-slate-900 text-white rounded-3xl p-8 mb-8 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-12 opacity-10">
                  <ShoppingBag className="w-48 h-48" />
               </div>
               <div className="relative z-10 max-w-lg">
                 <span className="inline-block px-3 py-1 bg-amber-500 text-slate-950 text-[10px] font-black rounded-full uppercase tracking-widest mb-4">Storefront Live</span>
                 <h2 className="text-3xl font-black tracking-tight mb-4 leading-tight">Live Store View.</h2>
                 <p className="text-slate-400 text-sm font-medium leading-relaxed">
                   This is how your final storefront looks to customers. All products shown here are synced from your sourcing catalogs.
                 </p>
               </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {listedProducts.length === 0 ? (
                <div className="col-span-full bg-white rounded-3xl p-20 border border-slate-200 text-center">
                   <h3 className="text-xl font-black text-slate-900 mb-2">Your storefront is empty</h3>
                   <p className="text-slate-500 text-sm font-medium mb-8">Switch to 'Sourcing Market' to buy products for your inventory.</p>
                   <button 
                    onClick={() => setMode('sourcing')}
                    className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold text-xs uppercase tracking-widest"
                   >
                    Go to Market
                   </button>
                </div>
              ) : (
                listedProducts.map(product => {
                  const isOut = product.stock === 0;
                  return (
                    <motion.div 
                      key={product.id}
                      whileHover={!isOut ? { y: -8 } : {}}
                      onClick={() => {
                        if (!isOut && onBuy) {
                          onBuy(product);
                        }
                      }}
                      className={`bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all ${isOut ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer group'}`}
                    >
                      <div className="relative aspect-square">
                        <img src={product.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                        <div className="absolute top-4 left-4 flex gap-2">
                          <span className="px-2 py-1 bg-white/90 backdrop-blur-md rounded-lg text-[9px] font-black uppercase tracking-wider text-slate-900 flex items-center gap-1 shadow-sm">
                            <Star className="w-2.5 h-2.5 text-amber-500 fill-amber-500" /> {product.rating}
                          </span>
                        </div>
                        {isOut && (
                          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center p-4">
                            <div className="px-4 py-2 bg-white rounded-lg text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 shadow-xl">
                              Out of Stock
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="p-5">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">{product.category}</span>
                        <h4 className="text-sm font-black text-slate-900 leading-tight mb-2 group-hover:text-blue-600 transition-colors">{product.title}</h4>
                        <div className="flex items-center justify-between mt-4">
                          <span className="text-lg font-black text-slate-950 italic">₹{product.finalPrice.toLocaleString()}</span>
                          {!isOut && (
                            <div className="p-2 bg-slate-900 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-all">
                              <ArrowRight className="w-4 h-4" />
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

