import React, { useState } from 'react';
import { GLOBAL_DIVE_SITES } from '../data/diveSites';
import { DiveSite } from '../types/dive';
import { 
  Compass, 
  Search, 
  Filter, 
  MapPin, 
  Star, 
  Thermometer, 
  Eye, 
  ShieldAlert, 
  Calendar, 
  X,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

interface DiveSitesExplorerProps {
  onSimulateDepth: (depth: number) => void;
}

export const DiveSitesExplorer: React.FC<DiveSitesExplorerProps> = ({ onSimulateDepth }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCert, setSelectedCert] = useState<string>('All');
  const [selectedSite, setSelectedSite] = useState<DiveSite | null>(null);

  const categories = ['All', 'Coral Reef', 'Wreck', 'Cenote / Cave', 'Wall / Drop-off', 'Blue Hole'];
  const certLevels = ['All', 'Open Water', 'Advanced Open Water'];

  const filteredSites = GLOBAL_DIVE_SITES.filter((site) => {
    const matchesSearch =
      site.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      site.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
      site.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || site.category === selectedCategory;
    const matchesCert = selectedCert === 'All' || site.minCertLevel === selectedCert;

    return matchesSearch && matchesCategory && matchesCert;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-slate-100">
      
      {/* Top Banner */}
      <div className="bg-slate-950/80 backdrop-blur-xl border border-cyan-800/40 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-white flex items-center space-x-2">
              <Compass className="w-6 h-6 text-cyan-400" />
              <span>World's Top Scuba Dive Sites Directory</span>
            </h2>
            <p className="text-slate-400 text-xs mt-1">
              Curated global database of world-class coral reefs, sunken WWII wrecks, crystal cenotes, and drop-off walls.
            </p>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2">
          {/* Search bar */}
          <div className="sm:col-span-6 flex items-center space-x-2 bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-2">
            <Search className="w-4 h-4 text-cyan-400" />
            <input
              type="text"
              placeholder="Search dive sites, countries, or marine highlights..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent text-xs text-white focus:outline-none placeholder-slate-500"
            />
          </div>

          {/* Category Filter */}
          <div className="sm:col-span-3">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-cyan-200 focus:outline-none"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  Category: {c}
                </option>
              ))}
            </select>
          </div>

          {/* Cert Level Filter */}
          <div className="sm:col-span-3">
            <select
              value={selectedCert}
              onChange={(e) => setSelectedCert(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-cyan-200 focus:outline-none"
            >
              {certLevels.map((c) => (
                <option key={c} value={c}>
                  Cert Level: {c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Dive Sites Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSites.map((site) => (
          <div
            key={site.id}
            onClick={() => setSelectedSite(site)}
            className="bg-slate-950/80 backdrop-blur-xl border border-cyan-900/50 rounded-2xl overflow-hidden shadow-xl hover:border-cyan-400/60 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
          >
            <div>
              {/* Photo Header */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={site.imageUrl}
                  alt={site.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                {/* Rating Badge */}
                <div className="absolute top-3 right-3 bg-slate-950/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center space-x-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{site.rating}</span>
                </div>

                {/* Category Badge */}
                <div className="absolute bottom-3 left-3 bg-cyan-950/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-cyan-800 text-cyan-200 font-mono text-[10px] font-semibold">
                  {site.category}
                </div>
              </div>

              {/* Site Details */}
              <div className="p-5 space-y-3">
                <div>
                  <h3 className="font-extrabold text-white text-lg group-hover:text-cyan-300 transition-colors">
                    {site.name}
                  </h3>
                  <p className="text-xs text-cyan-300/80 flex items-center space-x-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{site.region}, {site.country}</span>
                  </p>
                </div>

                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed font-light">
                  {site.description}
                </p>

                {/* Quick Stats Grid */}
                <div className="grid grid-cols-3 gap-2 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 text-center font-mono text-[11px]">
                  <div>
                    <span className="text-slate-400 text-[9px] block">MAX DEPTH</span>
                    <span className="font-bold text-cyan-300">{site.maxDepthMeters}m</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[9px] block">VISIBILITY</span>
                    <span className="font-bold text-cyan-300">{site.visibilityMeters}m</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[9px] block">TEMP</span>
                    <span className="font-bold text-cyan-300">{site.tempRangeCelsius[0]}-{site.tempRangeCelsius[1]}°C</span>
                  </div>
                </div>

                {/* Highlights */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {site.marineHighlights.slice(0, 3).map((hl, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] bg-slate-900 text-cyan-200 border border-slate-800 px-2 py-0.5 rounded-md"
                    >
                      🦈 {hl}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Action */}
            <div className="p-4 bg-slate-900/50 border-t border-slate-800/80 flex items-center justify-between text-xs text-cyan-400 font-semibold group-hover:text-cyan-300">
              <span>View Full Dive Site Profile</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

      {/* Dive Site Detail Modal */}
      {selectedSite && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-cyan-500/40 rounded-2xl max-w-3xl w-full p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto text-xs">
            <button
              onClick={() => setSelectedSite(null)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image Header */}
            <div className="relative h-64 rounded-xl overflow-hidden border border-cyan-900/60">
              <img
                src={selectedSite.imageUrl}
                alt={selectedSite.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="px-2.5 py-1 bg-cyan-950 text-cyan-300 font-mono text-[10px] font-bold rounded-lg border border-cyan-800 uppercase">
                  {selectedSite.category}
                </span>
                <h2 className="text-3xl font-extrabold text-white mt-1">{selectedSite.name}</h2>
                <p className="text-sm text-cyan-300 flex items-center space-x-1">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  <span>{selectedSite.region}, {selectedSite.country}</span>
                </p>
              </div>
            </div>

            {/* Detailed Description */}
            <p className="text-slate-300 text-sm leading-relaxed font-light">
              {selectedSite.description}
            </p>

            {/* Key Parameters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-900/90 p-4 rounded-xl border border-slate-800 font-mono">
              <div>
                <span className="text-slate-400 text-[10px] block">MAX DEPTH</span>
                <span className="text-base font-bold text-cyan-300">{selectedSite.maxDepthMeters}m ({Math.round(selectedSite.maxDepthMeters * 3.28084)}ft)</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] block">WATER CLARITY</span>
                <span className="text-base font-bold text-cyan-300">{selectedSite.visibilityMeters}m visibility</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] block">TEMP RANGE</span>
                <span className="text-base font-bold text-cyan-300">{selectedSite.tempRangeCelsius[0]}°C - {selectedSite.tempRangeCelsius[1]}°C</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] block">MIN CERTIFICATION</span>
                <span className="text-xs font-bold text-cyan-300">{selectedSite.minCertLevel}</span>
              </div>
            </div>

            {/* Marine Life Highlights */}
            <div className="space-y-2">
              <h4 className="font-bold text-cyan-300 text-sm">Key Marine Life & Underwater Sights:</h4>
              <div className="flex flex-wrap gap-2">
                {selectedSite.marineHighlights.map((hl, idx) => (
                  <span key={idx} className="bg-slate-900 text-cyan-200 border border-slate-700 px-3 py-1 rounded-lg">
                    🦈 {hl}
                  </span>
                ))}
              </div>
            </div>

            {/* Best Season */}
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-1">
              <h4 className="font-bold text-cyan-300 flex items-center space-x-1.5">
                <Calendar className="w-4 h-4 text-cyan-400" />
                <span>Best Months for Diving:</span>
              </h4>
              <p className="text-slate-300">
                {selectedSite.bestMonths.join(', ')} (Water Conditions: <strong>{selectedSite.currentCondition}</strong>)
              </p>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex justify-end space-x-3">
              <button
                onClick={() => {
                  onSimulateDepth(selectedSite.maxDepthMeters);
                  setSelectedSite(null);
                }}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-xs shadow-lg shadow-cyan-500/30"
              >
                Simulate Site Depth ({selectedSite.maxDepthMeters}m)
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
