import React, { useState } from 'react';
import { 
  calculateNdlSummary, 
  calculateMOD, 
  calculateEAD, 
  calculateSAC 
} from '../utils/ndlCalculator';
import { 
  Calculator, 
  Gauge, 
  Clock, 
  AlertTriangle, 
  Info, 
  Flame, 
  Plane, 
  TrendingUp,
  CheckCircle2
} from 'lucide-react';

export const NdlCalculatorTool: React.FC = () => {
  const [depthMeters, setDepthMeters] = useState<number>(22);
  const [o2Percent, setO2Percent] = useState<number>(21); // Air = 21%
  const [maxPpO2, setMaxPpO2] = useState<number>(1.4); // Standard recreational PpO2 limit = 1.4 bar

  // SAC Rate Calculator State
  const [startBar, setStartBar] = useState<number>(200);
  const [endBar, setEndBar] = useState<number>(50);
  const [bottomTime, setBottomTime] = useState<number>(45);
  const [tankSize, setTankSize] = useState<number>(12);

  const o2Fraction = o2Percent / 100;
  const ndlSummary = calculateNdlSummary(depthMeters, o2Fraction);
  const mod = calculateMOD(o2Fraction, maxPpO2);
  const ead = calculateEAD(depthMeters, o2Fraction);
  const sac = calculateSAC(startBar, endBar, bottomTime, depthMeters / 2, tankSize);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-slate-100">
      
      {/* Header Banner */}
      <div className="bg-slate-950/80 backdrop-blur-xl border border-cyan-800/40 rounded-2xl p-6 shadow-xl space-y-2">
        <h2 className="text-2xl font-extrabold text-white flex items-center space-x-2">
          <Calculator className="w-6 h-6 text-cyan-400" />
          <span>NDL, Nitrox MOD & Scuba Physics Calculator</span>
        </h2>
        <p className="text-slate-400 text-xs font-light">
          Bühlmann / PADI decompression math, Enriched Air Nitrox Equivalent Air Depth (EAD), MOD limits, and SAC rate estimator.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Interactive Gas & Depth Inputs */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Depth & Gas Mix Panel */}
          <div className="bg-slate-950/80 backdrop-blur-xl border border-cyan-800/40 rounded-2xl p-6 shadow-xl space-y-6">
            <h3 className="font-bold text-white text-base flex items-center space-x-2">
              <Gauge className="w-5 h-5 text-cyan-400" />
              <span>Target Dive Depth & Gas Blend</span>
            </h3>

            {/* Depth Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-400">Target Depth:</span>
                <span className="text-cyan-300 font-bold">{depthMeters} meters ({Math.round(depthMeters * 3.28084)} ft)</span>
              </div>
              <input
                type="range"
                min={0}
                max={50}
                step={1}
                value={depthMeters}
                onChange={(e) => setDepthMeters(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>0m</span>
                <span>18m (OW)</span>
                <span>30m (AOW)</span>
                <span>40m (Rec Max)</span>
                <span>50m</span>
              </div>
            </div>

            {/* Gas Mix Selector */}
            <div className="space-y-3 pt-2">
              <label className="block text-xs font-mono text-slate-300">Gas Blend Options:</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setO2Percent(21)}
                  className={`py-2 rounded-xl text-xs font-bold font-mono transition-all border ${
                    o2Percent === 21
                      ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-md shadow-cyan-500/30'
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-cyan-800'
                  }`}
                >
                  Air (21% O2)
                </button>
                <button
                  onClick={() => setO2Percent(32)}
                  className={`py-2 rounded-xl text-xs font-bold font-mono transition-all border ${
                    o2Percent === 32
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md shadow-emerald-500/30'
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-emerald-800'
                  }`}
                >
                  EAN32 (32%)
                </button>
                <button
                  onClick={() => setO2Percent(36)}
                  className={`py-2 rounded-xl text-xs font-bold font-mono transition-all border ${
                    o2Percent === 36
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md shadow-emerald-500/30'
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-emerald-800'
                  }`}
                >
                  EAN36 (36%)
                </button>
              </div>

              {/* Custom O2 Slider */}
              <div className="pt-2 space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-400">Custom O2 Percentage:</span>
                  <span className="text-emerald-400 font-bold">{o2Percent}% O2</span>
                </div>
                <input
                  type="range"
                  min={21}
                  max={40}
                  step={1}
                  value={o2Percent}
                  onChange={(e) => setO2Percent(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                />
              </div>
            </div>

            {/* Max PpO2 Limit Selector */}
            <div className="space-y-2 pt-2">
              <label className="block text-xs font-mono text-slate-300">Max Oxygen Partial Pressure Limit (PpO2):</label>
              <div className="flex space-x-3 text-xs font-mono">
                <label className="flex items-center space-x-2 cursor-pointer bg-slate-900 p-2 rounded-lg border border-slate-800">
                  <input
                    type="radio"
                    name="ppo2"
                    checked={maxPpO2 === 1.4}
                    onChange={() => setMaxPpO2(1.4)}
                    className="accent-cyan-400"
                  />
                  <span>1.4 Bar (Standard Rec Limit)</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer bg-slate-900 p-2 rounded-lg border border-slate-800">
                  <input
                    type="radio"
                    name="ppo2"
                    checked={maxPpO2 === 1.6}
                    onChange={() => setMaxPpO2(1.6)}
                    className="accent-cyan-400"
                  />
                  <span>1.6 Bar (Contingency Limit)</span>
                </label>
              </div>
            </div>

          </div>

          {/* SAC Rate Calculator */}
          <div className="bg-slate-950/80 backdrop-blur-xl border border-cyan-800/40 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="font-bold text-white text-base flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-cyan-400" />
              <span>SAC Rate (Surface Air Consumption) Estimator</span>
            </h3>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Start Tank Bar</label>
                <input
                  type="number"
                  value={startBar}
                  onChange={(e) => setStartBar(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white font-mono"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">End Tank Bar</label>
                <input
                  type="number"
                  value={endBar}
                  onChange={(e) => setEndBar(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white font-mono"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Bottom Time (min)</label>
                <input
                  type="number"
                  value={bottomTime}
                  onChange={(e) => setBottomTime(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white font-mono"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Tank Volume (Liters)</label>
                <input
                  type="number"
                  value={tankSize}
                  onChange={(e) => setTankSize(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white font-mono"
                />
              </div>
            </div>

            <div className="bg-slate-900 p-4 rounded-xl border border-cyan-900/60 flex items-center justify-between font-mono">
              <div>
                <span className="text-[10px] text-slate-400 block">YOUR SAC RATE</span>
                <span className="text-2xl font-black text-cyan-300">{sac.sacLitersPerMin} L/min</span>
                <span className="text-[10px] text-slate-400 block">({sac.sacBarPerMin} Bar/min)</span>
              </div>
              <div className="text-right text-[10px] text-slate-400">
                <span>Avg SAC Range:</span>
                <span className="block text-cyan-200 font-bold">12 - 20 L/min</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Calculations Output & Safety Gauges */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Main NDL & Safety Summary Card */}
          <div className="bg-slate-950/80 backdrop-blur-xl border border-cyan-800/40 rounded-2xl p-6 shadow-xl space-y-6">
            
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div>
                <h3 className="text-xl font-extrabold text-white">Physics & Decompression Results</h3>
                <p className="text-xs text-slate-400">Calculated for {depthMeters}m with {o2Percent}% O2 Nitrox Blend</p>
              </div>
              <span className="px-3 py-1 bg-cyan-950 text-cyan-300 font-mono text-xs font-bold rounded-lg border border-cyan-800">
                PADI / Bühlmann ZHL-16
              </span>
            </div>

            {/* Warning Alert Banner */}
            {ndlSummary.warningMessage && (
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/40 text-amber-200 text-xs flex items-start space-x-3">
                <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-bold text-amber-300 text-sm">Decompression & Safety Warning:</strong>
                  {ndlSummary.warningMessage}
                </div>
              </div>
            )}

            {/* Results Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              
              {/* Air NDL */}
              <div className="bg-slate-900/90 p-4 rounded-xl border border-cyan-900/50 space-y-1">
                <span className="text-[10px] font-mono text-slate-400 block">AIR NDL (21% O2)</span>
                <span className="text-3xl font-extrabold font-mono text-cyan-300">{ndlSummary.airNdlMinutes}</span>
                <span className="text-xs text-slate-400 ml-1">MINUTES</span>
              </div>

              {/* Nitrox EAN32 NDL */}
              <div className="bg-slate-900/90 p-4 rounded-xl border border-emerald-900/50 space-y-1">
                <span className="text-[10px] font-mono text-slate-400 block">EAN32 NDL (32% O2)</span>
                <span className="text-3xl font-extrabold font-mono text-emerald-300">{ndlSummary.ean32NdlMinutes}</span>
                <span className="text-xs text-slate-400 ml-1">MINUTES</span>
              </div>

              {/* Nitrox EAN36 NDL */}
              <div className="bg-slate-900/90 p-4 rounded-xl border border-emerald-900/50 space-y-1">
                <span className="text-[10px] font-mono text-slate-400 block">EAN36 NDL (36% O2)</span>
                <span className="text-3xl font-extrabold font-mono text-emerald-300">{ndlSummary.ean36NdlMinutes}</span>
                <span className="text-xs text-slate-400 ml-1">MINUTES</span>
              </div>

              {/* MOD (Maximum Operating Depth) */}
              <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-1">
                <span className="text-[10px] font-mono text-slate-400 block">MAX OPERATING DEPTH (MOD)</span>
                <span className={`text-2xl font-bold font-mono ${depthMeters > mod ? 'text-amber-400' : 'text-cyan-300'}`}>
                  {mod} meters
                </span>
                <span className="text-[10px] text-slate-400 block">At {maxPpO2} PpO2 Limit</span>
              </div>

              {/* Equivalent Air Depth (EAD) */}
              <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-1">
                <span className="text-[10px] font-mono text-slate-400 block">EQUIVALENT AIR DEPTH (EAD)</span>
                <span className="text-2xl font-bold font-mono text-cyan-300">{ead} meters</span>
                <span className="text-[10px] text-slate-400 block">Nitrogen loading equivalent</span>
              </div>

              {/* Hydrostatic Pressure */}
              <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-1">
                <span className="text-[10px] font-mono text-slate-400 block">AMBIENT PRESSURE</span>
                <span className="text-2xl font-bold font-mono text-cyan-300">{ndlSummary.pressureBar} BAR</span>
                <span className="text-[10px] text-slate-400 block">1 + (depth / 10)</span>
              </div>

            </div>

            {/* Safety Protocols & No-Fly Calculator */}
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-3 text-xs">
              <h4 className="font-bold text-cyan-300 flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Recommended Safety Protocols for this Dive Profile:</span>
              </h4>
              
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-center space-x-2">
                  <span className="text-cyan-400 font-bold">•</span>
                  <span><strong>Safety Stop:</strong> Perform a compulsory 3-minute safety stop at 5 meters (15 ft) depth.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-cyan-400 font-bold">•</span>
                  <span><strong>Ascent Rate:</strong> Maintain a maximum ascent rate of 9 meters (30 ft) per minute.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-cyan-400 font-bold">•</span>
                  <span><strong>No-Fly Interval:</strong> Wait a minimum of <strong>12 hours</strong> for single dives, or <strong>18 hours</strong> for repetitive dives before flying in commercial aircraft.</span>
                </li>
              </ul>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
