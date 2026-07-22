import React, { useState, useEffect } from 'react';
import { DEPTH_ZONES } from '../data/depthZones';
import { MARINE_SPECIES } from '../data/marineSpecies';
import { calculateNdlSummary } from '../utils/ndlCalculator';
import { soundEngine } from '../utils/soundEffects';
import { 
  Waves, 
  Thermometer, 
  Sun, 
  Gauge, 
  Clock, 
  AlertTriangle, 
  Info, 
  Sparkles,
  Compass,
  Fish
} from 'lucide-react';

interface DepthSimulatorProps {
  currentDepthMeters: number;
  setCurrentDepthMeters: (depth: number) => void;
}

export const DepthSimulator: React.FC<DepthSimulatorProps> = ({
  currentDepthMeters,
  setCurrentDepthMeters
}) => {
  const [selectedZone, setSelectedZone] = useState(DEPTH_ZONES[0]);

  // Update current zone based on depth
  useEffect(() => {
    const activeZone = DEPTH_ZONES.find(
      (z) => currentDepthMeters >= z.rangeMeters[0] && currentDepthMeters <= z.rangeMeters[1]
    ) || DEPTH_ZONES[DEPTH_ZONES.length - 1];

    setSelectedZone(activeZone);
    soundEngine.updateDepthTone(currentDepthMeters);
  }, [currentDepthMeters]);

  // NDL summary
  const ndlSummary = calculateNdlSummary(currentDepthMeters);

  // Marine species filtered by depth range
  const visibleSpecies = MARINE_SPECIES.filter(
    (sp) => currentDepthMeters >= sp.depthRangeMeters[0] && currentDepthMeters <= sp.depthRangeMeters[1]
  );

  // Dynamic temperature & light calculation
  const getTemperatureCelsius = (depth: number) => {
    if (depth <= 100) return 26 - (depth / 100) * 8; // 26°C -> 18°C
    if (depth <= 1000) return 18 - ((depth - 100) / 900) * 13; // 18°C -> 5°C
    if (depth <= 4000) return 5 - ((depth - 1000) / 3000) * 3; // 5°C -> 2°C
    return 1.5; // Abyssal constant ~1.5°C
  };

  const getLightPercentage = (depth: number) => {
    if (depth <= 5) return 100;
    if (depth <= 50) return Math.max(10, 100 - (depth / 50) * 80);
    if (depth <= 200) return Math.max(1, 20 - ((depth - 50) / 150) * 19);
    return 0;
  };

  const tempC = Math.round(getTemperatureCelsius(currentDepthMeters) * 10) / 10;
  const tempF = Math.round((tempC * 9 / 5 + 32) * 10) / 10;
  const lightPct = Math.round(getLightPercentage(currentDepthMeters));
  const pressureBar = Math.round((1 + currentDepthMeters / 10) * 10) / 10;

  // Preset depth shortcuts
  const presets = [
    { label: 'Surface', depth: 0 },
    { label: 'Open Water (18m)', depth: 18 },
    { label: 'Max Rec Limit (40m)', depth: 40 },
    { label: 'Twilight Zone (500m)', depth: 500 },
    { label: 'Titanic Wreck (3,800m)', depth: 3800 },
    { label: 'Challenger Deep (10,994m)', depth: 10994 }
  ];

  return (
    <div className="relative min-h-[calc(100vh-4rem)] text-slate-100 overflow-hidden pb-12">
      {/* Dynamic Water Gradient Overlay */}
      <div 
        className={`absolute inset-0 bg-gradient-to-b ${selectedZone.bgGradient} transition-colors duration-700 ease-in-out pointer-events-none opacity-90`}
      />

      {/* Underwater Particle Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(56,189,248,0.15),transparent_70%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* Header Title Banner */}
        <div className="bg-slate-950/80 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-6 shadow-2xl shadow-cyan-950/50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center space-x-2 text-cyan-400 font-mono text-xs tracking-wider uppercase mb-1">
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>Oceanic Depth Zone Simulator</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {selectedZone.name}
              </h1>
              <p className="text-cyan-200/80 text-sm mt-1 max-w-2xl font-light">
                {selectedZone.subName} • {selectedZone.description}
              </p>
            </div>

            {/* Quick Depth Presets */}
            <div className="flex flex-wrap gap-2">
              {presets.map((p) => (
                <button
                  key={p.label}
                  onClick={() => setCurrentDepthMeters(p.depth)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    currentDepthMeters === p.depth
                      ? 'bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/30'
                      : 'bg-slate-900/90 text-cyan-200 hover:bg-cyan-950 hover:border-cyan-500/50 border border-cyan-900/50'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Depth Control & Physics Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Vertical/Horizontal Depth Slider Control */}
          <div className="lg:col-span-5 bg-slate-950/80 backdrop-blur-xl border border-cyan-800/40 rounded-2xl p-6 shadow-xl space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-cyan-300 font-semibold text-sm">
                <Compass className="w-5 h-5 text-cyan-400" />
                <span>Depth Controller</span>
              </div>
              <span className="text-xs text-slate-400 font-mono">
                {currentDepthMeters.toLocaleString()} / 11,000 meters
              </span>
            </div>

            {/* Big Depth Display */}
            <div className="text-center py-4 bg-slate-900/80 rounded-xl border border-cyan-900/60 shadow-inner">
              <span className="text-5xl font-black font-mono tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-blue-400">
                {currentDepthMeters}
              </span>
              <span className="text-cyan-400 font-bold ml-2 text-xl">M</span>
              <div className="text-xs text-slate-400 font-mono mt-1">
                ≈ {Math.round(currentDepthMeters * 3.28084).toLocaleString()} feet below sea level
              </div>
            </div>

            {/* Range Slider */}
            <div className="space-y-3">
              <input
                type="range"
                min={0}
                max={11000}
                step={currentDepthMeters <= 100 ? 1 : currentDepthMeters <= 1000 ? 10 : 50}
                value={currentDepthMeters}
                onChange={(e) => setCurrentDepthMeters(Number(e.target.value))}
                className="w-full h-3 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400 focus:outline-none"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>0m (Surface)</span>
                <span>40m (Rec Max)</span>
                <span>1,000m (Midnight)</span>
                <span>11,000m (Mariana)</span>
              </div>
            </div>

            {/* Safety Limit Warning Badge */}
            {currentDepthMeters > 40 && (
              <div className="flex items-start space-x-3 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs">
                <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-amber-300">Technical Diving Depth Zone</span>
                  Depth exceeds 40m recreational limit! Requires Trimix, Hypoxic mixes, technical rebreathers, or specialized submersibles.
                </div>
              </div>
            )}

            {currentDepthMeters <= 40 && currentDepthMeters > 0 && (
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-200 text-xs flex items-center space-x-3">
                <Clock className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <div>
                  <span className="font-bold block text-emerald-300">Recreational Scuba Zone</span>
                  No-Decompression Limit (NDL): <strong className="text-emerald-100">{ndlSummary.airNdlMinutes} min</strong> on Air (21% O2).
                </div>
              </div>
            )}
          </div>

          {/* Physics Telemetry Gauges */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-2 gap-4">
            
            {/* Hydrostatic Pressure Gauge */}
            <div className="bg-slate-950/80 backdrop-blur-xl border border-cyan-800/40 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
              <div className="flex items-center justify-between text-cyan-300 text-xs font-semibold">
                <span>PRESSURE</span>
                <Gauge className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="my-3">
                <span className="text-3xl font-extrabold font-mono text-white">{pressureBar}</span>
                <span className="text-cyan-400 font-medium text-sm ml-1">BAR</span>
                <p className="text-[11px] text-slate-400 mt-1">
                  ({Math.round(pressureBar * 14.5038).toLocaleString()} PSI / {pressureBar} ATM)
                </p>
              </div>
              <p className="text-[11px] text-slate-400 font-light border-t border-slate-800/80 pt-2">
                Increases +1 Bar every 10 meters of saltwater depth.
              </p>
            </div>

            {/* Water Temperature Gauge */}
            <div className="bg-slate-950/80 backdrop-blur-xl border border-cyan-800/40 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
              <div className="flex items-center justify-between text-cyan-300 text-xs font-semibold">
                <span>WATER TEMP</span>
                <Thermometer className="w-4 h-4 text-sky-400" />
              </div>
              <div className="my-3">
                <span className="text-3xl font-extrabold font-mono text-white">{tempC}</span>
                <span className="text-sky-400 font-medium text-sm ml-1">°C</span>
                <p className="text-[11px] text-slate-400 mt-1">
                  ({tempF}° Fahrenheit)
                </p>
              </div>
              <p className="text-[11px] text-slate-400 font-light border-t border-slate-800/80 pt-2">
                Rapid thermocline drop occurs between 100m - 1,000m.
              </p>
            </div>

            {/* Sunlight Penetration Gauge */}
            <div className="bg-slate-950/80 backdrop-blur-xl border border-cyan-800/40 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
              <div className="flex items-center justify-between text-cyan-300 text-xs font-semibold">
                <span>SUNLIGHT</span>
                <Sun className="w-4 h-4 text-amber-400" />
              </div>
              <div className="my-3">
                <span className="text-3xl font-extrabold font-mono text-white">{lightPct}%</span>
                <p className="text-[11px] text-slate-400 mt-1">
                  {lightPct > 50 ? 'Bright Daylight' : lightPct > 0 ? 'Faint Twilight' : 'Absolute Darkness'}
                </p>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mt-1">
                <div 
                  className="bg-amber-400 h-full transition-all duration-300" 
                  style={{ width: `${lightPct}%` }}
                />
              </div>
            </div>

            {/* Air Density / SAC Ratio */}
            <div className="bg-slate-950/80 backdrop-blur-xl border border-cyan-800/40 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
              <div className="flex items-center justify-between text-cyan-300 text-xs font-semibold">
                <span>AIR DENSITY</span>
                <Waves className="w-4 h-4 text-teal-400" />
              </div>
              <div className="my-3">
                <span className="text-3xl font-extrabold font-mono text-white">{pressureBar}x</span>
                <p className="text-[11px] text-slate-400 mt-1">
                  Air density relative to surface
                </p>
              </div>
              <p className="text-[11px] text-slate-400 font-light border-t border-slate-800/80 pt-2">
                At {currentDepthMeters}m, you consume air {pressureBar} times faster than on land!
              </p>
            </div>

          </div>

        </div>

        {/* Marine Wildlife Encounter Radar */}
        <div className="bg-slate-950/80 backdrop-blur-xl border border-cyan-800/40 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-cyan-300 font-bold text-base">
              <Fish className="w-5 h-5 text-cyan-400" />
              <span>Marine Fauna Encounter Radar at {currentDepthMeters}m</span>
            </div>
            <span className="text-xs text-cyan-400 font-mono bg-cyan-950 px-2.5 py-1 rounded-full border border-cyan-800">
              {visibleSpecies.length} Species Active
            </span>
          </div>

          {visibleSpecies.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleSpecies.map((sp) => (
                <div 
                  key={sp.id}
                  className="bg-slate-900/90 border border-cyan-900/60 rounded-xl p-4 space-y-2 hover:border-cyan-500/50 transition-all duration-200"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">{sp.icon}</span>
                      <div>
                        <h4 className="font-bold text-white text-sm">{sp.commonName}</h4>
                        <p className="text-[11px] text-cyan-300/80 italic">{sp.scientificName}</p>
                      </div>
                    </div>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                      sp.dangerLevel === 'Harmless' 
                        ? 'bg-emerald-950 text-emerald-300 border-emerald-800' 
                        : 'bg-amber-950 text-amber-300 border-amber-800'
                    }`}>
                      {sp.dangerLevel}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-light">
                    {sp.description}
                  </p>

                  <div className="text-[11px] bg-slate-950/80 p-2.5 rounded-lg border border-slate-800 text-cyan-200/90 flex items-start space-x-1.5">
                    <Info className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span><strong>Fun Fact:</strong> {sp.funFact}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-slate-400 text-xs">
              Extreme abyssal depths! Only specialized extremophile microbes and benthic organisms reside at this depth.
            </div>
          )}
        </div>

        {/* Environmental Facts */}
        <div className="bg-slate-950/80 backdrop-blur-xl border border-cyan-800/40 rounded-2xl p-6 shadow-xl space-y-3">
          <h3 className="text-sm font-bold text-cyan-300 flex items-center space-x-2">
            <Info className="w-4 h-4 text-cyan-400" />
            <span>Key Environmental & Physics Characteristics ({selectedZone.name})</span>
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-300">
            {selectedZone.environmentalFacts.map((fact, idx) => (
              <li key={idx} className="bg-slate-900/60 p-3 rounded-xl border border-cyan-900/40 flex items-start space-x-2">
                <span className="text-cyan-400 font-bold">•</span>
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
};
