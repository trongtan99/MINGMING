import React, { useState } from 'react';
import { DiveLogEntry } from '../types/dive';
import { calculateSAC } from '../utils/ndlCalculator';
import { 
  Plus, 
  Search, 
  Calendar, 
  Clock, 
  Gauge, 
  Star, 
  MapPin, 
  UserCheck, 
  Download, 
  Upload, 
  X, 
  CheckCircle,
  TrendingUp,
  Award
} from 'lucide-react';

const INITIAL_LOGS: DiveLogEntry[] = [
  {
    id: 'log-1',
    diveNumber: 42,
    date: '2026-06-15',
    timeIn: '09:30',
    location: 'Sipadan, Sabah, Malaysia',
    siteName: 'Barracuda Point',
    maxDepthMeters: 28.5,
    bottomTimeMinutes: 48,
    startPressureBar: 200,
    endPressureBar: 60,
    tankSizeLiters: 12,
    gasMix: 'Air',
    o2Percentage: 21,
    waterTempCelsius: 28,
    visibilityMeters: 30,
    weightKg: 6,
    suitType: '3mm Shorty',
    buddyName: 'Sarah Jenkins (AOW)',
    rating: 5,
    notes: 'Incredible dive! Witnesses a massive swirling barracuda tornado at 22m. Swam along 4 giant green sea turtles resting on the drop-off wall.',
    speciesSpotted: ['Chevron Barracuda', 'Green Sea Turtle', 'Whitetip Reef Shark', 'Bumphead Parrotfish'],
    currentRating: 'Moderate',
    entryType: 'Boat'
  },
  {
    id: 'log-2',
    diveNumber: 41,
    date: '2026-03-20',
    timeIn: '11:15',
    location: 'Riviera Maya, Mexico',
    siteName: 'Cenote Dos Ojos',
    maxDepthMeters: 9.2,
    bottomTimeMinutes: 56,
    startPressureBar: 200,
    endPressureBar: 85,
    tankSizeLiters: 12,
    gasMix: 'Air',
    o2Percentage: 21,
    waterTempCelsius: 25,
    visibilityMeters: 80,
    weightKg: 8,
    suitType: '5mm Full',
    buddyName: 'Carlos Mendez',
    rating: 5,
    notes: 'Cenote cavern dive with guide. Unbelievable crystal clear freshwater visibility! Ethereal light beams breaking through limestone sinkhole openings.',
    speciesSpotted: ['Cave Blind Fish', 'Freshwater Turtles', 'Stalactite Formations'],
    currentRating: 'None',
    entryType: 'Shore'
  },
  {
    id: 'log-3',
    diveNumber: 40,
    date: '2025-11-10',
    timeIn: '14:00',
    location: 'Thingvellir, Iceland',
    siteName: 'Silfra Fissure',
    maxDepthMeters: 16.0,
    bottomTimeMinutes: 38,
    startPressureBar: 220,
    endPressureBar: 90,
    tankSizeLiters: 12,
    gasMix: 'Air',
    o2Percentage: 21,
    waterTempCelsius: 3,
    visibilityMeters: 100,
    weightKg: 14,
    suitType: 'Drysuit',
    buddyName: 'Einar Karl',
    rating: 4,
    notes: 'Cold water drysuit dive between continental plates! Extreme clarity. Hands were chilly but the view into the deep fissure was breathtaking.',
    speciesSpotted: ['Glacial Algae', 'Tectonic Rift Vaults'],
    currentRating: 'Mild',
    entryType: 'Shore'
  }
];

