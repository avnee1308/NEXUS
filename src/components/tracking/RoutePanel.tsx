import React from 'react';
import { RouteOptimization } from '../../types';
import { 
  Navigation, 
  AlertTriangle, 
  Info, 
  Zap, 
  ShieldCheck, 
  Wind, 
  Clock, 
  Map as MapIcon 
} from 'lucide-react';
import { motion } from 'motion/react';

interface RoutePanelProps {
  routeData: RouteOptimization;
}

export const RoutePanel: React.FC<RoutePanelProps> = ({ routeData }) => {
  const { bestRoute, alternatives, delayRisk, probabilityOfDelay, confidenceScore, bestRouteReasoning } = routeData;

  return (
    <div className="space-y-6 overflow-y-auto max-h-[calc(100vh-200px)] scrollbar-hide pr-2">
      {/* Primary Intelligence Card */}
      <div className="bg-slate-950 p-6 rounded-3xl text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Zap className="w-20 h-20 text-amber-500" />
        </div>
        
        <div className="flex items-center gap-2 mb-6 relative z-10">
           <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center">
             <Zap className="w-4 h-4 text-slate-950" />
           </div>
           <div>
             <h4 className="text-[10px] font-black text-amber-500 uppercase tracking-[0.2em] leading-none mb-1">Nexus Logic Engine</h4>
             <p className="text-[11px] font-bold text-slate-400">Route Reliability: <span className="text-white">{confidenceScore}%</span></p>
           </div>
        </div>

        <div className="space-y-4 mb-6 relative z-10">
          <p className="text-xs text-slate-300 font-medium leading-relaxed italic">
            "{bestRouteReasoning}"
          </p>
        </div>

        {/* Risk Indicators */}
        <div className="grid grid-cols-2 gap-3 relative z-10">
          <div className="bg-white/5 border border-white/10 p-3 rounded-2xl">
            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Delay Prob.</p>
            <p className={`text-lg font-black ${
              probabilityOfDelay < 30 ? 'text-green-400' : 
              probabilityOfDelay < 60 ? 'text-amber-400' : 'text-red-400'
            }`}>{probabilityOfDelay}%</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-3 rounded-2xl">
            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Threat Level</p>
            <p className={`text-lg font-black ${
              delayRisk === 'Low' ? 'text-green-400' : 
              delayRisk === 'Medium' ? 'text-amber-400' : 'text-red-400'
            }`}>{delayRisk}</p>
          </div>
        </div>
      </div>

      {/* Route Detail Breakdown */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200">
        <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5" /> Environmental Analysis
        </h5>
        
        <div className="space-y-3">
          {bestRoute.reasons.map((reason, idx) => (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              key={idx} 
              className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-100"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
              <p className="text-xs text-slate-700 font-bold leading-tight">{reason}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center">
              <Wind className="w-4 h-4 text-blue-500" />
            </div>
            <div>
              <p className="text-[9px] font-black text-slate-400 uppercase">Weather</p>
              <p className="text-[11px] font-black text-slate-900">{bestRoute.weather}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-purple-50 flex items-center justify-center">
              <Clock className="w-4 h-4 text-purple-500" />
            </div>
            <div>
              <p className="text-[9px] font-black text-slate-400 uppercase">Predictive</p>
              <p className="text-[11px] font-black text-slate-900">+{routeData.estimatedDelayMinutes}m delay</p>
            </div>
          </div>
        </div>
      </div>

      {/* Alternative Vectors */}
      <div>
        <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2 px-1">
          <MapIcon className="w-3.5 h-3.5" /> High-Cost Alternatives
        </h5>
        <div className="space-y-3">
          {alternatives.map((alt) => (
            <div key={alt.id} className="p-4 rounded-3xl border border-slate-200 bg-white hover:border-amber-200 transition-colors group cursor-help">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Navigation className="w-3 h-3 text-slate-400 group-hover:text-amber-500 transition-colors" />
                  <p className="text-[11px] font-black text-slate-900">{alt.name}</p>
                </div>
                <span className="text-[9px] font-black text-red-500 uppercase tracking-widest">Rejected</span>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-bold text-slate-400">{alt.distance} km • {alt.predictedTime} mins</p>
                <div className="flex items-center gap-1 text-[10px] font-bold text-slate-600">
                   <AlertTriangle className="w-3 h-3 text-amber-500" />
                   {alt.riskFactors[0] || 'Suboptimal Pattern'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
