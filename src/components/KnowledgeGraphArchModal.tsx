import React from 'react';
import { Database, GitBranch, Share2, Layers, Cpu, Server, CheckCircle2 } from 'lucide-react';

export const KnowledgeGraphArchModal: React.FC = () => {
  const entities = [
    { name: 'Paper', desc: 'Peer-reviewed research paper or preprint' },
    { name: 'Author', desc: 'Researcher or academic author' },
    { name: 'Organization', desc: 'University, lab, or institute' },
    { name: 'Concept', desc: 'Scientific or technical principle' },
    { name: 'Technology', desc: 'Applied device, hardware, or software' },
    { name: 'Problem', desc: 'Unresolved bottleneck or challenge' },
    { name: 'Method', desc: 'Experimental procedure or math tool' },
    { name: 'Patent', desc: 'Intellectual property filing' },
    { name: 'Domain', desc: 'Broad academic discipline' },
    { name: 'Hypothesis', desc: 'Cross-domain testable proposal' },
  ];

  const relationships = [
    { edge: 'PAPER → discusses → CONCEPT', desc: 'Extracts core domain topics' },
    { edge: 'CONCEPT → related_to → CONCEPT', desc: 'Measures semantic co-occurrence' },
    { edge: 'TECHNOLOGY → solves → PROBLEM', desc: 'Maps engineering solutions' },
    { edge: 'METHOD → used_in → DOMAIN', desc: 'Tracks technique adoption' },
    { edge: 'CONCEPT → potentially_transfers_to → DOMAIN', desc: 'Identifies underexplored bridges' },
  ];

  const externalApis = [
    'OpenAlex (Open Research Metadata)',
    'Crossref (DOI Citation Network)',
    'Semantic Scholar Academic Graph',
    'arXiv / bioRxiv / medRxiv Preprints',
    'PubMed Biomedical Literature',
    'Google Patents / USPTO DB',
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 font-mono space-y-8">
      {/* Header */}
      <div className="pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider mb-1">
          <Database className="w-4 h-4" />
          <span>FUTURE-READY SYSTEM ARCHITECTURE</span>
        </div>
        <h1 className="text-3xl font-bold text-slate-100">Knowledge Graph & API Services</h1>
        <p className="text-xs text-slate-400 mt-1">
          Architectural foundation for scaling BlindSpot Cartographer into a full-graph research engine.
        </p>
      </div>

      {/* Architecture Pipeline Flow Diagram */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
        <h2 className="text-sm font-bold text-slate-100 uppercase tracking-wider flex items-center gap-2">
          <Layers className="w-4 h-4 text-cyan-400" />
          <span>END-TO-END DATA PROCESSING PIPELINE</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2 text-center text-[10px] font-bold">
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200">User Query</div>
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300">Investigation Engine</div>
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200">Research Retrieval</div>
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-indigo-300">Document Processing</div>
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200">Semantic Analysis</div>
          <div className="p-3 rounded-xl bg-slate-950 border border-amber-500/40 text-amber-300">Knowledge Graph</div>
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-rose-300">Blindspot Verification</div>
          <div className="p-3 rounded-xl bg-slate-950 border border-emerald-500/40 text-emerald-300">Research Report</div>
        </div>
      </div>

      {/* Graph Schema Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Entities */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-3">
          <h2 className="text-sm font-bold text-slate-100 uppercase tracking-wider flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-cyan-400" />
            <span>KNOWLEDGE GRAPH ENTITIES (SCHEMA)</span>
          </h2>

          <div className="space-y-2">
            {entities.map((e, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs flex items-center justify-between">
                <span className="font-bold text-cyan-300">{e.name}</span>
                <span className="text-[11px] text-slate-400">{e.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Relationships & APIs */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-3">
            <h2 className="text-sm font-bold text-slate-100 uppercase tracking-wider flex items-center gap-2">
              <Share2 className="w-4 h-4 text-amber-400" />
              <span>GRAPH EDGE RELATIONSHIPS</span>
            </h2>

            <div className="space-y-2 text-xs">
              {relationships.map((r, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="font-bold text-amber-300 block">{r.edge}</span>
                  <span className="text-[11px] text-slate-400">{r.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-3">
            <h2 className="text-sm font-bold text-slate-100 uppercase tracking-wider flex items-center gap-2">
              <Server className="w-4 h-4 text-indigo-400" />
              <span>PLANNED RESEARCH API SERVICES</span>
            </h2>

            <div className="grid grid-cols-2 gap-2 text-xs">
              {externalApis.map((api, idx) => (
                <div key={idx} className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="truncate">{api}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
