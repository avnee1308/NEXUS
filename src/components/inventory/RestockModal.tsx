import React, { useState } from 'react';
import { ListedProduct } from '../../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, Box, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface Props {
  product: ListedProduct;
  onClose: () => void;
}

export const RestockModal: React.FC<Props> = ({ product, onClose }) => {
  const { updateInventory } = useStore();
  const [amount, setAmount] = useState<number>(50);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleRestock = (e: React.FormEvent) => {
    e.preventDefault();
    updateInventory(product.id, amount, 'restock');
    setIsSuccess(true);
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden"
      >
        <div className="p-8">
          {isSuccess ? (
            <div className="py-12 text-center">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                 <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-2">Restocked Successfully</h3>
              <p className="text-slate-500 text-sm font-medium italic">Warehouse logs updated for {product.title}.</p>
            </div>
          ) : (
            <>
              <div className="flex items-start justify-between mb-8">
                <div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight italic">Inventory Restock</h3>
                  <p className="text-xs text-slate-500 font-medium">Adding units to your live listing.</p>
                </div>
                <button 
                  onClick={onClose}
                  className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl mb-8 border border-slate-100">
                <img src={product.image} className="w-12 h-12 rounded-xl object-cover border border-slate-200" />
                <div>
                   <h4 className="text-sm font-black text-slate-900">{product.title}</h4>
                   <span className="text-[10px] font-bold text-slate-400 uppercase">Current Stock: {product.stock} Units</span>
                </div>
              </div>

              <form onSubmit={handleRestock} className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Quantity to add</label>
                  <div className="grid grid-cols-2 gap-3">
                     {[10, 50, 100, 500].map(val => (
                       <button 
                        key={val}
                        type="button"
                        onClick={() => setAmount(val)}
                        className={`py-3 rounded-xl text-xs font-black transition-all ${amount === val ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/20' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                       >
                         +{val}
                       </button>
                     ))}
                  </div>
                  <input 
                    type="number"
                    min="1"
                    value={amount}
                    onChange={(e) => setAmount(parseInt(e.target.value) || 0)}
                    className="w-full mt-4 px-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-xl text-sm font-medium focus:border-slate-900 outline-none transition-colors"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 bg-slate-950 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-slate-950/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                   Update Inventory <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
};