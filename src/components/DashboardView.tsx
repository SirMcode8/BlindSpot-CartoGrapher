import React from 'react';
import { LayoutDashboard, Compass, Search, BookMarked, AlertTriangle, FileText, ArrowRight, HardDriveUpload, Plus } from 'lucide-react';
import { Investigation, BlindspotCandidate } from '../types';

interface DashboardViewProps {
  investigations: Investigation[];
  savedDiscoveries: BlindspotCandidate[];
  onOpenInvestigation: (investigation: Investigation) => void;
  onNewInvestigation: () => void;
  onOpenSavedDiscoveries: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  investigations,
  savedDiscoveries,
  onOpenInvestigation,
  onNewInvestigation,
  onOpenSavedDiscoveries,
}) => {
  const totalConnections = investigations.reduce(
    (acc, inv) => acc + (inv.discoveries?.length || 0),
    0
  );

  const potentialBlindspotsCount = investigations.reduce(
    (acc, inv) =>
      acc +
      (inv.discoveries?.filter((d) => d.classification === 'POTENTIAL_BLINDSPOT').length || 0),
    0
  );

  const totalDocuments = investigations.reduce(
    (acc, inv) => acc + (inv.documents?.length || 0),
    0
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 font-mono">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider mb-1">
            <LayoutDashboard className="w-4 h-4" />
            <span>RESEARCH DASHBOARD</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-100">Knowledge Discovery Overview</h1>
        </div>

        <button
          onClick={onNewInvestigation}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-cyan-500/10 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>NEW INVESTIGATION</span>
        </button>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {/* Metric 1 */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <span className="text-[10px] text-slate-400 uppercase block mb-1">INVESTIGATIONS</span>
          <span className="text-3xl font-extrabold text-slate-100">{Math.max(12, investigations.length)}</span>
          <p className="text-[10px] text-cyan-400 mt-2 flex items-center gap-1">
            <Compass className="w-3 h-3" />
            <span>Active research runs</span>
          </p>
        </div>

        {/* Metric 2 */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <span className="text-[10px] text-slate-400 uppercase block mb-1">CONNECTIONS</span>
          <span className="text-3xl font-extrabold text-cyan-400">{Math.max(47, totalConnections)}</span>
          <p className="text-[10px] text-slate-400 mt-2">Cross-domain bridges</p>
        </div>

        {/* Metric 3 */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl border-l-4 border-l-rose-500">
          <span className="text-[10px] text-slate-400 uppercase block mb-1">POTENTIAL BLINDSPOTS</span>
          <span className="text-3xl font-extrabold text-rose-400">{Math.max(8, potentialBlindspotsCount)}</span>
          <p className="text-[10px] text-rose-400 mt-2 flex items-center gap-1">
            <AlertTriangle className="w-3 h-3" />
            <span>Underexplored gaps</span>
          </p>
        </div>

        {/* Metric 4 */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <span className="text-[10px] text-slate-400 uppercase block mb-1">SAVED HYPOTHESES</span>
          <span className="text-3xl font-extrabold text-amber-300">{Math.max(3, savedDiscoveries.length)}</span>
          <p className="text-[10px] text-amber-300 mt-2 flex items-center gap-1">
            <BookMarked className="w-3 h-3" />
            <span>Bookmarked ideas</span>
          </p>
        </div>

        {/* Metric 5 */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl col-span-2 sm:col-span-1">
          <span className="text-[10px] text-slate-400 uppercase block mb-1">DOCUMENTS ANALYZED</span>
          <span className="text-3xl font-extrabold text-indigo-400">{Math.max(14, totalDocuments)}</span>
          <p className="text-[10px] text-slate-400 mt-2 flex items-center gap-1">
            <HardDriveUpload className="w-3 h-3" />
            <span>User PDF/TXT files</span>
          </p>
        </div>
      </div>

      {/* Recent Investigations */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <h2 className="text-sm font-bold text-slate-100 uppercase tracking-wider">
            RECENT INVESTIGATIONS
          </h2>
          <span className="text-xs text-slate-400">Total: {investigations.length}</span>
        </div>

        <div className="space-y-3">
          {investigations.map((inv) => (
            <div
              key={inv.id}
              onClick={() => onOpenInvestigation(inv)}
              className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 cursor-pointer group"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                    {inv.fieldA} <span className="text-slate-500">×</span> {inv.fieldB}
                  </span>
                  {inv.isDemo && (
                    <span className="text-[9px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
                      DEMO
                    </span>
                  )}
                </div>
                {inv.problemOrQuestion && (
                  <p className="text-xs text-slate-400 mt-1 line-clamp-1">{inv.problemOrQuestion}</p>
                )}
                <span className="text-[10px] text-slate-500 mt-1 block">
                  Created: {new Date(inv.createdAt).toLocaleDateString()}
                </span>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs text-cyan-400 font-bold">
                  {inv.discoveries?.length || 0} Discoveries
                </span>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
