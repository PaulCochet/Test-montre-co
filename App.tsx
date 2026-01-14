
import React, { useState, useCallback } from 'react';
import WatchFrame from './components/WatchFrame';
import Clock from './components/screens/Clock';
import AppGrid from './components/screens/AppGrid';
import Health from './components/screens/Health';
import Analyze from './components/screens/Analyze';
import { WatchScreen } from './types';
import { useHaptics } from './hooks/useHaptics';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<WatchScreen>(WatchScreen.CLOCK);
  const { tap } = useHaptics();

  const handleCrownClick = useCallback(() => {
    tap();
    if (currentScreen === WatchScreen.CLOCK) {
        setCurrentScreen(WatchScreen.APPS);
    } else {
        setCurrentScreen(WatchScreen.CLOCK);
    }
  }, [currentScreen, tap]);

  const renderScreen = () => {
    switch (currentScreen) {
      case WatchScreen.CLOCK:
        return <Clock />;
      case WatchScreen.APPS:
        return <AppGrid onSelect={setCurrentScreen} />;
      case WatchScreen.HEALTH:
        return <Health />;
      case WatchScreen.AI_ANALYZE:
        return <Analyze />;
      default:
        return (
            <div className="h-full w-full flex items-center justify-center bg-black p-4 text-center">
                <p className="text-zinc-500 text-xs italic">Screen under construction...</p>
            </div>
        );
    }
  };

  return (
    <div className="min-h-screen">
      <WatchFrame onDigitalCrownClick={handleCrownClick}>
        <div className="h-full w-full">
            {renderScreen()}
        </div>

        {/* Status Bar */}
        <div className="absolute top-2 left-0 right-0 px-4 flex justify-between items-center pointer-events-none">
            <span className="text-[10px] text-white font-medium">9:41</span>
            <div className="flex gap-1">
                <i className="fas fa-wifi text-[8px] text-zinc-400"></i>
                <i className="fas fa-battery-three-quarters text-[8px] text-green-500"></i>
            </div>
        </div>
      </WatchFrame>
    </div>
  );
};

export default App;
