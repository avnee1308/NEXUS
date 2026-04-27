import React, { useState, useMemo } from 'react';
import { useStore } from '../../context/StoreContext';
import { InventoryTable } from '../inventory/InventoryTable';
import { StockHistory } from '../inventory/StockHistory';
import { Package, Search, Filter, ArrowUpRight, ArrowDownRight, History, Box } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const SellerInventory: React.FC = () => {
  const { listedProducts, stockLogs } = useStore();
  const [activeTab, setActiveTab] = useState<'inventory' | 'history'>('inventory');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'low' | 'out'>('all');

  const filteredProducts = useMemo(() => {
    return listedProducts.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = 
        filter === 'all' ? true :
        filter === 'low' ? p.stock > 0 && p.stock <= p.threshold :
        p.stock === 0;
      return matchesSearch && matchesFilter;
    });
  }, [listedProducts, search, filter]);

  const stats = useMemo(() => {
    const totalItems = listedProducts.reduce((acc, p) => acc + p.stock, 0);
    const lowStock = listedProducts.filter(p => p.stock > 0 && p.stock <= p.threshold).length;
    const outOfStock = listedProducts.filter(p => p.stock === 0).length;
    return { totalItems, lowStock, outOfStock };
  }, [listedProducts]);

  if (listedProducts.length === 0) {
    return (
      <div className="p-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-20 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6">
            <Box className="w-8 h-8 text-slate-300" />
          </div>
          <h3 className="text-lg font-black text-slate-900 uppercase tracking-widest mb-2">Inventory Empty</h3>
          <p className="text-sm text-slate-500 font-medium max-w-xs">List products from the Market to begin managing your stock levels.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight italic">Nexus Inventory Control</h1>
          <p className="text-sm text-slate-500 font-medium italic opacity-70">Monitor and manage your warehouse stock across all hubs.</p>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-xl">
           <button 
            onClick={() => setActiveTab('inventory')}
            className={`flex items-center gap-2 px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'inventory' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
           >
             <Box className="w-3 h-3" /> Live Stock
           </button>
           <button 
            onClick={() => setActiveTab('history')}
            className={`flex items-center gap-2 px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'history' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
           >
             <History className="w-3 h-3" /> Change Log
           </button>
        </div>
      </div>

      {activeTab === 'inventory' ? (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                <div className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Total Stock Units</div>
                <div className="text-3xl font-black text-slate-900 tracking-tighter">{stats.totalItems.toLocaleString()}</div>
            </div>
            <div className={`p-6 rounded-3xl border transition-colors ${stats.lowStock > 0 ? 'bg-amber-50 border-amber-200' : 'bg-white border-slate-200'}`}>
                <div className={`text-xs font-black uppercase tracking-widest mb-1 ${stats.lowStock > 0 ? 'text-amber-600' : 'text-slate-400'}`}>Low Stock Alerts</div>
                <div className={`text-3xl font-black tracking-tighter ${stats.lowStock > 0 ? 'text-amber-700' : 'text-slate-900'}`}>{stats.lowStock}</div>
            </div>
            <div className={`p-6 rounded-3xl border transition-colors ${stats.outOfStock > 0 ? 'bg-red-50 border-red-200' : 'bg-white border-slate-200'}`}>
                <div className={`text-xs font-black uppercase tracking-widest mb-1 ${stats.outOfStock > 0 ? 'text-red-600' : 'text-slate-400'}`}>Out of Stock Items</div>
                <div className={`text-3xl font-black tracking-tighter ${stats.outOfStock > 0 ? 'text-red-700' : 'text-slate-900'}`}>{stats.outOfStock}</div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
             <div className="relative w-full md:w-96">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text"
                  placeholder="Search inventory..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-slate-950 focus:border-transparent transition-all outline-none"
                />
             </div>
             <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-slate-400 mr-2" />
                <button 
                  onClick={() => setFilter('all')}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filter === 'all' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-500'}`}
                >
                  All
                </button>
                <button 
                  onClick={() => setFilter('low')}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filter === 'low' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500'}`}
                >
                  Low Stock
                </button>
                <button 
                  onClick={() => setFilter('out')}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filter === 'out' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-500'}`}
                >
                  Out of Stock
                </button>
             </div>
          </div>

          <InventoryTable products={filteredProducts} />
        </>
      ) : (
        <StockHistory logs={stockLogs} />
      )}
    </div>
  );
};
