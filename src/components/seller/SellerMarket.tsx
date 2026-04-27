import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, LayoutGrid, List, Target, Zap, Loader2, AlertCircle, RefreshCw } from 'lucide-react';
import { ProductGrid } from '../ProductGrid';
import { Product } from '../../types';
import { supplierApi } from '../../lib/supplierApi';
import { MarginAssistantModal } from '../MarginAssistantModal';

interface SellerMarketProps {
  onBuyClick?: (product: Product) => void;
}

export const SellerMarket: React.FC<SellerMarketProps> = ({ onBuyClick }) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAction = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await supplierApi.getProducts();
      setProducts(data);
    } catch (err: any) {
      setError(err.message || 'Supplier connection failed');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const categories = useMemo(() => ['All', ...new Set(products.map(p => p.category))], [products]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'All' || p.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category, products]);

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Market Catalog</h1>
          <p className="text-sm text-slate-500 font-medium">Browse high-margin products from verified global suppliers.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest cursor-pointer hover:bg-black transition-colors" onClick={fetchProducts}>
           {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : <RefreshCw className="w-3 h-3" />}
           Sync Catalog
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative flex-1 w-full max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text"
            placeholder="Search verified catalog..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border-transparent focus:bg-white focus:border-amber-500 rounded-xl text-sm font-medium transition-all"
          />
        </div>

        <div className="flex gap-4 w-full md:w-auto">
          <select 
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="flex-1 md:flex-none border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-bold bg-white text-slate-700 outline-none focus:border-amber-500"
          >
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
          
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button className="p-2 bg-white text-slate-900 rounded-lg shadow-sm">
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button className="p-2 text-slate-400 hover:text-slate-600">
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="min-h-[400px] flex flex-col items-center justify-center p-20 bg-white border-2 border-dashed border-slate-100 rounded-3xl">
           <Loader2 className="w-12 h-12 text-amber-500 animate-spin mb-6" />
           <h3 className="text-xl font-black text-slate-900 tracking-tight">Syncing with global warehouse...</h3>
           <p className="text-slate-500 text-sm font-medium italic">Optimizing supply chain routes for your hub.</p>
        </div>
      ) : error ? (
        <div className="min-h-[400px] flex flex-col items-center justify-center p-20 bg-red-50/50 border-2 border-dashed border-red-100 rounded-3xl text-center">
           <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mb-6">
              <AlertCircle className="w-8 h-8 text-red-600" />
           </div>
           <h3 className="text-xl font-black text-red-900 tracking-tight mb-2">Simulated API Timeout</h3>
           <p className="text-red-700/60 text-sm font-medium mb-8 max-w-xs">{error}</p>
           <button 
            onClick={fetchProducts}
            className="px-6 py-3 bg-red-600 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-red-700 transition-all shadow-xl shadow-red-900/20"
           >
             Reconnect Supplier
           </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ProductGrid products={filteredProducts} onBuyClick={handleAction} />
        </div>
      )}

      <MarginAssistantModal 
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};
