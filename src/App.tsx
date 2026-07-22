/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { DiveTab } from './types/dive';
import { Navbar } from './components/Navbar';
import { DepthSimulator } from './components/DepthSimulator';
import { DiveLogbook } from './components/DiveLogbook';
import { DiveSitesExplorer } from './components/DiveSitesExplorer';
import { NdlCalculatorTool } from './components/NdlCalculatorTool';
import { AiDivemaster } from './components/AiDivemaster';
import { GearAndCerts } from './components/GearAndCerts';

export default function App() {
  const [activeTab, setActiveTab] = useState<DiveTab>('simulator');
  const [currentDepthMeters, setCurrentDepthMeters] = useState<number>(22);

  return (
    <div className="min-h-screen bg-slate-950 font-sans antialiased text-slate-100 selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentDepthMeters={currentDepthMeters}
      />

      {/* Dynamic Tab Views */}
      <main className="relative">
        {activeTab === 'simulator' && (
          <DepthSimulator
            currentDepthMeters={currentDepthMeters}
            setCurrentDepthMeters={setCurrentDepthMeters}
          />
        )}

        {activeTab === 'logbook' && <DiveLogbook />}

        {activeTab === 'sites' && (
          <DiveSitesExplorer
            onSimulateDepth={(depth) => {
              setCurrentDepthMeters(depth);
              setActiveTab('simulator');
            }}
          />
        )}

        {activeTab === 'ndl-calculator' && <NdlCalculatorTool />}

        {activeTab === 'ai-divemaster' && <AiDivemaster />}

        {activeTab === 'gear' && <GearAndCerts />}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-cyan-900/40 py-6 text-center text-xs text-slate-400 font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
            <span className="text-slate-300 font-bold">DIVE - Ocean & Scuba Intelligence System</span>
          </div>
          <div>
            Powered by Gemini AI • PADI/Bühlmann ZHL-16 Decompression Physics
          </div>
        </div>
      </footer>

    </div>
  );
}
