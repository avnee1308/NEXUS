import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Package, ArrowRight, Home } from 'lucide-react';

interface Props {
  orderId: string;
  onReturn: () => void;
}

export const OrderSuccess: React.FC<Props> = ({ orderId, onReturn }) => {
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 4);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full bg-white rounded-[50px] p-12 md:p-20 shadow-2xl text-center border border-slate-100"
      >
        <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-10 shadow-lg shadow-green-200">
          <CheckCircle2 className="w-12 h-12 text-green-600" />
        </div>

        <h1 className="text-4xl font-black text-slate-900 mb-4 italic tracking-tight">Order Confirmed!</h1>
        <p className="text-slate-500 font-medium text-lg leading-relaxed mb-10">
          Your purchase has been recorded successfully. Our global fulfillment center is already prepping your package.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 text-left">
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Order Tracking ID</span>
             <span className="text-sm font-black text-slate-900 font-mono tracking-tighter">{orderId}</span>
          </div>
          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 text-left">
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Estimated Arrival</span>
             <span className="text-sm font-black text-blue-600">{deliveryDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
           <button 
            onClick={onReturn}
            className="w-full md:w-auto px-10 py-5 bg-slate-950 text-white rounded-[30px] font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-slate-950/20"
           >
              Continue Shopping <ArrowRight className="w-4 h-4" />
           </button>
           <button 
             className="w-full md:w-auto px-10 py-5 bg-white border-2 border-slate-100 text-slate-950 rounded-[30px] font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all hover:border-slate-200"
           >
              Track Shipment <Package className="w-4 h-4" />
           </button>
        </div>
      </motion.div>
    </div>
  );
};