export const DiveLogbook: React.FC = () => {
  const [logs, setLogs] = useState<DiveLogEntry[]>(INITIAL_LOGS);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedLog, setSelectedLog] = useState<DiveLogEntry | null>(null);

  // New Log Form State
  const [formData, setFormData] = useState({
    diveNumber: logs.length + 1,
    date: new Date().toISOString().split('T')[0],
    timeIn: '10:00',
    location: '',
    siteName: '',
    maxDepthMeters: 18,
    bottomTimeMinutes: 45,
    startPressureBar: 200,
    endPressureBar: 50,
    tankSizeLiters: 12,
    gasMix: 'Air',
    o2Percentage: 21,
    waterTempCelsius: 26,
    visibilityMeters: 20,
    weightKg: 6,
    suitType: '3mm Shorty' as any,
    buddyName: '',
    rating: 5,
    notes: '',
    speciesSpottedInput: '',
    currentRating: 'None' as any,
    entryType: 'Boat' as any
  });

  const filteredLogs = logs.filter(
    (l) =>
      l.siteName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.buddyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.speciesSpotted.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Compute stats
  const totalDives = logs.length;
  const maxDepthRecorded = Math.max(...logs.map((l) => l.maxDepthMeters), 0);
  const totalBottomMinutes = logs.reduce((acc, l) => acc + l.bottomTimeMinutes, 0);

  const handleCreateLog = (e: React.FormEvent) => {
    e.preventDefault();
    const speciesArr = formData.speciesSpottedInput
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const newEntry: DiveLogEntry = {
      id: `log-${Date.now()}`,
      diveNumber: Number(formData.diveNumber),
      date: formData.date,
      timeIn: formData.timeIn,
      location: formData.location || 'Unknown Location',
      siteName: formData.siteName || 'Unnamed Reef',
      maxDepthMeters: Number(formData.maxDepthMeters),
      bottomTimeMinutes: Number(formData.bottomTimeMinutes),
      startPressureBar: Number(formData.startPressureBar),
      endPressureBar: Number(formData.endPressureBar),
      tankSizeLiters: Number(formData.tankSizeLiters),
      gasMix: formData.gasMix,
      o2Percentage: Number(formData.o2Percentage),
      waterTempCelsius: Number(formData.waterTempCelsius),
      visibilityMeters: Number(formData.visibilityMeters),
      weightKg: Number(formData.weightKg),
      suitType: formData.suitType,
      buddyName: formData.buddyName || 'Solo / Guide',
      rating: Number(formData.rating),
      notes: formData.notes,
      speciesSpotted: speciesArr.length > 0 ? speciesArr : ['Reef Fish'],
      currentRating: formData.currentRating,
      entryType: formData.entryType
    };

    setLogs([newEntry, ...logs]);
    setIsAddModalOpen(false);
  };

  const exportToJson = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(logs, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `dive_logbook_export_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const importFromJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        if (Array.isArray(imported)) {
          setLogs(imported);
        }
      } catch (err) {
        alert('Invalid JSON file format.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-slate-100">
      
      {/* Logbook Top Banner & Stats */}
      <div className="bg-slate-950/80 backdrop-blur-xl border border-cyan-800/40 rounded-2xl p-6 shadow-xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-white flex items-center space-x-2">
              <Award className="w-6 h-6 text-cyan-400" />
              <span>Official Scuba Dive Logbook</span>
            </h2>
            <p className="text-slate-400 text-xs mt-1">
              Personal digital logbook with SAC rate analytics, gas mix records, and marine life tags.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={exportToJson}
              className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-500 text-xs font-semibold text-cyan-300 flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Export JSON</span>
            </button>

            <label className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-500 text-xs font-semibold text-cyan-300 flex items-center space-x-2 cursor-pointer">
              <Upload className="w-4 h-4" />
              <span>Import</span>
              <input type="file" accept=".json" onChange={importFromJson} className="hidden" />
            </label>

            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-xs shadow-lg shadow-cyan-500/30 flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Log New Dive</span>
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800/80">
          <div className="bg-slate-900/80 p-4 rounded-xl border border-cyan-900/40">
            <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider block">Total Dives</span>
            <span className="text-2xl font-black font-mono text-cyan-300">{totalDives}</span>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-cyan-900/40">
            <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider block">Max Depth Logged</span>
            <span className="text-2xl font-black font-mono text-cyan-300">{maxDepthRecorded}m</span>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-cyan-900/40">
            <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider block">Total Bottom Time</span>
            <span className="text-2xl font-black font-mono text-cyan-300">{totalBottomMinutes} min</span>
            <span className="text-[10px] text-slate-400 font-mono block">({(totalBottomMinutes / 60).toFixed(1)} hrs)</span>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-cyan-900/40">
            <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider block">Avg SAC Rate</span>
            <span className="text-2xl font-black font-mono text-cyan-300">14.2 L/min</span>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex items-center space-x-4 bg-slate-950/80 p-3 rounded-2xl border border-cyan-900/40">
        <Search className="w-5 h-5 text-cyan-400 ml-2" />
        <input
          type="text"
          placeholder="Search logs by site name, location, buddy, or spotted sealife..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-transparent text-sm text-white focus:outline-none placeholder-slate-500"
        />
      </div>

      {/* Dive Log Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLogs.map((log) => {
          const sac = calculateSAC(
            log.startPressureBar,
            log.endPressureBar,
            log.bottomTimeMinutes,
            log.maxDepthMeters / 2,
            log.tankSizeLiters
          );

          return (
            <div
              key={log.id}
              onClick={() => setSelectedLog(log)}
              className="bg-slate-950/80 backdrop-blur-xl border border-cyan-900/50 rounded-2xl p-5 shadow-xl hover:border-cyan-400/60 transition-all duration-200 cursor-pointer space-y-4 group relative overflow-hidden"
            >
              {/* Badge header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-1 rounded-lg bg-cyan-950 text-cyan-300 border border-cyan-800 font-mono text-xs font-bold">
                    DIVE #{log.diveNumber}
                  </span>
                  <span className="text-xs text-slate-400 font-mono flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{log.date}</span>
                  </span>
                </div>

                {/* Rating stars */}
                <div className="flex items-center space-x-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < log.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-700'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-extrabold text-white text-base group-hover:text-cyan-300 transition-colors">
                  {log.siteName}
                </h3>
                <p className="text-xs text-cyan-200/80 flex items-center space-x-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{log.location}</span>
                </p>
              </div>

              {/* Depth & Time Stats Pill */}
              <div className="grid grid-cols-3 gap-2 bg-slate-900/90 p-3 rounded-xl border border-slate-800 text-center font-mono">
                <div>
                  <span className="text-[10px] text-slate-400 block">DEPTH</span>
                  <span className="text-sm font-bold text-cyan-300">{log.maxDepthMeters}m</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">TIME</span>
                  <span className="text-sm font-bold text-cyan-300">{log.bottomTimeMinutes}m</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">SAC</span>
                  <span className="text-xs font-bold text-cyan-300">{sac.sacLitersPerMin}L</span>
                </div>
              </div>

              {/* Sealife tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {log.speciesSpotted.map((sp, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] bg-cyan-950/60 text-cyan-200 border border-cyan-800/60 px-2 py-0.5 rounded-full"
                  >
                    🐠 {sp}
                  </span>
                ))}
              </div>

              {/* Notes excerpt */}
              <p className="text-xs text-slate-400 line-clamp-2 italic font-light border-t border-slate-800/80 pt-3">
                "{log.notes}"
              </p>
            </div>
          );
        })}
      </div>

      {/* Detail Modal */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-cyan-500/40 rounded-2xl max-w-2xl w-full p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedLog(null)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="px-3 py-1 bg-cyan-950 text-cyan-300 font-mono text-xs font-bold rounded-lg border border-cyan-800">
                LOG ENTRY #{selectedLog.diveNumber}
              </span>
              <h2 className="text-2xl font-extrabold text-white mt-2">{selectedLog.siteName}</h2>
              <p className="text-sm text-cyan-300 flex items-center space-x-1">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span>{selectedLog.location}</span>
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-900/90 p-4 rounded-xl border border-slate-800 font-mono text-xs">
              <div>
                <span className="text-slate-400 block text-[10px]">MAX DEPTH</span>
                <span className="text-lg font-bold text-cyan-300">{selectedLog.maxDepthMeters} meters</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">BOTTOM TIME</span>
                <span className="text-lg font-bold text-cyan-300">{selectedLog.bottomTimeMinutes} min</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">PRESSURE (START/END)</span>
                <span className="text-sm font-bold text-cyan-300">{selectedLog.startPressureBar} → {selectedLog.endPressureBar} Bar</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">GAS MIX</span>
                <span className="text-sm font-bold text-cyan-300">{selectedLog.gasMix} ({selectedLog.o2Percentage}% O2)</span>
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-300">
              <div className="grid grid-cols-2 gap-2 bg-slate-900/50 p-3 rounded-lg border border-slate-800">
                <div><strong>Buddy:</strong> {selectedLog.buddyName}</div>
                <div><strong>Suit Type:</strong> {selectedLog.suitType}</div>
                <div><strong>Water Temp:</strong> {selectedLog.waterTempCelsius}°C</div>
                <div><strong>Visibility:</strong> {selectedLog.visibilityMeters}m</div>
                <div><strong>Weight Used:</strong> {selectedLog.weightKg} kg</div>
                <div><strong>Entry Type:</strong> {selectedLog.entryType}</div>
              </div>

              <div>
                <h4 className="font-bold text-cyan-300 mb-1">Spotted Marine Life:</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedLog.speciesSpotted.map((s, i) => (
                    <span key={i} className="bg-cyan-950 text-cyan-200 border border-cyan-800 px-2.5 py-1 rounded-full text-xs">
                      🐠 {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <h4 className="font-bold text-cyan-300 mb-1">Dive Notes & Log Summary:</h4>
                <p className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-slate-300 leading-relaxed italic">
                  "{selectedLog.notes}"
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add New Log Modal Form */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-cyan-500/40 rounded-2xl max-w-2xl w-full p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-extrabold text-white flex items-center space-x-2">
              <Plus className="w-5 h-5 text-cyan-400" />
              <span>Log a New Scuba Dive</span>
            </h2>

            <form onSubmit={handleCreateLog} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Dive #</label>
                  <input
                    type="number"
                    value={formData.diveNumber}
                    onChange={(e) => setFormData({ ...formData, diveNumber: Number(e.target.value) })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Date</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Time In</label>
                  <input
                    type="time"
                    value={formData.timeIn}
                    onChange={(e) => setFormData({ ...formData, timeIn: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Site Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Barracuda Point"
                    value={formData.siteName}
                    onChange={(e) => setFormData({ ...formData, siteName: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Location / Country</label>
                  <input
                    type="text"
                    placeholder="e.g. Sipadan, Malaysia"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Max Depth (m)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.maxDepthMeters}
                    onChange={(e) => setFormData({ ...formData, maxDepthMeters: Number(e.target.value) })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Bottom Time (min)</label>
                  <input
                    type="number"
                    value={formData.bottomTimeMinutes}
                    onChange={(e) => setFormData({ ...formData, bottomTimeMinutes: Number(e.target.value) })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Start Bar</label>
                  <input
                    type="number"
                    value={formData.startPressureBar}
                    onChange={(e) => setFormData({ ...formData, startPressureBar: Number(e.target.value) })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">End Bar</label>
                  <input
                    type="number"
                    value={formData.endPressureBar}
                    onChange={(e) => setFormData({ ...formData, endPressureBar: Number(e.target.value) })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Buddy Name</label>
                  <input
                    type="text"
                    placeholder="e.g. John Smith"
                    value={formData.buddyName}
                    onChange={(e) => setFormData({ ...formData, buddyName: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Spotted Marine Life (comma separated)</label>
                  <input
                    type="text"
                    placeholder="e.g. Manta Ray, Sea Turtle, Nudibranch"
                    value={formData.speciesSpottedInput}
                    onChange={(e) => setFormData({ ...formData, speciesSpottedInput: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Dive Experience Notes</label>
                <textarea
                  rows={3}
                  placeholder="Water conditions, sealife encounters, equipment performance..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-sm rounded-xl shadow-lg shadow-cyan-500/30"
              >
                Save Log Entry
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
