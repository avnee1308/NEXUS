import React from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  ShoppingCart, User as UserIcon, Calendar, CheckCircle, Clock, Truck, MapPin, 
  AlertTriangle, Navigation, Info, ChevronRight, X 
} from 'lucide-react';
import { generateRouteOptimization } from '../../lib/routeEngine';
import { motion, AnimatePresence } from 'motion/react';

interface SellerOrdersProps {
  title?: string;
  isSynced?: boolean;
}

export const SellerOrders: React.FC<SellerOrdersProps> = ({ title = "Sales Orders", isSynced = false }) => {
  const { sellerOrders: orders } = useStore();
  const [selectedOrderId, setSelectedOrderId] = React.useState<string | null>(null);

  // Filter orders based on sync status
  const displayOrders = isSynced 
    ? orders.filter(o => o.isSynced)
    : orders.filter(o => !o.isSynced);

  const totalRevenue = displayOrders.reduce((acc, curr) => acc + curr.finalPrice, 0);
  const totalProfit = displayOrders.reduce((acc, curr) => acc + curr.margin, 0);

  if (displayOrders.length === 0) {
    return (
      <div className="p-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-20 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6">
            <ShoppingCart className="w-8 h-8 text-slate-300" />
          </div>
          <h3 className="text-lg font-black text-slate-900 uppercase tracking-widest mb-2">No Orders Found</h3>
          <p className="text-sm text-slate-500 font-medium max-w-xs">Start listing products and generating sales to see your order history here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">{title}</h1>
          <p className="text-sm text-slate-500 font-medium">
            {isSynced 
              ? "Orders automatically pulled from your connected storefronts." 
              : "Direct sales and manual fulfillment requests."}
          </p>
        </div>
        
        <div className="flex gap-4">
          <div className="px-6 py-4 bg-white rounded-2xl border border-slate-200 shadow-sm min-w-[160px]">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Total Sales</span>
            <span className="text-xl font-black text-slate-900">₹{totalRevenue.toLocaleString()}</span>
          </div>
          <div className="px-6 py-4 bg-green-900 text-white rounded-2xl shadow-lg shadow-green-900/20 min-w-[160px]">
            <span className="text-[10px] font-black text-white/50 uppercase tracking-widest block mb-1 text-green-200">Net Profit</span>
            <span className="text-xl font-black text-white">₹{totalProfit.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {displayOrders.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-20 text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-8 h-8 text-slate-300" />
          </div>
          <h3 className="text-xl font-black text-slate-900 mb-2">No orders placed yet</h3>
          <p className="text-slate-500 text-sm max-w-xs mx-auto font-medium">
             Share your storefront on social media to start receiving orders.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {displayOrders.map((order) => {
            const route = generateRouteOptimization(order.id);
            return (
              <div key={order.id} className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-col md:flex-row items-center gap-6 group hover:border-amber-200 transition-colors">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center">
                    <UserIcon className="w-6 h-6 text-slate-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-slate-900 leading-tight mb-1">{order.customerName}</h4>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{order.id}</span>
                      <span className="w-1 h-1 bg-slate-300 rounded-full" />
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{order.customerEmail}</span>
                    </div>
                  </div>
                </div>

                {/* Logistics Status Mini-Panel */}
                <div className="hidden lg:flex flex-col gap-1 min-w-[150px] px-6 border-l border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <Truck className={`w-3 h-3 ${
                        route.delayRisk === 'Low' ? 'text-green-500' : 
                        route.delayRisk === 'Medium' ? 'text-amber-500' : 'text-red-500'
                      }`} />
                      <span className={`text-[10px] font-black uppercase tracking-widest ${
                        route.delayRisk === 'Low' ? 'text-green-600' : 
                        route.delayRisk === 'Medium' ? 'text-amber-600' : 'text-red-600'
                      }`}>
                        {route.delayRisk} Risk
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-bold">
                       <MapPin className="w-3 h-3" /> ETA: {route.bestRoute.predictedTime}m
                    </div>
                </div>

                <div className="flex items-center gap-8 px-8 border-l border-r border-slate-100">
                  <div className="text-right">
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Amount</span>
                     <span className="text-sm font-black text-slate-900">₹{order.finalPrice.toLocaleString()}</span>
                  </div>
                  <div className="text-right">
                     <span className="text-[10px] font-black text-green-600/60 uppercase tracking-widest block mb-0.5">Your Profit</span>
                     <span className="text-sm font-black text-green-600">+₹{order.margin.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex items-center gap-6 min-w-[240px] justify-end">
                   <div className="flex flex-col items-end">
                      <div className="flex items-center gap-1.5 text-amber-500 text-[10px] font-black uppercase tracking-widest mb-1">
                         <Clock className="w-3 h-3" /> Awaiting Fulfillment
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-bold">
                         <Calendar className="w-3 h-3" /> {new Date(order.createdAt).toLocaleDateString()}
                      </div>
                   </div>
                   <div className="flex gap-2">
                     <button 
                        onClick={() => setSelectedOrderId(order.id)}
                        className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all flex items-center gap-2"
                     >
                        <Truck className="w-3 h-3" /> Track
                     </button>
                     <button className="px-4 py-2 bg-slate-900 text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all">
                        Fulfill
                     </button>
                   </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Order Detail Side Overlay */}
      <AnimatePresence>
        {selectedOrderId && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrderId(null)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-[70] overflow-y-auto"
            >
              {(() => {
                const order = orders.find(o => o.id === selectedOrderId);
                if (!order) return null;
                const route = generateRouteOptimization(order.id);
                
                return (
                  <div className="p-8 space-y-8">
                    <div className="flex items-center justify-between">
                       <h2 className="text-xl font-black text-slate-900 uppercase tracking-tighter">Order Logistics</h2>
                       <button onClick={() => setSelectedOrderId(null)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                          <X className="w-5 h-5" />
                       </button>
                    </div>

                    <div className="bg-slate-950 p-6 rounded-3xl text-white relative overflow-hidden">
                       <div className="flex items-center gap-2 mb-4">
                          <Truck className="w-4 h-4 text-amber-500" />
                          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Shipment Status</span>
                       </div>
                       <h3 className="text-2xl font-black mb-1">In Transit</h3>
                       <p className="text-slate-400 text-xs font-medium">Currently on <span className="text-white">{route.bestRoute.name}</span></p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                       <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1 text-center">Estimated ETA</span>
                          <p className="text-xl font-black text-slate-900 text-center">{route.bestRoute.predictedTime} mins</p>
                       </div>
                       <div className={`p-4 border rounded-2xl ${
                          route.delayRisk === 'Low' ? 'bg-green-50 border-green-100' : 
                          route.delayRisk === 'Medium' ? 'bg-amber-50 border-amber-100' : 'bg-red-50 border-red-100'
                       }`}>
                          <span className={`text-[10px] font-black uppercase tracking-widest block mb-1 text-center ${
                             route.delayRisk === 'Low' ? 'text-green-600' : 
                             route.delayRisk === 'Medium' ? 'text-amber-600' : 'text-red-600'
                          }`}>Risk Profile</span>
                          <p className={`text-xl font-black text-center ${
                             route.delayRisk === 'Low' ? 'text-green-600' : 
                             route.delayRisk === 'Medium' ? 'text-amber-600' : 'text-red-600'
                          }`}>{route.delayRisk}</p>
                       </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <Info className="w-3.5 h-3.5" /> Predictive Reasoning
                      </h4>
                      <p className="text-xs text-slate-600 font-medium italic leading-relaxed">
                        "{route.bestRouteReasoning}"
                      </p>
                      <div className="space-y-2">
                         {route.bestRoute.reasons.map((r, i) => (
                           <div key={i} className="flex gap-2 items-start p-3 bg-slate-50 border border-slate-100 rounded-xl">
                              <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                              <p className="text-[11px] font-bold text-slate-700">{r}</p>
                           </div>
                         ))}
                      </div>
                    </div>

                    <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100">
                       <div className="flex items-center gap-2 mb-3 text-amber-600">
                          <AlertTriangle className="w-4 h-4" />
                          <h4 className="text-[10px] font-black uppercase tracking-widest">Suggested Action</h4>
                       </div>
                       <p className="text-xs font-bold text-slate-700 leading-relaxed mb-4">
                          {route.delayRisk === 'High' 
                             ? "Delay exceeds operational thresholds. Client notification advised." 
                             : "No immediate intervention required by merchant."}
                       </p>
                       <button className="w-full py-3 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-slate-900/20">
                          Send Status Update
                       </button>
                    </div>

                    <div className="pt-8 border-t border-slate-100">
                       <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Customer Details</h4>
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center font-black text-slate-400">
                             {order.customerName[0]}
                          </div>
                          <div>
                             <p className="text-sm font-black text-slate-900">{order.customerName}</p>
                             <p className="text-[10px] font-bold text-slate-400">{order.customerEmail}</p>
                          </div>
                          <button className="ml-auto w-8 h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-all">
                             <ChevronRight className="w-4 h-4" />
                          </button>
                       </div>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
