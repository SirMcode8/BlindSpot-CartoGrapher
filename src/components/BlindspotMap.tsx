import React, { useState } from 'react';
import { Investigation, BlindspotCandidate, ConceptNode } from '../types';
import { Network, AlertTriangle, ArrowRight, Info, Sparkles, Filter, ChevronRight } from 'lucide-react';

interface BlindspotMapProps {
  investigation?: Investigation;
  onOpenDiscovery?: (discovery: BlindspotCandidate) => void;
}

export const BlindspotMap: React.FC<BlindspotMapProps> = ({
  investigation,
  onOpenDiscovery,
}) => {
  const [selectedDiscovery, setSelectedDiscovery] = useState<BlindspotCandidate | null>(
    investigation?.discoveries?.[0] || null
  );

  if (!investigation) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12 text-center font-mono text-slate-500">
        No active investigation loaded. Start a new investigation to map blindspots.
      </div>
    );
  }

  const { fieldA, fieldB, discoveries, domainAAnalysis, domainBAnalysis } = investigation;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider mb-1">
            <Network className="w-4 h-4" />
            <span>VISUAL PIPELINE MAP</span>
          </div>
          <h1 className="text-2xl font-mono font-bold text-slate-100">
            {fieldA} → {fieldB} Blindspot Map
          </h1>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
          <span>Highlighted Blindspots</span>
        </div>
      </div>

      {/* Visual Pipeline Map Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Flow Diagram (8 cols) */}
        <div className="lg:col-span-8 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6">
          <div className="text-xs font-mono text-slate-400 uppercase tracking-wider border-b border-slate-800 pb-2">
            CROSS-DOMAIN KNOWLEDGE FLOW & BRIDGES
          </div>

          {/* Flow Stages */}
          <div className="space-y-6 relative">
            {/* STAGE 1: FIELD A CONCEPTS */}
            <div className="p-4 rounded-xl bg-slate-950 border border-cyan-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs font-bold text-cyan-400 uppercase">
                  DOMAIN A: {fieldA}
                </span>
                <span className="text-[10px] font-mono text-slate-500">CONCEPTS</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {(domainAAnalysis?.concepts || ['Concept A1', 'Concept A2', 'Concept A3']).map((c, i) => (
                  <span key={i} className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* ARROW DOWN */}
            <div className="flex justify-center my-1 text-cyan-500">
              <ArrowRight className="w-5 h-5 rotate-90" />
            </div>

            {/* STAGE 2: POTENTIAL BRIDGES & BLINDSPOTS */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border-2 border-amber-500/50 shadow-xl shadow-amber-500/5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400 animate-pulse" />
                  <span className="font-mono text-xs font-bold text-amber-300 uppercase">
                    DETECTED POTENTIAL BLINDSPOTS ({discoveries.length})
                  </span>
                </div>
                <span className="text-[10px] font-mono text-amber-400 bg-amber-950 px-2 py-0.5 rounded border border-amber-800">
                  CLICK TO INSPECT
                </span>
              </div>

              <div className="space-y-3">
                {discoveries.map((disc) => {
                  const isSelected = selectedDiscovery?.id === disc.id;
                  return (
                    <div
                      key={disc.id}
                      onClick={() => setSelectedDiscovery(disc)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-amber-950/40 border-amber-400 text-slate-100 shadow-lg shadow-amber-500/10'
                          : 'bg-slate-900/80 hover:bg-slate-800/80 border-slate-800 text-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-mono font-bold text-slate-100 truncate pr-2">
                          {disc.title}
                        </span>
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 shrink-0">
                          SCORE: {disc.score?.overallScore}
                        </span>
                      </div>
                      <p className="text-[11px] font-mono text-slate-400 line-clamp-2">
                        {disc.whyFoundReasoning}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ARROW DOWN */}
            <div className="flex justify-center my-1 text-indigo-500">
              <ArrowRight className="w-5 h-5 rotate-90" />
            </div>

            {/* STAGE 3: FIELD B CONCEPTS */}
            <div className="p-4 rounded-xl bg-slate-950 border border-indigo-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs font-bold text-indigo-400 uppercase">
                  DOMAIN B: {fieldB}
                </span>
                <span className="text-[10px] font-mono text-slate-500">CONCEPTS</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {(domainBAnalysis?.concepts || ['Concept B1', 'Concept B2', 'Concept B3']).map((c, i) => (
                  <span key={i} className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Selected Blindspot Inspector Drawer (4 cols) */}
        <div className="lg:col-span-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl flex flex-col justify-between">
          {selectedDiscovery ? (
            <div className="space-y-4 font-mono text-xs">
              <div className="pb-3 border-b border-slate-800 flex items-center justify-between">
                <span className="text-[10px] font-bold text-amber-300 uppercase bg-amber-950/60 border border-amber-800 px-2 py-0.5 rounded">
                  INSPECTING BLINDSPOT
                </span>
                <span className="text-slate-400 text-[10px]">Score: {selectedDiscovery.score?.overallScore}</span>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-100 leading-snug">{selectedDiscovery.title}</h3>
                <p className="text-[11px] text-cyan-400 mt-1">
                  {selectedDiscovery.fieldAConcept} × {selectedDiscovery.fieldBConcept}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 font-bold block mb-1">HYPOTHESIS</span>
                <p className="text-slate-300 italic">{selectedDiscovery.researchHypothesis}</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 font-bold block mb-1">MISSING BRIDGE</span>
                <p className="text-slate-300">{selectedDiscovery.potentialMissingBridge}</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 font-bold block mb-1">EVIDENCE SOURCES ({selectedDiscovery.evidence?.length || 0})</span>
                <ul className="space-y-1 text-slate-300">
                  {(selectedDiscovery.evidence || []).map((ev, i) => (
                    <li key={i} className="truncate text-[11px] text-cyan-300">
                      • {ev.title} ({ev.year})
                    </li>
                  ))}
                </ul>
              </div>

              {onOpenDiscovery && (
                <button
                  onClick={() => onOpenDiscovery(selectedDiscovery)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-mono font-bold text-xs tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg mt-4"
                >
                  <span>OPEN FULL DISCOVERY DETAIL</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          ) : (
            <div className="text-center py-12 text-slate-500 font-mono text-xs">
              Select a blindspot node to inspect its details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
