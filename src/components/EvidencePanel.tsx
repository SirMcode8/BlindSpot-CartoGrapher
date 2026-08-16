import React from 'react';
import { EvidenceItem, ClaimLabel, EvidenceStrengthLabel } from '../types';
import { BookOpen, ExternalLink, ShieldCheck, FileText, AlertCircle } from 'lucide-react';

interface EvidencePanelProps {
  evidence: EvidenceItem[];
}

export const EvidencePanel: React.FC<EvidencePanelProps> = ({ evidence }) => {
  const renderLabel = (label: ClaimLabel) => {
    const colors: Record<ClaimLabel, string> = {
      FACT: 'bg-emerald-950 text-emerald-300 border-emerald-800',
      EVIDENCE: 'bg-blue-950 text-blue-300 border-blue-800',
      INFERENCE: 'bg-indigo-950 text-indigo-300 border-indigo-800',
      HYPOTHESIS: 'bg-purple-950 text-purple-300 border-purple-800',
      SPECULATION: 'bg-amber-950 text-amber-300 border-amber-800',
    };
    return (
      <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border uppercase ${colors[label] || colors.EVIDENCE}`}>
        [{label}]
      </span>
    );
  };

  const renderStrengthBadge = (strength?: EvidenceStrengthLabel) => {
    switch (strength) {
      case 'DIRECTLY_SUPPORTED':
        return <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">🟢 DIRECTLY SUPPORTED</span>;
      case 'STRONGLY_RELATED':
        return <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-blue-500/20 text-blue-300 border border-blue-500/40">🔵 STRONGLY RELATED</span>;
      case 'INDIRECTLY_RELATED':
        return <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">🟡 INDIRECTLY RELATED</span>;
      case 'WEAK_EVIDENCE':
        return <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-orange-500/20 text-orange-300 border border-orange-500/40">🟠 WEAK/LIMITED</span>;
      case 'UNSUPPORTED':
        return <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40">🔴 UNSUPPORTED</span>;
      default:
        return <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">🟢 SUPPORTED</span>;
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl font-mono">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-cyan-400" />
          <h2 className="text-base font-mono font-bold text-slate-100 uppercase tracking-wider">
            EVIDENCE & CITATIONS PANEL
          </h2>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
          {evidence.length} SOURCES INDEXED
        </span>
      </div>

      {evidence.length > 0 ? (
        <div className="space-y-4">
          {evidence.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-cyan-500/30 transition-all text-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-bold text-[10px]">
                    {item.sourceType}
                  </span>
                  {renderLabel(item.label)}
                  {renderStrengthBadge(item.evidenceStrength)}
                </div>
                <div className="text-[10px] text-cyan-400 font-bold">
                  RELEVANCE: {item.relevance}%
                </div>
              </div>

              <h3 className="text-sm font-bold text-slate-200 leading-snug">{item.title}</h3>

              <p className="text-[11px] text-slate-400 mt-1">
                {item.author} ({item.year}) • <span className="text-slate-300">{item.organization}</span>
              </p>

              <div className="mt-3 p-2.5 rounded-lg bg-slate-900/90 border border-slate-800/80">
                <span className="text-[10px] text-slate-500 font-bold uppercase block mb-0.5">
                  CLAIM SUPPORTED
                </span>
                <p className="text-slate-300">{item.claimSupported}</p>
              </div>

              {item.url && (
                <div className="mt-2.5 text-right">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] text-cyan-400 hover:text-cyan-300 hover:underline"
                  >
                    <span>View Citation Source</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="p-6 rounded-xl bg-slate-950 border border-dashed border-slate-800 text-center text-xs text-slate-500">
          <AlertCircle className="w-5 h-5 mx-auto mb-2 text-slate-600" />
          <span>No reliable supporting source found.</span>
        </div>
      )}
    </div>
  );
};

