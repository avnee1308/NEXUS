import React, { useState } from 'react';
import { ListedProduct } from '../../types';
import { Package, Edit3, Trash2, AlertCircle, CheckCircle2, XCircle, Plus, Minus, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { RestockModal } from './RestockModal';

interface Props {
  products: ListedProduct[];
}

export const InventoryTable: React.FC<Props> = ({ products }) => {
  const { updateInventory } = useStore();
  const [selectedProduct, setSelectedProduct] = useState<ListedProduct | null>(null);

  if (products.length === 0) {
    return (
      <div className="bg-white border-2 border-dashed border-slate-100 rounded-3xl p-20 text-center">
        <Package className="w-12 h-12 text-slate-200 mx-auto mb-4" />
        <h3 className="text-xl font-black text-slate-900 mb-1">No products found</h3>
        <p className="text-slate-500 text-sm font-medium italic">Try adjusting your filters or list more products from the market.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-100">
            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Product Details</th>
            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Price</th>
            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Current Stock</th>
            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Demand Forecast</th>
            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Status</th>
            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Control</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {products.map((product) => {
            const isLow = product.stock > 0 && product.stock <= product.threshold;
            const isOut = product.stock === 0;
            const { getDemandInfo } = useStore();
            const demand = getDemandInfo(product.id);

            return (
              <tr key={product.id} className="group hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <img src={product.image} className="w-10 h-10 rounded-xl object-cover border border-slate-200" />
                    <div>
                      <span className="text-sm font-black text-slate-900 block leading-tight">{product.title}</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{product.category}</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs font-bold text-slate-600">₹{product.finalPrice.toLocaleString()}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-black italic ${isOut ? 'text-red-600' : isLow ? 'text-amber-600' : 'text-slate-900'}`}>
                      {product.stock} Units
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  {demand && (
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        {demand.level === 'High' ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-black text-red-600 uppercase">🔥 High</span>
                        ) : demand.level === 'Low' ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-black text-slate-400 uppercase">⚠️ Low</span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-black text-blue-600 uppercase">📊 Stable</span>
                        )}
                        <span className="text-[9px] font-bold text-slate-400 italic">Expected</span>
                      </div>
                      <p className="text-[10px] text-slate-500 font-medium leading-tight max-w-[120px]">{demand.recommendation}</p>
                      <p className="text-[9px] text-slate-400 italic leading-tight max-w-[120px]">{demand.reason}</p>
                    </div>
                  )}
                </td>
                <td className="px-6 py-4">
                  {isOut ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-red-50 text-red-700 rounded-full text-[9px] font-black uppercase tracking-wider">
                      <XCircle className="w-3 h-3" /> Out of Stock
                    </span>
                  ) : isLow ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 text-amber-700 rounded-full text-[9px] font-black uppercase tracking-wider">
                      <AlertCircle className="w-3 h-3" /> Low Stock
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-green-50 text-green-700 rounded-full text-[9px] font-black uppercase tracking-wider">
                      <CheckCircle2 className="w-3 h-3" /> Healthy
                    </span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => updateInventory(product.id, -1, 'manual')}
                      disabled={isOut}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all disabled:opacity-30 disabled:pointer-events-none"
                    >
                      <span className="sr-only">Decrease stock</span>
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={() => updateInventory(product.id, 1, 'manual')}
                      className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all"
                    >
                      <span className="sr-only">Increase stock</span>
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={() => setSelectedProduct(product)}
                      className="ml-4 px-3 py-1.5 bg-slate-900 text-white rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-lg shadow-slate-950/10 flex items-center gap-1.5"
                    >
                      Bulk Restock <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {selectedProduct && (
        <RestockModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </div>
  );
};
