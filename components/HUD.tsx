import React from 'react';
import { StatKey } from '../types';

interface HUDProps {
  stats: Record<StatKey, number>;
  previewStats?: Record<StatKey, number> | null; // change values: +10, -5 etc.
}

const StatBox: React.FC<{ 
  icon: string; 
  value: number; 
  color: string; 
  preview?: number 
}> = ({ icon, value, color, preview }) => {
  const showDot = preview !== undefined && preview !== 0;
  
  return (
    <div className="relative flex flex-col items-center">
      <div className="w-full h-16 bg-black/40 rounded-lg relative overflow-hidden border border-white/10">
        <div 
          className="absolute bottom-0 w-full transition-all duration-500 ease-out"
          style={{ height: `${value}%`, backgroundColor: color }}
        />
        <div className="absolute inset-0 flex items-end justify-center pb-2 z-10 text-xl drop-shadow-md">
          {icon}
        </div>
      </div>
      <div className="mt-1 text-[10px] font-bold text-slate-300">{Math.floor(value)}</div>
      
      {/* Prediction Dot */}
      <div 
        className={`absolute -bottom-1 w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white] transition-all duration-300 ${showDot ? 'opacity-100 scale-125' : 'opacity-0 scale-0'}`} 
      />
    </div>
  );
};

const HUD: React.FC<HUDProps> = ({ stats, previewStats }) => {
  return (
    <div className="grid grid-cols-4 gap-2 w-full px-4 mb-4">
      <StatBox icon="🔥" value={stats.spirit} color="#60a5fa" preview={previewStats?.spirit} />
      <StatBox icon="🛡️" value={stats.testimony} color="#a78bfa" preview={previewStats?.testimony} />
      <StatBox icon="💰" value={stats.finances} color="#4ade80" preview={previewStats?.finances} />
      <StatBox icon="⚡" value={stats.energy} color="#fbbf24" preview={previewStats?.energy} />
    </div>
  );
};

export default HUD;
