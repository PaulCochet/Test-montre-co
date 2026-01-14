
import React, { useState, useEffect } from 'react';

const Clock: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = time.getHours().toString().padStart(2, '0');
  const minutes = time.getMinutes().toString().padStart(2, '0');
  const seconds = time.getSeconds().toString().padStart(2, '0');

  return (
    <div className="h-full w-full flex flex-col items-center justify-center bg-gradient-to-br from-black via-zinc-900 to-black p-4">
      <div className="text-6xl font-thin tracking-tighter text-white mb-2">
        {hours}:{minutes}
      </div>
      <div className="text-orange-500 font-medium text-xs tracking-widest uppercase">
        {time.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'short' })}
      </div>
      
      {/* Complications */}
      <div className="absolute bottom-10 flex gap-6">
        <div className="flex flex-col items-center">
            <i className="fas fa-heart text-red-500 text-xs mb-1"></i>
            <span className="text-[10px] text-zinc-400">72</span>
        </div>
        <div className="flex flex-col items-center">
            <i className="fas fa-bolt text-yellow-500 text-xs mb-1"></i>
            <span className="text-[10px] text-zinc-400">85%</span>
        </div>
        <div className="flex flex-col items-center">
            <i className="fas fa-cloud text-blue-400 text-xs mb-1"></i>
            <span className="text-[10px] text-zinc-400">22°</span>
        </div>
      </div>
    </div>
  );
};

export default Clock;
