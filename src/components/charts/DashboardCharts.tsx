import React, { useMemo } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, AreaChart, Area, BarChart, Bar,
  Cell
} from 'recharts';
import { motion } from 'motion/react';
import { TrendingUp, DollarSign, ListChecks, ArrowUpRight, ArrowDownRight, RefreshCw, Zap, Sparkles, Box } from 'lucide-react';
import { Order } from '../../types';
import { useStore } from '../../context/StoreContext';

interface AnalyticsProps {
  orders: Order[];
}

export const SellerAnalytics: React.FC<AnalyticsProps> = ({ orders }) => {
  const { listedProducts, getDemandInfo } = useStore();
  
  console.log('[SellerAnalytics] Received Orders:', orders.length);

  const demandInsights = useMemo(() => {
    return listedProducts.map(product => ({
      product,
      demand: getDemandInfo(product.id)
    })).filter(item => item.demand).slice(0, 3);
  }, [listedProducts, getDemandInfo]);

  const chartData = useMemo(() => {
    // Group orders by date (last 7 days by default for this mock)
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      return d.toISOString().split('T')[0];
    });

    const statsByDay = last7Days.reduce((acc, date) => {
      acc[date] = { date, revenue: 0, profit: 0, count: 0 };
      return acc;
    }, {} as Record<string, any>);

    orders.forEach(order => {
      const date = new Date(order.createdAt).toISOString().split('T')[0];
      if (statsByDay[date]) {
        statsByDay[date].revenue += order.finalPrice;
        statsByDay[date].profit += order.margin;
        statsByDay[date].count += 1;
      }
    });

    return Object.values(statsByDay);
  }, [orders]);

  const totals = useMemo(() => {
    return orders.reduce((acc, order) => ({
      revenue: acc.revenue + order.finalPrice,
      profit: acc.profit + order.margin,
      count: acc.count + 1
    }), { revenue: 0, profit: 0, count: 0 });
  }, [orders]);

  const insights = useMemo(() => {
    if (orders.length === 0) return null;

    const productsMap: Record<string, { title: string, count: number, profit: number }> = {};
    orders.forEach(order => {
      if (!productsMap[order.productId]) {
        productsMap[order.productId] = { title: order.productId, count: 0, profit: 0 };
      }
      productsMap[order.productId].count++;
      productsMap[order.productId].profit += order.margin;
    });

    const products = Object.values(productsMap);
    const highestProfit = [...products].sort((a, b) => b.profit - a.profit)[0];
    const lowestProfit = [...products].sort((a, b) => a.profit - b.profit)[0];
    const avgMargin = totals.profit / totals.count;

    // Previous period simulation
    const prevProfit = totals.profit * 0.85; // Mock 15% growth
    const growth = ((totals.profit - prevProfit) / prevProfit) * 100;

    return { highestProfit, lowestProfit, avgMargin, growth };
  }, [orders, totals]);

  return (
    <div className="p-8 space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight italic">Profit Intelligence</h1>
          <p className="text-sm text-slate-500 font-medium italic opacity-70">Deep dive into your store's velocity and profitability.</p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-xl">
           <button className="px-4 py-1.5 bg-white shadow-sm rounded-lg text-[10px] font-black uppercase tracking-widest text-slate-900">7 Days</button>
           <button className="px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-slate-500">30 Days</button>
        </div>
      </div>

      {/* Smart Insights Section */}
      {insights && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-slate-900 text-white p-6 rounded-3xl md:col-span-2 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <TrendingUp className="w-24 h-24" />
            </div>
            <div className="relative z-10">
              <span className="inline-block px-2 py-1 bg-blue-500 text-[8px] font-black uppercase tracking-widest rounded mb-4">Smart Insight</span>
              <h3 className="text-xl font-bold mb-2">Profit Growth</h3>
              <p className="text-slate-400 text-xs font-medium mb-4 max-w-[200px]">Your net profit increased by <span className="text-green-400 font-black">{insights.growth.toFixed(1)}%</span> compared to previous period.</p>
              <div className="flex items-center gap-2 text-green-400">
                <ArrowUpRight className="w-4 h-4" />
                <span className="text-xs font-black uppercase tracking-widest">Outperforming Market</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-3xl border border-slate-200">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-4">Highest Profit Item</span>
            <h4 className="text-sm font-black text-slate-900 mb-1 truncate">{insights.highestProfit.title}</h4>
            <div className="text-2xl font-black text-green-600 tracking-tighter">₹{insights.highestProfit.profit.toLocaleString()}</div>
            <p className="text-[10px] text-slate-400 font-bold uppercase mt-2">Total Yield</p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-4">Avg Margin / Order</span>
            <div className="text-2xl font-black text-blue-600 tracking-tighter">₹{insights.avgMargin.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
            <p className="text-[10px] text-slate-400 font-bold uppercase mt-2">Efficiency Rating</p>
          </div>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Gross Revenue', value: `₹${totals.revenue.toLocaleString()}`, color: 'bg-blue-600', icon: DollarSign },
          { label: 'Net Profit', value: `₹${totals.profit.toLocaleString()}`, color: 'bg-green-600', icon: TrendingUp },
          { label: 'Order Volume', value: totals.count.toString(), color: 'bg-slate-900', icon: ListChecks },
        ].map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group"
          >
            <div className={`w-12 h-12 ${stat.color} text-white rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</h3>
            <div className="text-3xl font-black text-slate-950 tracking-tighter">{stat.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Strategic Demand Forecast */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
           <Zap className="w-5 h-5 text-amber-500 fill-amber-500" />
           <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest italic">Strategic Demand Forecast</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {demandInsights.map((insight, i) => (
             <motion.div 
               key={insight.product.id}
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ delay: 0.3 + (i * 0.1) }}
               className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col"
             >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <img src={insight.product.image} className="w-8 h-8 rounded-lg object-cover border border-slate-100" />
                    <span className="text-[10px] font-black text-slate-900 uppercase truncate max-w-[120px]">{insight.product.title}</span>
                  </div>
                  {insight.demand?.level === 'High' ? (
                     <span className="px-2 py-0.5 bg-red-50 text-red-600 text-[8px] font-black rounded-full uppercase">🔥 High Demand</span>
                  ) : insight.demand?.level === 'Low' ? (
                     <span className="px-2 py-0.5 bg-slate-50 text-slate-400 text-[8px] font-black rounded-full uppercase">⚠️ Low Demand</span>
                  ) : (
                     <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[8px] font-black rounded-full uppercase">📊 Stable</span>
                  )}
                </div>

                <div className="flex-1">
                   <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="w-3 h-3 text-amber-500" />
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nexus Prediction</span>
                   </div>
                   <div className="space-y-2 mb-4">
                     {insight.demand?.reasons.map((reason, idx) => (
                       <div key={idx} className="flex gap-2">
                         <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1 flex-shrink-0" />
                         <p className="text-[11px] font-bold text-slate-900 leading-tight">
                           {reason}
                         </p>
                       </div>
                     ))}
                   </div>
                </div>

                <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                   <div className="flex items-center gap-1.5">
                      <Box className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{insight.product.stock} in Stock</span>
                   </div>
                   <div className={`text-[10px] font-black uppercase tracking-widest ${
                     insight.demand?.recommendation === 'Increase stock' ? 'text-green-600' : 
                     insight.demand?.recommendation === 'Reduce stock' ? 'text-red-500' : 'text-blue-600'
                   }`}>
                      {insight.demand?.recommendation}
                   </div>
                </div>
             </motion.div>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Revenue Chart */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest">Revenue Forecast</h2>
            <span className="text-[10px] font-black text-green-600 uppercase tracking-widest flex items-center gap-1">
              <ArrowUpRight className="w-3 h-3" /> Growth: +14.2%
            </span>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }}
                  tickFormatter={(str) => {
                    const d = new Date(str);
                    return d.toLocaleDateString('en-US', { weekday: 'short' });
                  }}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                    fontSize: '12px',
                    fontWeight: 700
                  }}
                  cursor={{ stroke: '#2563eb', strokeWidth: 1, strokeDasharray: '4 4' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#2563eb" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Profit Margin Chart */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest">Profit Velocity</h2>
            <span className="text-[10px] font-black text-amber-600 uppercase tracking-widest flex items-center gap-1">
              <RefreshCw className="w-3 h-3 animate-spin-slow" /> Real-time
            </span>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }}
                  tickFormatter={(str) => {
                    const d = new Date(str);
                    return d.toLocaleDateString('en-US', { weekday: 'short' });
                  }}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                    fontSize: '12px',
                    fontWeight: 700
                  }}
                  cursor={{ fill: '#f1f5f9', radius: [8, 8, 0, 0] }}
                />
                <Bar 
                  dataKey="profit" 
                  fill="#10b981" 
                  radius={[8, 8, 0, 0]}
                  barSize={32}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.profit > 1000 ? '#059669' : '#10b981'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent opacity-50" />
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
           <div className="max-w-md">
              <h2 className="text-2xl font-black italic tracking-tighter mb-4">Elite Merchant Insights.</h2>
              <p className="text-slate-400 text-sm font-medium leading-relaxed">
                Connect your external GST data to unlock automated tax filing and advanced predictive analytics powered by Nexus AI Core.
              </p>
           </div>
           <button className="px-8 py-4 bg-white text-slate-950 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:scale-105 transition-all shadow-2xl shadow-blue-500/20">
              Upgrade to Pro
           </button>
        </div>
      </div>
    </div>
  );
};
