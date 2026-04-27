import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';
import { MapPin, Truck, Navigation } from 'lucide-react';

interface DeliveryMapProps {
  progress: number; // 0 to 100
  bestRouteName: string;
}

export const DeliveryMap: React.FC<DeliveryMapProps> = ({ progress, bestRouteName }) => {
  const [points, setPoints] = useState<{ x: number; y: number }[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Generate a fixed zigzag path for the "map"
    const pathPoints = [
      { x: 10, y: 80 },
      { x: 30, y: 70 },
      { x: 40, y: 40 },
      { x: 60, y: 50 },
      { x: 70, y: 20 },
      { x: 90, y: 15 },
    ];
    setPoints(pathPoints);
  }, []);

  const getPosOnPath = (p: number) => {
    if (points.length < 2) return { x: 0, y: 0 };
    const segments = points.length - 1;
    const step = 100 / segments;
    const segmentIndex = Math.min(Math.floor(p / step), segments - 1);
    const localP = (p % step) / step;

    const start = points[segmentIndex];
    const end = points[segmentIndex + 1];

    return {
      x: start.x + (end.x - start.x) * localP,
      y: start.y + (end.y - start.y) * localP,
    };
  };

  const currentPos = getPosOnPath(progress);

  return (
    <div ref={containerRef} className="relative w-full h-full bg-slate-100 rounded-3xl overflow-hidden border border-slate-200">
      {/* City Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ 
        backgroundImage: 'radial-gradient(#000 1px, transparent 0)',
        backgroundSize: '30px 30px'
      }} />

      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Background Road Networks */}
        <path d="M0,50 L100,50 M50,0 L50,100 M20,0 L20,100 M80,0 L80,100 M0,20 L100,20 M0,80 L100,80" 
          stroke="#cbd5e1" strokeWidth="0.2" fill="none" />
        
        {/* The Active Route Path */}
        {points.length > 1 && (
          <path
            d={`M ${points.map(p => `${p.x},${p.y}`).join(' L ')}`}
            fill="none"
            stroke="#94a3b8"
            strokeWidth="0.8"
            strokeDasharray="2,2"
            className="opacity-50"
          />
        )}

        {/* The Completed Path */}
        {points.length > 1 && (
          <path
            d={`M ${points.map(p => `${p.x},${p.y}`).join(' L ')}`}
            fill="none"
            stroke="#f59e0b"
            strokeWidth="1.2"
            strokeDasharray="200"
            strokeDashoffset={200 - (200 * progress / 100)}
            className="transition-all duration-1000 ease-linear"
          />
        )}
      </svg>

      {/* Markers */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Pickup */}
        <div className="absolute" style={{ left: '10%', top: '80%', transform: 'translate(-50%, -100%)' }}>
          <div className="flex flex-col items-center">
            <div className="bg-slate-900 text-white text-[8px] font-black px-1.5 py-0.5 rounded mb-1 uppercase tracking-tighter">Hub</div>
            <MapPin className="w-5 h-5 text-slate-900 fill-slate-900" />
          </div>
        </div>

        {/* Destination */}
        <div className="absolute" style={{ left: '90%', top: '15%', transform: 'translate(-50%, -100%)' }}>
          <div className="flex flex-col items-center">
            <div className="bg-amber-500 text-white text-[8px] font-black px-1.5 py-0.5 rounded mb-1 uppercase tracking-tighter">Home</div>
            <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center animate-ping absolute -top-1" />
            <MapPin className="w-6 h-6 text-amber-500 fill-amber-500 relative" />
          </div>
        </div>

        {/* Moving Truck */}
        <motion.div 
          className="absolute z-10"
          animate={{ left: `${currentPos.x}%`, top: `${currentPos.y}%` }}
          transition={{ duration: 1, ease: "linear" }}
          style={{ transform: 'translate(-50%, -50%)' }}
        >
          <div className="relative group">
            <div className="absolute -inset-4 bg-amber-500/20 rounded-full animate-pulse group-hover:bg-amber-500/30 transition-all" />
            <div className="bg-white p-2 rounded-xl shadow-xl border border-amber-200 relative flex items-center justify-center">
              <Truck className="w-5 h-5 text-amber-600" />
            </div>
            <div className="absolute top-10 left-1/2 -translate-x-1/2 whitespace-nowrap">
              <div className="bg-slate-900 text-white text-[9px] font-black px-2 py-1 rounded shadow-lg flex items-center gap-2">
                <Navigation className="w-3 h-3 text-amber-500 fill-amber-500 animate-pulse" />
                <span>{bestRouteName}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Map Controls Helper */}
      <div className="absolute bottom-6 left-6 space-y-2">
        <div className="bg-white/90 backdrop-blur p-2 rounded-lg shadow-sm border border-slate-200 flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Live Tracking Satellite</span>
        </div>
      </div>
    </div>
  );
};
