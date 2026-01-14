
import React from 'react';
import { WatchScreen } from '../../types';
import { useHaptics } from '../../hooks/useHaptics';

interface AppGridProps {
  onSelect: (screen: WatchScreen) => void;
}

const AppGrid: React.FC<AppGridProps> = ({ onSelect }) => {
  const { tap } = useHaptics();

  const apps = [
    { id: WatchScreen.HEALTH, icon: 'fa-heart-pulse', color: 'bg-red-500', name: 'Activity' },
    { id: WatchScreen.AI_ANALYZE, icon: 'fa-wand-magic-sparkles', color: 'bg-purple-600', name: 'AI Analyzer' },
    { id: WatchScreen.CLOCK, icon: 'fa-clock', color: 'bg-orange-500', name: 'Timer' },
    { id: WatchScreen.SETTINGS, icon: 'fa-cog', color: 'bg-zinc-600', name: 'Settings' },
    { id: WatchScreen.NOTIFICATIONS, icon: 'fa-bell', color: 'bg-blue-500', name: 'Mail' },
  ];

  const handleSelect = (id: WatchScreen) => {
    tap();
    onSelect(id);
  };

  return (
    <div className="h-full w-full bg-black p-4 flex flex-col items-center justify-center overflow-y-auto watch-scroll">
      <div className="grid grid-cols-2 gap-4">
        {apps.map((app) => (
          <button
            key={app.id}
            onClick={() => handleSelect(app.id)}
            className="flex flex-col items-center group active:scale-90 transition-transform"
          >
            <div className={`w-14 h-14 ${app.color} rounded-2xl flex items-center justify-center shadow-lg mb-1`}>
                <i className={`fas ${app.icon} text-white text-xl`}></i>
            </div>
            <span className="text-[10px] text-zinc-400 font-medium">{app.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default AppGrid;
