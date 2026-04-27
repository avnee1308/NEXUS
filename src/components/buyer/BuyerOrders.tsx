import React, { useState, useMemo, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { BuyerOrder, RouteOptimization } from '../../types';
import { generateRouteOptimization } from '../../lib/routeEngine';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Package, 
  Truck, 
  CheckCircle2, 
  MapPin, 
  Clock, 
  AlertTriangle, 
  Navigation,
  ChevronRight,
  Info,
  Calendar
} from 'lucide-react';
import { format } from 'date-fns';
import { DeliveryMap } from '../map/DeliveryMap';
import { RoutePanel } from '../tracking/RoutePanel';
import { Timeline } from '../tracking/Timeline';

export const BuyerOrders: React.FC = () => {
  const { buyerOrders } = useStore();
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [simulationProgress, setSimulationProgress] = useState(65);

  // Simulation logic for the map marker
  useEffect(() => {
    if (!selectedOrderId) return;
    const interval = setInterval(() => {
      setSimulationProgress(prev => (prev >= 100 ? 0 : prev + 0.1));
    }, 100);
    return () => clearInterval(interval);
  }, [selectedOrderId]);

  const selectedOrder = useMemo(() => 
    buyerOrders.find(o => o.id === selectedOrderId), 
    [buyerOrders, selectedOrderId]
  );

  const routeData = useMemo(() => 
    selectedOrderId ? generateRouteOptimization(selectedOrderId) : null,
    [selectedOrderId]
  );

  if (buyerOrders.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200 p-20 flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6">
          <Package className="w-8 h-8 text-slate-300" />
        </div>
        <h3 className="text-lg font-black text-slate-900 uppercase tracking-widest mb-2">No Orders Found</h3>
        <p className="text-sm text-slate-500 font-medium max-w-xs">You haven't placed any orders yet. Start shopping at the Market.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Orders List */}
      <div className={`${selectedOrderId ? 'lg:col-span-5' : 'lg:col-span-12'} space-y-4 transition-all duration-500`}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Your Orders</h2>
          <span className="bg-slate-100 text-slate-600 text-[10px] px-2 py-0.5 rounded font-black uppercase tracking-wider">
            {buyerOrders.length} Total
          </span>
        </div>

        {buyerOrders.map((order) => (
          <motion.div
            layout
            key={order.id}
            onClick={() => setSelectedOrderId(order.id)}
            className={`cursor-pointer p-5 rounded-2xl border transition-all ${
              selectedOrderId === order.id 
                ? 'bg-amber-50 border-amber-200 shadow-sm' 
                : 'bg-white border-slate-200 hover:border-amber-200 hover:shadow-md'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  order.status === 'delivered' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                }`}>
                  {order.status === 'delivered' ? <CheckCircle2 className="w-6 h-6" /> : <Package className="w-6 h-6" />}
                </div>
                <div>
                  <h4 className="font-black text-slate-900 text-sm">{order.id}</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">
                    {format(new Date(order.createdAt), 'MMM dd, yyyy • HH:mm')}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-black text-slate-900 text-sm">₹{order.totalAmount.toLocaleString()}</p>
                <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full mt-2 inline-block ${
                  order.status === 'delivered' ? 'bg-green-500 text-white' : 'bg-blue-500 text-white'
                }`}>
                  {order.status}
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex-shrink-0 w-8 h-8 rounded-lg bg-slate-100 p-1">
                  <img src={item.product.image} alt="" className="w-full h-full object-contain mix-blend-multiply" />
                </div>
              ))}
              {order.items.length > 5 && (
                <span className="text-[10px] font-bold text-slate-400">+{order.items.length - 5}</span>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Order Tracking & Route Details */}
      <AnimatePresence>
        {selectedOrderId && selectedOrder && routeData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="lg:col-span-12 space-y-8"
          >
            {/* Split Layout: Map & Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-10 gap-8 h-[600px]">
              {/* Map Container */}
              <div className="lg:col-span-7 h-full">
                <DeliveryMap 
                  progress={simulationProgress} 
                  bestRouteName={routeData.bestRoute.name} 
                />
              </div>

              {/* Intelligence Panel */}
              <div className="lg:col-span-3 h-full">
                <RoutePanel routeData={routeData} />
              </div>
            </div>

            {/* Full Width Timeline */}
            <Timeline currentStage={Math.floor(simulationProgress / 16.7)} />

            {/* Order Details Footer */}
            <div className="p-8 bg-white rounded-3xl border border-slate-200 grid grid-cols-1 md:grid-cols-4 gap-8">
               <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Navigation className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Vector</span>
                  </div>
                  <p className="text-sm font-black text-slate-900">{routeData.bestRoute.name}</p>
                  <p className="text-[10px] font-bold text-slate-500 mt-1 uppercase tracking-tight">Optimized by Nexus AI</p>
               </div>
               <div>
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Shipping To</span>
                  </div>
                  <p className="text-sm font-bold text-slate-800 leading-tight">
                    {selectedOrder.shippingAddress.address}, {selectedOrder.shippingAddress.city}
                  </p>
                  <p className="text-[10px] font-bold text-slate-500 mt-1 uppercase tracking-tight">Confirmed Location</p>
               </div>
               <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Expected Arrival</span>
                  </div>
                  <p className="text-sm font-black text-amber-500">{routeData.bestRoute.predictedTime} Mins</p>
                  <p className="text-[10px] font-bold text-slate-500 mt-1 uppercase tracking-tight">Dynamic Adjustment: +{routeData.estimatedDelayMinutes}m</p>
               </div>
               <div className="flex justify-end items-center">
                  <button 
                    onClick={() => setSelectedOrderId(null)}
                    className="px-6 py-3 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center gap-2 group"
                  >
                    Close Tracking
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};