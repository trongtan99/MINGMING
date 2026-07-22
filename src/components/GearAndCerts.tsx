import React, { useState } from 'react';
import { Certification, GearItem } from '../types/dive';
import { 
  ShieldCheck, 
  Award, 
  Wrench, 
  CheckSquare, 
  Plus, 
  AlertCircle, 
  CheckCircle,
  Calendar,
  X
} from 'lucide-react';

const INITIAL_CERTS: Certification[] = [
  {
    id: 'cert-1',
    agency: 'PADI',
    level: 'Advanced Open Water Diver (AOW)',
    certNumber: '24098112-AOW',
    issueDate: '2023-08-14',
    instructorName: 'Capt. Thomas Drake (#301982)',
    verified: true
  },
  {
    id: 'cert-2',
    agency: 'PADI',
    level: 'Enriched Air Nitrox Specialty',
    certNumber: '24098113-EANx',
    issueDate: '2024-02-10',
    instructorName: 'Capt. Thomas Drake (#301982)',
    verified: true
  },
  {
    id: 'cert-3',
    agency: 'SSI',
    level: 'Deep Diving & Navigation',
    certNumber: 'SSI-99812-DEEP',
    issueDate: '2025-05-22',
    instructorName: 'Maria Santos',
    verified: true
  }
];

const INITIAL_GEAR: GearItem[] = [
  {
    id: 'gear-1',
    name: 'Aqualung Legend 3 ACD Regulator',
    category: 'Regulator',
    brandModel: 'Aqualung Legend III',
    serialNumber: 'AL-90182-X',
    lastServiceDate: '2026-01-15',
    nextServiceDue: '2027-01-15',
    notes: 'Annual overhaul complete. Intermediate pressure set to 9.5 Bar.',
    status: 'Operational'
  },
  {
    id: 'gear-2',
    name: 'Mares Dragon BCD',
    category: 'BCD',
    brandModel: 'Mares Dragon SLS',
    serialNumber: 'MR-77123',
    lastServiceDate: '2025-10-01',
    nextServiceDue: '2026-10-01',
    notes: 'Dump valves tested and inflation hose pressure verified.',
    status: 'Operational'
  },
  {
    id: 'gear-3',
    name: 'Suunto EON Core Dive Computer',
    category: 'Dive Computer',
    brandModel: 'Suunto EON Core',
    serialNumber: 'SN-44109',
    lastServiceDate: '2024-06-01',
    nextServiceDue: '2026-06-01',
    notes: 'Battery replacement due soon.',
    status: 'Operational'
  },
  {
    id: 'gear-4',
    name: 'Faber 12L Steel Tank',
    category: 'Tank',
    brandModel: 'Faber 232 Bar Steel',
    serialNumber: 'FBR-8812',
    lastServiceDate: '2021-03-10',
    nextServiceDue: '2026-03-10',
    notes: 'Hydrostatic testing required!',
    status: 'Service Overdue'
  }
];

