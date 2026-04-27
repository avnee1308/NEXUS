import React, { useMemo, useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { generateRouteOptimization } from '../../lib/routeEngine';
import { 
  Truck, 
  AlertTriangle, 
  Clock, 
  MapPin, 
  ChevronRight, 
  BarChart3, 
  ShieldCheck, 
  Search,
  Filter,
  Navigation,
  ExternalLink,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DeliveryMap } from '../map/DeliveryMap';
import { RoutePanel } from '../tracking/RoutePanel';
import { Timeline } from '../tracking/Timeline';
import { format } from 'date-fns';

export const SellerLogistics: React.FC = () => {
  const { sellerOrders: orders } = useStore();
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Simulation state for the tracking modal
  const [simulationProgress, setSimulationProgress] = useState(45);

  React.useEffect(() => {
    if (!selectedOrderId) return;
    const interval = setInterval(() => {
      setSimulationProgress(prev => (prev >= 100 ? 0 : prev + 0.05));
    }, 100);
    return () => clearInterval(interval);
  }, [selectedOrderId]);

  // Derived Logistics Data
  const logisticsData = useMemo(() => {
    return orders.map(order => ({
      ...order,
      logistics: generateRouteOptimization(order.id)
    }));
  }, [orders]);

  const stats = useMemo(() => {
    const inTransit = logisticsData.filter(o => o.status === 'shipped').length;
    const delayed = logisticsData.filter(o => o.logistics.delayRisk === 'High').length;
    const atRisk = logisticsData.filter(o => o.logistics.delayRisk === 'Medium').length;
    
    return { inTransit, delayed, atRisk };
  }, [logisticsData]);

  const filteredOrders = logisticsData.filter(o => 
    o.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
    o.customerName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedOrder = logisticsData.find(o => o.id === selectedOrderId);

  return (
    <div className="p-8 space-y-8 max-w-screen-xl mx-auto font-sans">
      {/* Logistics Header & Stats */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
           <h1 className="text-3xl font-black text-slate-900 tracking-tighter">Logistics Intelligence<span className="text-amber-500">.</span></h1>
           <p className="text-sm text-slate-500 font-medium mt-1">Predictive tracking and supply chain risk mitigation.</p>
        </div>
        
        <div className="flex gap-4">
           <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm min-w-[140px]">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">In Transit</span>
              <span className="text-xl font-black text-slate-900">{stats.inTransit}</span>
           </div>
           <div className="bg-red-50 p-4 rounded-2xl border border-red-100 shadow-sm min-w-[140px]">
              <span className="text-[10px] font-black text-red-400 uppercase tracking-widest block mb-1">Delayed</span>
              <span className="text-xl font-black text-red-600">{stats.delayed}</span>
           </div>
           <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 shadow-sm min-w-[140px]">
              <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest block mb-1">At Risk</span>
              <span className="text-xl font-black text-amber-600">{stats.atRisk}</span>
           </div>
        </div>
      </div>

      {/* Alerts Banner */}
      {stats.delayed > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900 text-white p-6 rounded-3xl flex items-center justify-between overflow-hidden relative shadow-xl"
        >
          <div className="absolute top-0 right-0 p-8 opacity-10 blur-xl bg-red-500 rounded-full w-32 h-32" />
          <div className="flex items-center gap-6 relative z-10">
            <div className="w-12 h-12 bg-red-500 rounded-2xl flex items-center justify-center animate-pulse">
               <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <div>
               <h3 className="text-sm font-black uppercase tracking-widest text-red-500 mb-1">System Alert: Delivery Disruptions</h3>
               <p className="text-xs text-slate-400 font-medium">Multiple vectors identified with high delay risk due to regional weather patterns and transport maintenance.</p>
            </div>
          </div>
          <button className="px-5 py-2.5 bg-white/10 hover:bg-white/20 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all relative z-10">View Affected Orders</button>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Logistics List */}
        <div className="lg:col-span-2 space-y-4">
           <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-black text-slate-900 uppercase tracking-widest">Active Vectors</h2>
              <div className="flex gap-2">
                 <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                    <input 
                       type="text" 
                       placeholder="Filter shipments..."
                       value={searchQuery}
                       onChange={(e) => setSearchQuery(e.target.value)}
                       className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold focus:ring-amber-500 focus:border-amber-500 w-48"
                    />
                 </div>
                 <button className="p-2 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-slate-600 transition-colors">
                    <Filter className="w-4 h-4" />
                 </button>
              </div>
           </div>

           <div className="space-y-3">
              {filteredOrders.map((order) => (
                <motion.div 
                   layout
                   key={order.id}
                   className={`bg-white border p-5 rounded-2xl transition-all cursor-pointer hover:shadow-md ${
                      selectedOrderId === order.id ? 'border-amber-500 ring-4 ring-amber-500/10 shadow-lg' : 'border-slate-200 hover:border-amber-200'
                   }`}
                   onClick={() => setSelectedOrderId(order.id)}
                >
                   <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="flex items-center gap-4 flex-1">
                         <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            order.logistics.delayRisk === 'High' ? 'bg-red-100 text-red-600' : 
                            order.logistics.delayRisk === 'Medium' ? 'bg-amber-100 text-amber-600' : 'bg-green-100 text-green-600'
                         }`}>
                            <Truck className="w-5 h-5" />
                         </div>
                         <div>
                            <p className="text-xs font-black text-slate-900 leading-none mb-1">{order.id}</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{order.customerName}</p>
                         </div>
                      </div>

                      <div className="flex items-center gap-8 px-8 border-l border-r border-slate-50">
                         <div className="text-right">
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Route</span>
                            <span className="text-[11px] font-black text-slate-900">{order.logistics.bestRoute.name}</span>
                         </div>
                         <div className="text-right">
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">ETA</span>
                            <span className="text-[11px] font-black text-amber-600">{order.logistics.bestRoute.predictedTime} mins</span>
                         </div>
                      </div>

                      <div className="flex items-center gap-6 min-w-[180px] justify-end">
                         <div className="text-right">
                             <div className={`flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest mb-1 ${
                                order.logistics.delayRisk === 'High' ? 'text-red-600' : 
                                order.logistics.delayRisk === 'Medium' ? 'text-amber-500' : 'text-green-600'
                             }`}>
                                <AlertTriangle className="w-3 h-3" /> {order.logistics.delayRisk} Risk
                             </div>
                             <p className="text-[10px] font-bold text-slate-400 italic">Expected delay: {order.logistics.estimatedDelayMinutes}m</p>
                         </div>
                         <div className="p-2 bg-slate-50 text-slate-400 rounded-lg group-hover:bg-amber-500 group-hover:text-white transition-all">
                            <ChevronRight className="w-4 h-4" />
                         </div>
                      </div>
                   </div>
                </motion.div>
              ))}
           </div>
        </div>

        {/* Predictive Insights Sidebar */}
        <div className="space-y-6">
           <div className="bg-white p-6 rounded-3xl border border-slate-200">
              <div className="flex items-center gap-2 mb-6">
                 <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                    <BarChart3 className="w-4 h-4 text-blue-600" />
                 </div>
                 <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">Network Insights</h4>
              </div>
              
              <div className="space-y-6">
                 <div>
                    <div className="flex justify-between items-end mb-2">
                       <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Major Bottlenecks</span>
                       <span className="text-[10px] font-black text-red-500">Critical</span>
                    </div>
                    <div className="space-y-2">
                       <div className="p-3 bg-red-50 rounded-xl border border-red-100">
                          <p className="text-[11px] font-black text-red-700 mb-1 flex items-center gap-2">
                             <Navigation className="w-3 h-3" /> Industrial Corridor (North)
                          </p>
                          <p className="text-[9px] font-medium text-red-600">Affected by workforce strike. Diverting to Industrial Bypass.</p>
                       </div>
                    </div>
                 </div>

                 <div>
                    <div className="flex justify-between items-end mb-2">
                       <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">High-Efficiency Regions</span>
                       <span className="text-[10px] font-black text-green-600">Stable</span>
                    </div>
                    <div className="space-y-2">
                       <div className="p-3 bg-green-50 rounded-xl border border-green-100">
                          <p className="text-[11px] font-black text-green-700 mb-1 flex items-center gap-2">
                             <Navigation className="w-3 h-3" /> Coastal Expressway
                          </p>
                          <p className="text-[9px] font-medium text-green-600">Optimal traffic signals. Average delivery: -12 mins.</p>
                       </div>
                    </div>
                 </div>
              </div>
           </div>

           <div className="bg-slate-950 p-6 rounded-3xl text-white shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5 -mr-4 -mt-4 transition-transform group-hover:scale-110">
                 <ShieldCheck className="w-32 h-32" />
              </div>
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-amber-500 mb-2">Logistics Optimizer</h4>
              <p className="text-[10px] text-slate-400 font-medium mb-6 leading-relaxed">AI engine currently analyzing {orders.length} active vectors for potential cost-saving diversions.</p>
              <button className="w-full py-3 bg-white text-slate-950 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-amber-500 transition-all flex items-center justify-center gap-2 group">
                 Run Deep Audit
                 <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
           </div>
        </div>
      </div>

      {/* Modal / Detailed View Overlay */}
      <AnimatePresence>
         {selectedOrderId && selectedOrder && (
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0 }}
             className="fixed inset-0 z-[60] bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
           >
             <motion.div 
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="bg-slate-50 w-full max-w-6xl rounded-[40px] shadow-2xl overflow-hidden flex flex-col h-[90vh]"
             >
                {/* Modal Header */}
                <div className="bg-white border-b border-slate-200 px-8 py-6 flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center">
                        <Truck className="w-6 h-6 text-amber-500" />
                      </div>
                      <div>
                        <h3 className="text-xl font-black text-slate-900 flex items-center gap-3 tracking-tighter">
                          Vector Tracking: {selectedOrder.id}
                          <span className={`text-[10px] px-3 py-1 rounded-full uppercase tracking-widest ${
                            selectedOrder.logistics.delayRisk === 'Low' ? 'bg-green-100 text-green-700' : 
                            selectedOrder.logistics.delayRisk === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                          }`}>
                            {selectedOrder.logistics.delayRisk} Risk Profile
                          </span>
                        </h3>
                        <p className="text-xs text-slate-500 font-medium mt-1">Customer: <span className="text-slate-900 font-bold">{selectedOrder.customerName}</span> • Region: Central Hub</p>
                      </div>
                   </div>
                   <button 
                      onClick={() => setSelectedOrderId(null)}
                      className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-900 hover:bg-slate-200 transition-all font-bold"
                   >
                     ×
                   </button>
                </div>

                {/* Modal Content - Scrollable */}
                <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
                   <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[500px]">
                      {/* Map View */}
                      <div className="lg:col-span-8">
                         <DeliveryMap progress={simulationProgress} bestRouteName={selectedOrder.logistics.bestRoute.name} />
                      </div>
                      
                      {/* Intelligence Side */}
                      <div className="lg:col-span-4 h-full">
                         <RoutePanel routeData={selectedOrder.logistics} />
                      </div>
                   </div>

                   {/* Timeline Section */}
                   <Timeline currentStage={Math.floor(simulationProgress / 16.7)} />

                   {/* Actions & Insights */}
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      <div className="bg-white p-6 rounded-3xl border border-slate-200">
                         <div className="flex items-center gap-2 mb-4">
                            <ShieldCheck className="w-4 h-4 text-amber-500" />
                            <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Suggested Action</h5>
                         </div>
                         <p className="text-sm font-bold text-slate-900 mb-4">
                           {selectedOrder.logistics.delayRisk === 'High' 
                             ? "Delay exceeding 30 mins predicted. Recommend priority re-routing or customer notification." 
                             : selectedOrder.logistics.delayRisk === 'Medium' 
                               ? "Normal traffic fluctuations. Continue monitoring for vector changes."
                               : "Optimal conditions. No action required."
                           }
                         </p>
                         <div className="grid grid-cols-1 gap-2">
                            <button className="w-full py-3 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all">Notify Customer</button>
                            {selectedOrder.logistics.delayRisk !== 'Low' && (
                              <button className="w-full py-3 bg-amber-500 text-slate-950 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-amber-600 transition-all">Manual Override</button>
                            )}
                         </div>
                      </div>

                      <div className="bg-white p-6 rounded-3xl border border-slate-200 lg:col-span-2">
                         <div className="flex items-center gap-2 mb-6">
                            <Navigation className="w-4 h-4 text-blue-500" />
                            <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Decision Logic Trace</h5>
                         </div>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 bg-slate-50 rounded-2xl">
                               <p className="text-[9px] font-black text-slate-400 uppercase mb-2">Best Selection</p>
                               <p className="text-xs font-bold text-slate-900 leading-relaxed italic">"{selectedOrder.logistics.bestRouteReasoning}"</p>
                            </div>
                            <div className="space-y-2">
                               {selectedOrder.logistics.bestRoute.reasons.slice(0, 2).map((r, i) => (
                                 <div key={i} className="flex gap-2 items-start text-[11px] font-medium text-slate-600">
                                   <div className="w-1 h-1 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                                   {r}
                                 </div>
                               ))}
                            </div>
                         </div>
                      </div>
                   </div>
                </div>

                {/* Footer Status Bar */}
                <div className="bg-white border-t border-slate-200 px-8 py-6 flex items-center justify-between">
                   <div className="flex items-center gap-12">
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Start Hub</span>
                        <span className="text-xs font-black text-slate-900">Nexus fulfillment Center A</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Vector Integrity</span>
                        <span className="text-xs font-black text-green-600 flex items-center gap-1">
                          <Zap className="w-3 h-3" /> 98.4% Accuracy
                        </span>
                      </div>
                   </div>
                   <div className="flex items-center gap-3">
                      <span className="text-[10px] font-bold text-slate-400 italic">Last synced: {format(new Date(), 'HH:mm:ss')}</span>
                      <button className="flex items-center gap-2 text-[10px] font-black text-blue-600 uppercase tracking-widest hover:text-blue-700 transition-colors">
                        Download Report <ExternalLink className="w-3 h-3" />
                      </button>
                   </div>
                </div>
             </motion.div>
           </motion.div>
         )}
      </AnimatePresence>
    </div>
  );
};
