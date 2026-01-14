
import React from 'react';

interface WatchFrameProps {
  children: React.ReactNode;
  onDigitalCrownClick: () => void;
}

const WatchFrame: React.FC<WatchFrameProps> = ({ children, onDigitalCrownClick }) => {
  return (
    <div className="relative flex items-center justify-center min-h-screen p-4 bg-zinc-900">
      {/* Outer Case */}
      <div className="relative w-[340px] h-[400px] bg-zinc-800 rounded-[60px] shadow-2xl border-[8px] border-zinc-700 flex items-center justify-center">
        
        {/* Buttons */}
        <div className="absolute -right-3 top-24 flex flex-col gap-8">
            {/* Digital Crown */}
            <button 
                onClick={onDigitalCrownClick}
                className="w-4 h-16 bg-zinc-600 rounded-r-lg border-y border-r border-zinc-500 hover:bg-zinc-500 transition-colors active:scale-95 cursor-pointer"
                title="Home Button"
            />
            {/* Side Button */}
            <div className="w-2 h-20 bg-zinc-700 rounded-r-sm border-r border-zinc-600" />
        </div>

        {/* Screen */}
        <div className="w-[300px] h-[340px] bg-black rounded-[45px] overflow-hidden relative shadow-inner border border-zinc-900">
            {children}
        </div>
      </div>

      {/* Instructions */}
      <div className="absolute bottom-8 text-zinc-500 text-sm text-center max-w-md">
        <p className="mb-2"><i className="fas fa-mouse-pointer mr-2"></i> Click the Digital Crown to go Home</p>
        <p><i className="fas fa-hand-pointer mr-2"></i> Use the interface to trigger haptic feedback</p>
      </div>
    </div>
  );
};

export default WatchFrame;
