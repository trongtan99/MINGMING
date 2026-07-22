import React, { useState } from 'react';
import { DiveTab } from '../types/dive';
import { soundEngine } from '../utils/soundEffects';
import { 
  Waves, 
  Compass, 
  BookOpen, 
  Calculator, 
  Bot, 
  ShieldCheck, 
  Volume2, 
  VolumeX, 
  Anchor
} from 'lucide-react';

interface NavbarProps {
  activeTab: DiveTab;
  setActiveTab: (tab: DiveTab) => void;
  currentDepthMeters: number;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, currentDepthMeters }) => {
  const [isAudioActive, setIsAudioActive] = useState(false);

  const toggleSound = () => {
    const newState = soundEngine.toggleAmbient();
    setIsAudioActive(newState);
  };

  const navItems: { id: DiveTab; label: string; icon: React.ReactNode }[] = [
    { id: 'simulator', label: 'Depth Simulator', icon: <Waves className="w-4 h-4" /> },
    { id: 'logbook', label: 'Dive Logbook', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'sites', label: 'Global Sites', icon: <Compass className="w-4 h-4" /> },
    { id: 'ndl-calculator', label: 'NDL & Physics', icon: <Calculator className="w-4 h-4" /> },
    { id: 'ai-divemaster', label: 'AI Divemaster', icon: <Bot className="w-4 h-4" /> },
    { id: 'gear', label: 'Certs & Gear', icon: <ShieldCheck className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-cyan-900/40 shadow-lg shadow-cyan-950/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Branding */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('simulator')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-900 flex items-center justify-center shadow-md shadow-cyan-500/20 border border-cyan-400/30">
              <Anchor className="w-5 h-5 text-cyan-100 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-200 to-blue-400">
                  DIVE
                </span>
                <span className="px-2 py-0.5 text-[10px] font-mono tracking-widest uppercase rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800/60">
                  v2.5 OCEAN
                </span>
              </div>
              <p className="text-[11px] text-cyan-300/70 font-medium hidden sm:block">
                Ocean Exploration & Scuba Intelligence
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/50 shadow-sm shadow-cyan-500/20'
                      : 'text-slate-300 hover:text-cyan-200 hover:bg-slate-900/80 border border-transparent'
                  }`}
                >
                  <span className={isActive ? 'text-cyan-400' : 'text-slate-400'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Depth Gauge & Ambient Sound Toggle */}
          <div className="flex items-center space-x-3">
            {/* Live Depth Indicator */}
            <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-cyan-800/50 font-mono text-xs shadow-inner">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
              <span className="text-slate-400">DEPTH:</span>
              <span className="text-cyan-300 font-bold text-sm">{currentDepthMeters}m</span>
              <span className="text-slate-500 text-[10px]">({Math.round(currentDepthMeters * 3.28084)}ft)</span>
            </div>

            {/* Audio Toggle */}
            <button
              onClick={toggleSound}
              title={isAudioActive ? 'Mute underwater sound' : 'Enable ambient ocean audio'}
              className={`p-2 rounded-lg border transition-all duration-200 ${
                isAudioActive
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 animate-pulse'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-cyan-300 hover:border-cyan-800'
              }`}
            >
              {isAudioActive ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>

        </div>

        {/* Mobile Submenu Navigation */}
        <div className="md:hidden flex items-center overflow-x-auto space-x-1 py-2 border-t border-slate-900 no-scrollbar">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-medium whitespace-nowrap ${
                  isActive
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                    : 'text-slate-400 hover:text-cyan-200'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

      </div>
    </header>
  );
};
