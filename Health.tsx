
import React from 'react';
import { useHaptics } from '../../hooks/useHaptics';

const Health: React.FC = () => {
  const { heartbeat } = useHaptics();

  return (
    <div className="h-full w-full bg-black p-6 flex flex-col items-center overflow-y-auto watch-scroll">
      <h2 className="text-sm font-semibold mb-6 text-zinc-400">Activity</h2>
      
      {/* Activity Rings (Simulated) */}
      <div className="relative w-32 h-32 mb-6" onClick={heartbeat}>
        <svg className="w-full h-full -rotate-90">
          <circle cx="64" cy="64" r="54" fill="transparent" stroke="#1a0000" strokeWidth="12" />
          <circle cx="64" cy="64" r="54" fill="transparent" stroke="#ff0000" strokeWidth="12" strokeDasharray="339" strokeDashoffset="80" strokeLinecap="round" />
          
          <circle cx="64" cy="64" r="40" fill="transparent" stroke="#001a00" strokeWidth="12" />
          <circle cx="64" cy="64" r="40" fill="transparent" stroke="#00ff00" strokeWidth="12" strokeDasharray="251" strokeDashoffset="50" strokeLinecap="round" />
          
          <circle cx="64" cy="64" r="26" fill="transparent" stroke="#00001a" strokeWidth="12" />
          <circle cx="64" cy="64" r="26" fill="transparent" stroke="#00ffff" strokeWidth="12" strokeDasharray="163" strokeDashoffset="30" strokeLinecap="round" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
            <i className="fas fa-heart text-red-500 text-lg animate-pulse"></i>
        </div>
      </div>

      <div className="w-full space-y-3">
        <div className="bg-zinc-900 rounded-2xl p-3 flex justify-between items-center" onClick={heartbeat}>
            <div>
                <p className="text-[10px] text-zinc-500 uppercase">Heart Rate</p>
                <p className="text-xl font-bold">78 BPM</p>
            </div>
            <i className="fas fa-waveform-path text-red-500"></i>
        </div>
        
        <div className="bg-zinc-900 rounded-2xl p-3 flex justify-between items-center">
            <div>
                <p className="text-[10px] text-zinc-500 uppercase">Steps</p>
                <p className="text-xl font-bold">4,281</p>
            </div>
            <i className="fas fa-walking text-green-500"></i>
        </div>
      </div>
    </div>
  );
};

export default Health;
