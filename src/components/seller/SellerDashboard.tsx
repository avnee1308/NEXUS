import React, { useState } from 'react';
import { 
  LayoutDashboard, Package, TrendingUp, Users, Settings, 
  Search, Bell, ArrowUpRight, ArrowDownRight,
  RefreshCw, DollarSign, ListChecks, ArrowRight, Store, ShoppingBag, BarChart2,
  Truck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../../context/AuthContext';
import { SellerMarket } from './SellerMarket';
import { SellerOrders } from './SellerOrders';
import { SellerSyncedOrders } from './SellerSyncedOrders';
import { SellerCustomerBase } from './SellerCustomerBase';
import { SellerAnalytics } from '../charts/DashboardCharts';
import { SellerInventory } from './SellerInventory';
import { SellerLogistics } from './SellerLogistics';
import { useStore } from '../../context/StoreContext';

type SellerView = 'overview' | 'market' | 'orders' | 'synced-orders' | 'customer-base' | 'analytics' | 'inventory' | 'logistics';

export const SellerDashboard: React.FC<{ onBuy: (p: any) => void }> = ({ onBuy }) => {
  const { user, logout } = useAuth();
  const { sellerOrders: orders } = useStore();
  const [currentView, setCurrentView] = useState<SellerView>('overview');

  const navItems = [
    { id: 'overview', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'analytics', icon: BarChart2, label: 'Analytics' },
    { id: 'inventory', icon: Package, label: 'Inventory' },
    { id: 'logistics', icon: Truck, label: 'Logistics' },
    { id: 'market', icon: Store, label: 'Market' },
    { id: 'orders', icon: ListChecks, label: 'Orders' },
    { id: 'synced-orders', icon: RefreshCw, label: 'Synced Orders' },
    { id: 'customer-base', icon: ShoppingBag, label: 'Customer Base' },
  ];

  const renderView = () => {
    switch (currentView) {
      case 'market': return <SellerMarket onBuyClick={onBuy} />;
      case 'inventory': return <SellerInventory />;
      case 'orders': return <SellerOrders title="Sales Orders" />;
      case 'synced-orders': return <SellerOrders title="Synced Orders" isSynced />;
      case 'customer-base': return <SellerCustomerBase onBuy={onBuy} />;
      case 'analytics': return <SellerAnalytics orders={orders} />;
      case 'logistics': return <SellerLogistics />;
      default: return <SellerOverview user={user} orders={orders} onGoToAnalytics={() => setCurrentView('analytics')} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex overflow-hidden">
      {/* Seller Sidebar */}
      <aside className="w-64 bg-slate-950 text-white flex flex-col flex-shrink-0 z-50">
        <div className="p-6 border-b border-white/5">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-amber-500 rounded flex items-center justify-center">
              <span className="text-slate-950 font-black text-lg italic">N</span>
            </div>
            <span className="text-xl font-black tracking-tighter uppercase italic">nexus</span>
          </div>
          <span className="text-[10px] font-bold tracking-[0.2em] text-amber-500 uppercase">MERCHANT CENTER</span>
        </div>

        <nav className="flex-1 p-4 space-y-2 mt-4">
          {navItems.map((item) => (
            <button 
              key={item.id}
              onClick={() => setCurrentView(item.id as SellerView)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                currentView === item.id ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto">
          <div className="bg-white/5 rounded-2xl p-4 border border-white/5 mb-4">
            <h4 className="text-xs font-black text-white mb-1 uppercase tracking-widest">Enterprise Support</h4>
            <p className="text-[10px] text-slate-400 mb-3">Get 24/7 dedicated account assistance.</p>
            <button className="w-full py-2 bg-slate-800 text-[10px] font-bold rounded-lg hover:bg-slate-700 transition-colors">
              Chat with Agent
            </button>
          </div>
          <button 
            onClick={logout}
            className="w-full text-left px-4 py-2 text-xs font-bold text-red-400 hover:text-red-300 transition-colors"
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 h-screen overflow-y-auto flex flex-col">
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 h-20 flex items-center justify-between flex-shrink-0">
          <div>
            <h1 className="text-xl font-black text-slate-900 tracking-tight capitalize">{currentView.replace('-', ' ')}</h1>
            <p className="text-xs text-slate-500 font-medium">Store: <span className="text-amber-600 font-black">{user?.storeName || 'Primary Hub'}</span></p>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative group hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Find orders or shipments..." 
                className="bg-slate-100 border-transparent focus:bg-white focus:border-amber-500 focus:ring-0 rounded-xl py-2 pl-9 pr-4 text-xs font-medium transition-all w-64"
              />
            </div>
            
            <button className="p-2.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-amber-500 rounded-full border-2 border-white"></span>
            </button>

            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
              <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center font-black text-amber-500">
                {user?.email[0].toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

const SellerOverview: React.FC<{ user: any, orders: any[], onGoToAnalytics: () => void }> = ({ user, orders, onGoToAnalytics }) => {
  const totalRevenue = orders.reduce((acc, curr) => acc + curr.finalPrice, 0);
  
  return (
    <div className="p-8 pb-12 space-y-8 max-w-screen-xl font-sans">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, trend: '+12.4%', up: true, icon: DollarSign, color: 'text-blue-600', action: onGoToAnalytics },
          { label: 'Store Rank', value: '#1,240', trend: 'Top 5%', up: true, icon: TrendingUp, color: 'text-amber-500' },
          { label: 'Total Orders', value: orders.length.toString(), trend: '+4 new', up: true, icon: ListChecks, color: 'text-green-600' },
          { label: 'Merchant Health', value: 'Prime', trend: 'Stable', up: true, icon: Users, color: 'text-purple-600' },
        ].map((stat) => (
          <motion.div 
            key={stat.label}
            whileHover={{ y: -4 }}
            onClick={stat.action}
            className={`bg-white p-6 rounded-2xl shadow-sm border border-slate-200 ${stat.action ? 'cursor-pointer hover:border-blue-500/30' : ''}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-2.5 rounded-xl bg-slate-50 ${stat.color}`}>
                <stat.icon className="w-4 h-4" />
              </div>
              <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-tighter ${stat.up ? 'text-green-600' : 'text-red-500'}`}>
                {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.trend}
              </div>
            </div>
            <h3 className="text-3xl font-black text-slate-900 tracking-tighter mb-1">{stat.value}</h3>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</span>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-8 flex flex-col justify-center relative overflow-hidden">
           <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
              <TrendingUp className="w-64 h-64" />
           </div>
           <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tighter">Scale Your Hub<span className="text-amber-500">.</span></h2>
           <p className="text-slate-500 text-sm font-medium leading-relaxed max-w-sm mb-8">
              Nexus Merchant Hub provides you with the infrastructure of a Fortune 500 company. Start listing products from the Market and track your growth.
           </p>
           <div className="flex gap-4">
              <button className="px-6 py-3 bg-slate-950 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-xl shadow-slate-950/20">Explore Catalog</button>
              <button className="px-6 py-3 bg-white border border-slate-200 text-slate-900 rounded-xl font-black text-xs uppercase tracking-widest">Read Guide</button>
           </div>
        </div>

        <div className="bg-slate-900 rounded-2xl p-6 text-white">
           <h4 className="text-xs font-black uppercase tracking-widest text-amber-500 mb-6">Quick Actions</h4>
           <div className="space-y-3">
              <button 
                onClick={onGoToAnalytics}
                className="w-full flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all text-left group"
              >
                 <span className="text-xs font-bold">View Analytics</span>
                 <BarChart2 className="w-4 h-4 text-slate-500 group-hover:text-amber-500 transition-colors" />
              </button>
              <button className="w-full flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all text-left group">
                 <span className="text-xs font-bold">Verify Storefront</span>
                 <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-amber-500 transition-colors" />
              </button>
              <button className="w-full flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all text-left group">
                 <span className="text-xs font-bold">Invite Partner</span>
                 <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-amber-500 transition-colors" />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};
