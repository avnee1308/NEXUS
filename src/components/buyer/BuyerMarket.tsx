import React, { useState, useMemo, useEffect } from 'react';
import { Search, Filter, ShoppingCart, Star, Loader2, RefreshCw, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../../types';
import { supplierApi } from '../../lib/supplierApi';

interface Props {
  onBuy: (product: Product) => void;
}

export const BuyerMarket: React.FC<Props> = ({ onBuy }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await supplierApi.getProducts();
      setProducts(data);
    } catch (err: any) {
      setError(err.message || 'Connection failed');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const categories = useMemo(() => ['All', ...new Set(products.map(p => p.category))], [products]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'All' || p.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category, products]);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight italic">Nexus Premium Store<span className="text-blue-600">.</span></h1>
          <p className="text-slate-500 font-medium text-lg italic opacity-80 mt-2">Curated products directly from the source.</p>
        </div>
        <div className="flex p-1 bg-slate-100 rounded-xl" onClick={fetchProducts}>
           <div className="px-4 py-2 flex items-center gap-2 cursor-pointer hover:bg-white rounded-lg transition-all text-[10px] font-black uppercase tracking-widest text-slate-900">
             {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
             Sync Stock
           </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-12">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search our collection..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl text-sm font-medium shadow-sm focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
          />
        </div>
        <div className="flex gap-2 p-1 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-x-auto">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${category === cat ? 'bg-slate-950 text-white' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-32 bg-white rounded-[40px] border border-slate-100">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-6" />
          <p className="text-slate-400 font-black uppercase tracking-[0.2em] animate-pulse">Initializing Marketplace...</p>
        </div>
      ) : error ? (
        <div className="text-center py-20 bg-red-50 rounded-[40px] border border-red-100">
           <AlertCircle className="w-16 h-16 text-red-600 mx-auto mb-6" />
           <h3 className="text-2xl font-black text-red-900 italic mb-2">Service unavailable</h3>
           <p className="text-red-700/60 font-medium mb-8">Supplier network timed out. Please retry.</p>
           <button onClick={fetchProducts} className="px-8 py-4 bg-red-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-red-900/20">Retry Sync</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <motion.div 
              key={product.id}
              whileHover={{ y: -10 }}
              className="bg-white rounded-[40px] border border-slate-100 p-2 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 transition-all group"
            >
              <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden">
                <img src={product.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-6 left-6 flex gap-2">
                   <div className="px-3 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-black text-slate-950 flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-500" /> {product.rating}
                   </div>
                </div>
              </div>
              <div className="p-6">
                <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-2 block">{product.category}</span>
                <h3 className="text-xl font-black text-slate-900 leading-tight mb-4">{product.title}</h3>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Price</span>
                    <span className="text-2xl font-black text-slate-950 italic">₹{product.basePrice.toLocaleString()}</span>
                  </div>
                  <button 
                    onClick={() => onBuy(product)}
                    className="px-6 py-4 bg-slate-950 text-white rounded-[20px] font-black text-xs uppercase tracking-widest hover:bg-blue-600 shadow-xl shadow-slate-950/20 transition-all flex items-center gap-2"
                  >
                    Buy Now <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
