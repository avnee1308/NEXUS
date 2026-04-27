import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, TrendingUp, Info, ArrowRight, ShieldCheck } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';

interface MarginAssistantModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const MarginAssistantModal: React.FC<MarginAssistantModalProps> = ({ product, isOpen, onClose }) => {
  const { addListedProduct: listProduct, sellerOrders: orders } = useStore();
  const [margin, setMargin] = useState<number>(25);
  const [marginType, setMarginType] = useState<'value' | 'percent'>('percent');
  const [stock, setStock] = useState<number>(50);

  // Smart Recommendation Logic
  const recommendation = useEffect(() => {
    if (!product) return;
    // Simple logic: base price * 0.25 as default
    // In a real app, we would look at avg margins in `orders`
    const avgMarginPercent = orders.length > 0 
      ? (orders.reduce((acc, o) => acc + (o.margin / o.basePrice), 0) / orders.length) * 100 
      : 25;
    
    setMargin(Math.round(avgMarginPercent));
  }, [product, orders]);

  if (!product) return null;

  const finalPrice = marginType === 'value' 
    ? product.basePrice + margin 
    : product.basePrice * (1 + margin / 100);

  const profit = finalPrice - product.basePrice;

  const handleList = () => {
    listProduct(product, margin, marginType, stock);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-white rounded-[40px] shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col md:flex-row h-full">
              {/* Left Side: Product Info */}
              <div className="w-full md:w-5/12 bg-slate-50 p-8 border-r border-slate-100 flex flex-col">
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-6 border border-slate-200">
                  <img src={product.image} className="w-full h-full object-cover" alt={product.title} />
                </div>
                <h3 className="font-black text-slate-900 text-lg leading-tight mb-2 italic">Product Core.</h3>
                <p className="text-slate-500 text-xs font-medium leading-relaxed mb-4">{product.description}</p>
                <div className="mt-auto space-y-3">
                   <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                      <span>Source Price</span>
                      <span className="text-slate-900">₹{product.basePrice.toLocaleString()}</span>
                   </div>
                   <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                      <span>Supplier Hub</span>
                      <span className="text-blue-600">Verified Elite</span>
                   </div>
                </div>
              </div>

              {/* Right Side: Margin Assistant */}
              <div className="flex-1 p-8 md:p-10">
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <h2 className="text-2xl font-black text-slate-900 italic tracking-tight">Margin Assistant.</h2>
                    <p className="text-xs text-slate-500 font-medium">Configure your profit strategy.</p>
                  </div>
                  <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-all">
                    <X className="w-5 h-5 text-slate-400" />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Smart Recommendation Card */}
                  <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 flex items-start gap-4">
                    <div className="p-2 bg-amber-500 text-slate-950 rounded-xl">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-1 leading-none">Smart Recommendation</h4>
                      <p className="text-[10px] text-amber-700 font-bold">Suggested Margin: <span className="text-slate-950">25%</span> based on niche trends.</p>
                      <button 
                        onClick={() => { setMargin(25); setMarginType('percent'); }}
                        className="mt-2 text-[10px] font-black text-slate-950 underline decoration-amber-500 underline-offset-4 uppercase"
                      >
                        Apply Now
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Margin Amount</label>
                      <div className="relative">
                        <input 
                          type="number"
                          value={margin}
                          onChange={(e) => setMargin(Number(e.target.value))}
                          className="w-full bg-slate-50 border-2 border-slate-100 px-4 py-3 rounded-xl text-sm font-black focus:border-slate-950 outline-none transition-all"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">
                          {marginType === 'percent' ? '%' : '₹'}
                        </span>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Strategy</label>
                      <div className="flex bg-slate-100 p-1 rounded-xl">
                        <button 
                          onClick={() => setMarginType('percent')}
                          className={`flex-1 py-2 rounded-lg text-[10px] font-black uppercase transition-all ${marginType === 'percent' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                          Percent
                        </button>
                        <button 
                          onClick={() => setMarginType('value')}
                          className={`flex-1 py-2 rounded-lg text-[10px] font-black uppercase transition-all ${marginType === 'value' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                          Value
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-slate-950 rounded-3xl text-white space-y-4">
                    <div className="flex justify-between items-center text-slate-400 text-[10px] font-black uppercase tracking-widest">
                       <span>Consumer List Price</span>
                       <span className="text-white">₹{finalPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                       <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Net Profit Hub</span>
                       <span className="text-2xl font-black text-amber-500 italic">₹{profit.toLocaleString()}</span>
                    </div>
                  </div>

                  <button 
                    onClick={handleList}
                    className="w-full py-5 bg-slate-950 text-white rounded-[30px] font-black text-xs uppercase tracking-widest shadow-2xl shadow-slate-950/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group"
                  >
                    Deploy to Storefront <ArrowRight className="w-4 h-4 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