export const GearAndCerts: React.FC = () => {
  const [certs, setCerts] = useState<Certification[]>(INITIAL_CERTS);
  const [gear, setGear] = useState<GearItem[]>(INITIAL_GEAR);

  // Pre-Dive BWRAF Check state
  const [bwraf, setBwraf] = useState({
    bcd: false,
    weights: false,
    releases: false,
    air: false,
    finalOk: false
  });

  const toggleBwraf = (key: keyof typeof bwraf) => {
    setBwraf((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const allBwrafChecked = Object.values(bwraf).every(Boolean);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-slate-100">
      
      {/* Banner */}
      <div className="bg-slate-950/80 backdrop-blur-xl border border-cyan-800/40 rounded-2xl p-6 shadow-xl space-y-2">
        <h2 className="text-2xl font-extrabold text-white flex items-center space-x-2">
          <ShieldCheck className="w-6 h-6 text-cyan-400" />
          <span>Certifications, Gear Maintenance & Pre-Dive Safety</span>
        </h2>
        <p className="text-slate-400 text-xs font-light">
          Manage digital certification cards, equipment servicing dates, and conduct pre-dive BWRAF buddy checks.
        </p>
      </div>

      {/* Pre-Dive BWRAF Safety Buddy Check Panel */}
      <div className="bg-slate-950/80 backdrop-blur-xl border border-cyan-800/40 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="font-bold text-white text-base flex items-center space-x-2">
            <CheckSquare className="w-5 h-5 text-cyan-400" />
            <span>Pre-Dive BWRAF Buddy Checklist ("Begin With Review And Friend")</span>
          </h3>
          <span className={`px-3 py-1 rounded-full text-xs font-bold font-mono ${
            allBwrafChecked ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-amber-950 text-amber-300 border border-amber-800'
          }`}>
            {allBwrafChecked ? 'SAFE TO DIVE ✓' : 'CHECKLIST INCOMPLETE'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs">
          
          <button
            onClick={() => toggleBwraf('bcd')}
            className={`p-3 rounded-xl border text-left transition-all ${
              bwraf.bcd ? 'bg-emerald-950/80 border-emerald-500 text-emerald-200' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <strong className="block text-white text-sm">B - BCD</strong>
            <span className="text-[10px]">Inflate/deflate & check dump valves</span>
          </button>

          <button
            onClick={() => toggleBwraf('weights')}
            className={`p-3 rounded-xl border text-left transition-all ${
              bwraf.weights ? 'bg-emerald-950/80 border-emerald-500 text-emerald-200' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <strong className="block text-white text-sm">W - Weights</strong>
            <span className="text-[10px]">Weight belt or integrated quick release</span>
          </button>

          <button
            onClick={() => toggleBwraf('releases')}
            className={`p-3 rounded-xl border text-left transition-all ${
              bwraf.releases ? 'bg-emerald-950/80 border-emerald-500 text-emerald-200' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <strong className="block text-white text-sm">R - Releases</strong>
            <span className="text-[10px]">Chest, waist, tank strap secure</span>
          </button>

          <button
            onClick={() => toggleBwraf('air')}
            className={`p-3 rounded-xl border text-left transition-all ${
              bwraf.air ? 'bg-emerald-950/80 border-emerald-500 text-emerald-200' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <strong className="block text-white text-sm">A - Air</strong>
            <span className="text-[10px]">Gauge check, breathe primary & octopus</span>
          </button>

          <button
            onClick={() => toggleBwraf('finalOk')}
            className={`p-3 rounded-xl border text-left transition-all ${
              bwraf.finalOk ? 'bg-emerald-950/80 border-emerald-500 text-emerald-200' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <strong className="block text-white text-sm">F - Final OK</strong>
            <span className="text-[10px]">Fins, mask, snorkel, camera, signals</span>
          </button>

        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Scuba Certifications Wallet */}
        <div className="bg-slate-950/80 backdrop-blur-xl border border-cyan-800/40 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-bold text-white text-base flex items-center space-x-2">
              <Award className="w-5 h-5 text-cyan-400" />
              <span>Digital Scuba Certification Wallet</span>
            </h3>
            <span className="text-xs text-cyan-400 font-mono">{certs.length} Cards</span>
          </div>

          <div className="space-y-4">
            {certs.map((c) => (
              <div
                key={c.id}
                className="bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 border border-cyan-800/60 rounded-xl p-4 space-y-3 relative overflow-hidden shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded bg-cyan-950 text-cyan-300 font-mono text-xs font-extrabold border border-cyan-800">
                    {c.agency}
                  </span>
                  <span className="text-[10px] text-emerald-400 font-bold flex items-center space-x-1">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>VERIFIED DIVER</span>
                  </span>
                </div>

                <div>
                  <h4 className="font-extrabold text-white text-base">{c.level}</h4>
                  <p className="text-xs text-cyan-200/80 font-mono mt-0.5">Cert ID: {c.certNumber}</p>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800/80 pt-2 font-mono">
                  <span>Issued: {c.issueDate}</span>
                  <span>{c.instructorName}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Equipment Maintenance Log */}
        <div className="bg-slate-950/80 backdrop-blur-xl border border-cyan-800/40 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-bold text-white text-base flex items-center space-x-2">
              <Wrench className="w-5 h-5 text-cyan-400" />
              <span>Scuba Equipment Maintenance Log</span>
            </h3>
            <span className="text-xs text-cyan-400 font-mono">{gear.length} Items</span>
          </div>

          <div className="space-y-3">
            {gear.map((g) => (
              <div
                key={g.id}
                className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white">{g.name}</h4>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                      g.status === 'Operational'
                        ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
                        : 'bg-rose-950 text-rose-300 border-rose-800 animate-pulse'
                    }`}
                  >
                    {g.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-slate-400 font-mono text-[11px]">
                  <span>Last Service: {g.lastServiceDate}</span>
                  <span>Next Due: <strong className="text-cyan-300">{g.nextServiceDue}</strong></span>
                </div>

                <p className="text-[11px] text-slate-300 italic">
                  "{g.notes}"
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
