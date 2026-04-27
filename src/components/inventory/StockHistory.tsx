import React from 'react';
import { StockLog } from '../../types';
import { History, ArrowUpRight, ArrowDownRight, ShoppingCart, Settings } from 'lucide-react';

interface Props {
  logs: StockLog[];
}

export const StockHistory: React.FC<Props> = ({ logs }) => {
  if (logs.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-3xl p-20 text-center">
        <History className="w-12 h-12 text-slate-200 mx-auto mb-4" />
        <h3 className="text-xl font-black text-slate-900 mb-1">Audit log is empty</h3>
        <p className="text-slate-500 text-sm font-medium italic">All stock changes will appear here for transparency.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {logs.map((log) => {
        const isPositive = log.change > 0;
        
        return (
          <div key={log.id} className="bg-white p-5 rounded-2xl border border-slate-200 flex items-center justify-between group hover:border-slate-900/10 transition-colors">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                log.type === 'order' ? 'bg-blue-50 text-blue-600' : 
                log.type === 'restock' ? 'bg-green-50 text-green-600' : 
                'bg-slate-50 text-slate-400'
              }`}>
                {log.type === 'order' ? <ShoppingCart className="w-5 h-5" /> : 
                 log.type === 'restock' ? <ArrowUpRight className="w-5 h-5" /> : 
                 <Settings className="w-5 h-5" />}
              </div>
              <div>
                <h4 className="text-sm font-black text-slate-900">{log.productName}</h4>
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                  <span>{log.type === 'order' ? 'Direct Sale' : log.type === 'restock' ? 'Bulk Restock' : 'Manual Adjustment'}</span>
                  <span>•</span>
                  <span>{new Date(log.createdAt).toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className={`text-right ${isPositive ? 'text-green-600' : 'text-red-500'}`}>
               <div className="text-lg font-black italic tracking-tighter">
                 {isPositive ? '+' : ''}{log.change} Units
               </div>
               <div className="text-[10px] font-bold uppercase opacity-50">Stock Balance</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
