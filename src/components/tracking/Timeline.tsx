import React from 'react';
import { motion } from 'motion/react';
import { 
  Package, 
  MapPin, 
  CheckCircle2, 
  Truck, 
  Warehouse,
  ChevronRight
} from 'lucide-react';

interface TimelineProps {
  currentStage: number; // 0: Hub, 1: Departed, 2: Transit, 3: Delivery Center, 4: Out for Delivery, 5: Delivered
}

const STAGES = [
  { id: 0, label: 'At Nexus Hub', icon: Warehouse, time: '02:30 AM' },
  { id: 1, label: 'Departed Facility', icon: Package, time: '04:15 AM' },
  { id: 2, label: 'In Transit', icon: Truck, time: '06:45 AM' },
  { id: 3, label: 'Nearby Logistics Center', icon: MapPin, time: '08:30 AM' },
  { id: 4, label: 'Out for Delivery', icon: Truck, time: '09:15 AM' },
  { id: 5, label: 'Delivered', icon: CheckCircle2, time: 'Estimated' },
];

export const Timeline: React.FC<TimelineProps> = ({ currentStage }) => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">Delivery Lifecycle</h4>
          <p className="text-slate-500 text-[11px] font-medium mt-0.5">Automated milstone logging by Nexus Logistics</p>
        </div>
        <div className="flex items-center gap-2">
           <span className="text-[10px] font-black text-green-600 uppercase tracking-widest bg-green-50 px-3 py-1 rounded-full">Active</span>
        </div>
      </div>

      <div className="relative flex items-center justify-between">
        {/* Progress Line */}
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2" />
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${(currentStage / (STAGES.length - 1)) * 100}%` }}
          className="absolute top-1/2 left-0 h-0.5 bg-amber-500 -translate-y-1/2 shadow-[0_0_10px_rgba(245,158,11,0.5)]"
        />

        {STAGES.map((stage, idx) => {
          const Icon = stage.icon;
          const isCompleted = idx < currentStage;
          const isActive = idx === currentStage;
          const isFuture = idx > currentStage;

          return (
            <div key={stage.id} className="relative flex flex-col items-center">
              {/* Icon Container */}
              <motion.div 
                whileHover={{ scale: 1.1 }}
                className={`w-12 h-12 rounded-2xl flex items-center justify-center relative z-10 transition-all shadow-sm ${
                  isCompleted ? 'bg-amber-500 text-white' : 
                  isActive ? 'bg-slate-900 text-white ring-4 ring-amber-500/20' : 
                  'bg-white border border-slate-200 text-slate-300'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'animate-pulse' : ''}`} />
              </motion.div>

              {/* Label */}
              <div className="absolute top-16 whitespace-nowrap text-center">
                <p className={`text-[10px] font-black uppercase tracking-tighter mb-0.5 ${
                  isActive ? 'text-slate-900' : isCompleted ? 'text-slate-600' : 'text-slate-400'
                }`}>
                  {stage.label}
                </p>
                <p className="text-[9px] font-bold text-slate-400 tracking-wider">
                  {stage.time}
                </p>
              </div>

              {/* Connector dots if active */}
              {isActive && (
                <div className="absolute -top-1 right-0">
                  <div className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
