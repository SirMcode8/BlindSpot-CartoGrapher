import React, { useState } from 'react';
import { BlindspotCandidate, ClassificationType, ClaimLabel, DiscoveryStatus } from '../types';
import { ShieldCheck, Bookmark, BookmarkCheck, AlertCircle, ArrowUpRight, ShieldAlert, Sparkles, HelpCircle, CheckCircle, AlertTriangle, Info, BookOpen, Layers, Target, Compass, XCircle } from 'lucide-react';

interface BlindspotCardProps {
  discovery: BlindspotCandidate;
  onVerify: (discovery: BlindspotCandidate) => void;
  onToggleSave: (discovery: BlindspotCandidate, notes?: string) => void;
  onOpenDetail?: (discovery: BlindspotCandidate) => void;
}

export const BlindspotCard: React.FC<BlindspotCardProps> = ({
  discovery,
  onVerify,
  onToggleSave,
  onOpenDetail,
}) => {
  const [isSaved, setIsSaved] = useState(Boolean(discovery.saved));

  const getClassificationBadge = (classification: ClassificationType) => {
    switch (classification) {
      case 'POTENTIAL_BLINDSPOT':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            🚨 POTENTIAL BLINDSPOT
          </span>
        );
      case 'UNDEREXPLORED':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            🟡 UNDEREXPLORED
          </span>
        );
      case 'WELL_EXPLORED':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            🟢 WELL EXPLORED
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-slate-800 text-slate-300 border border-slate-700 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-slate-400" />
            ⚪ INSUFFICIENT EVIDENCE
          </span>
        );
    }
  };

  const getDiscoveryStatusBadge = (status?: DiscoveryStatus) => {
    switch (status) {
      case 'ESTABLISHED_CONNECTION':
        return <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-500/20 text-blue-300 border border-blue-500/40">🔵 ESTABLISHED CONNECTION</span>;
      case 'EMERGING_CONNECTION':
        return <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">🟢 EMERGING CONNECTION</span>;
      case 'POTENTIAL_BLINDSPOT':
        return <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">🟡 POTENTIAL BLINDSPOT</span>;
      case 'SPECULATIVE':
        return <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40">🟣 SPECULATIVE</span>;
      case 'INSUFFICIENT_EVIDENCE':
        return <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40">🔴 INSUFFICIENT EVIDENCE</span>;
      default:
        return null;
    }
  };

  const renderLabel = (label: ClaimLabel) => {
    const colors: Record<ClaimLabel, string> = {
      FACT: 'bg-emerald-950 text-emerald-300 border-emerald-800',
      EVIDENCE: 'bg-blue-950 text-blue-300 border-blue-800',
      INFERENCE: 'bg-indigo-950 text-indigo-300 border-indigo-800',
      HYPOTHESIS: 'bg-purple-950 text-purple-300 border-purple-800',
      SPECULATION: 'bg-amber-950 text-amber-300 border-amber-800',
    };
    return (
      <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border uppercase ${colors[label] || colors.INFERENCE}`}>
        [{label}]
      </span>
    );
  };

  const handleSaveToggle = () => {
    const newState = !isSaved;
    setIsSaved(newState);
    onToggleSave(discovery, discovery.userNotes);
  };

  const litCoverage = discovery.score?.literatureCoverage ?? 35;
  const isLimitedLit = litCoverage < 50 || discovery.score?.literatureCoverageStatus === 'LIMITED';

  return (
    <div className="geometric-panel geometric-panel-hover geometric-corner-tl rounded-2xl p-6 shadow-xl transition-all relative overflow-hidden group space-y-5">
      
      {/* 1. Scientific Disclaimer Banner */}
      <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-500/40 flex items-start gap-2.5 text-xs font-mono text-amber-200">
        <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold uppercase tracking-wide text-amber-300 text-[11px]">
            ⚠️ AI-Generated Research Hypothesis — Not a verified scientific discovery
          </p>
          <p className="text-[11px] text-amber-200/90 leading-relaxed">
            {discovery.noveltyDisclaimer || "No directly matching evidence was identified in the literature searched by the system. This does not establish that no prior work exists."}
          </p>
        </div>
      </div>

      {/* Top Classification Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div className="flex flex-wrap items-center gap-2">
          {getClassificationBadge(discovery.classification)}
          {getDiscoveryStatusBadge(discovery.discoveryStatus)}
          <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-slate-800 text-slate-300 border border-slate-700 uppercase">
            {discovery.category.replace(/_/g, ' ')}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleSaveToggle}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
              isSaved
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
            }`}
          >
            {isSaved ? <BookmarkCheck className="w-3.5 h-3.5 text-amber-400" /> : <Bookmark className="w-3.5 h-3.5" />}
            <span>{isSaved ? 'Saved' : 'Save Discovery'}</span>
          </button>

          {onOpenDetail && (
            <button
              onClick={() => onOpenDetail(discovery)}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-100 border border-slate-700 cursor-pointer"
              title="Open Discovery Detail View"
            >
              <ArrowUpRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Discovery Title */}
      <div>
        <h3 className="text-lg font-mono font-bold text-slate-100 group-hover:text-cyan-300 transition-colors leading-snug">
          {discovery.title}
        </h3>
        <p className="text-xs text-slate-400 mt-1 font-mono">
          <span className="text-cyan-400 font-semibold">{discovery.fieldAConcept}</span>
          <span className="mx-2 text-slate-600">×</span>
          <span className="text-indigo-400 font-semibold">{discovery.fieldBConcept}</span>
        </p>
      </div>

      {/* Score Breakdown Bar */}
      <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-slate-200">BLINDSPOT SCORE</span>
            <span className="text-xl font-mono font-extrabold text-cyan-400">{discovery.score?.overallScore ?? 75}</span>
            <span className="text-xs font-mono text-slate-500">/ 100</span>
          </div>
          <span className="text-[10px] text-slate-500 font-mono hidden sm:inline">AI Heuristic Estimate</span>
        </div>

        {/* Sub-Scores Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-center text-[10px] font-mono">
          <div className="p-2 rounded bg-slate-900 border border-slate-800">
            <span className="text-slate-400 block">Novelty</span>
            <span className="text-xs font-bold text-cyan-300">{discovery.score?.novelty ?? 80}</span>
          </div>
          <div className="p-2 rounded bg-slate-900 border border-slate-800">
            <span className="text-slate-400 block">Connection</span>
            <span className="text-xs font-bold text-cyan-300">{discovery.score?.connectionStrength ?? 75}</span>
          </div>
          <div className="p-2 rounded bg-slate-900 border border-slate-800">
            <span className="text-slate-400 block">Evidence</span>
            <span className="text-xs font-bold text-cyan-300">{discovery.score?.evidenceStrength ?? 70}</span>
          </div>
          <div className="p-2 rounded bg-slate-900 border border-slate-800">
            <span className="text-slate-400 block">Transferability</span>
            <span className="text-xs font-bold text-cyan-300">{discovery.score?.transferability ?? 80}</span>
          </div>
          <div className="p-2 rounded bg-slate-900 border border-slate-800">
            <span className="text-slate-400 block">Confidence</span>
            <span className="text-xs font-bold text-cyan-300">{discovery.score?.confidence ?? 70}</span>
          </div>
          <div className="p-2 rounded bg-slate-900 border border-slate-800">
            <span className="text-slate-400 block">Lit Coverage</span>
            <span className={`text-xs font-bold ${isLimitedLit ? 'text-amber-400' : 'text-emerald-400'}`}>
              {litCoverage}%
            </span>
          </div>
        </div>

        {/* Literature Coverage Warning */}
        {isLimitedLit && (
          <div className="p-2.5 rounded bg-amber-950/30 border border-amber-800/60 flex items-center gap-2 text-[10px] font-mono text-amber-300">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>
              <strong>LIMITED LITERATURE COVERAGE:</strong> Based on a limited search set ({litCoverage}%). Additional searching recommended before treating as genuinely underexplored.
            </span>
          </div>
        )}

        <p className="text-[10px] text-slate-500 italic text-center font-mono">
          "Scores are AI heuristic estimates — not verified scientific measurements."
        </p>
      </div>

      {/* Neuro-Synthesizer Nuance Callout (If Applicable) */}
      {discovery.neuroSynthDistinction && (
        <div className="p-4 rounded-xl bg-slate-950 border border-purple-500/40 font-mono text-xs space-y-2">
          <div className="flex items-center gap-2 text-purple-300 font-bold uppercase text-[11px]">
            <Layers className="w-4 h-4 text-purple-400" />
            <span>SCIENTIFIC NUANCE: NEURO-SYNTHESIZER BOUNDARIES</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-1 text-[11px]">
            <div className="p-2.5 rounded bg-emerald-950/30 border border-emerald-800/50 space-y-1">
              <span className="text-emerald-400 font-bold block">🟢 ESTABLISHED:</span>
              <p className="text-slate-300">{discovery.neuroSynthDistinction.established}</p>
            </div>
            <div className="p-2.5 rounded bg-rose-950/30 border border-rose-800/50 space-y-1">
              <span className="text-rose-400 font-bold block">🔴 NOT ESTABLISHED:</span>
              <p className="text-slate-300">{discovery.neuroSynthDistinction.notEstablished}</p>
            </div>
            <div className="p-2.5 rounded bg-purple-950/30 border border-purple-800/50 space-y-1">
              <span className="text-purple-300 font-bold block">🟣 HYPOTHESIS:</span>
              <p className="text-slate-300">{discovery.neuroSynthDistinction.hypothesis}</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Analysis Sections */}
      <div className="space-y-3.5 text-xs font-mono">
        {/* WHY DID THE SYSTEM FIND THIS */}
        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
          <div className="flex items-center gap-1.5 text-cyan-400 font-bold uppercase mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>WHY DID THE SYSTEM FIND THIS?</span>
            {renderLabel('INFERENCE')}
          </div>
          <p className="text-slate-300 leading-relaxed">{discovery.whyFoundReasoning}</p>
        </div>

        {/* FACT / INFERENCE / HYPOTHESIS BREAKDOWN */}
        {discovery.structuredBreakdown && (
          <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
            <div className="flex items-center gap-1.5 text-slate-200 font-bold uppercase text-[11px]">
              <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
              <span>STRUCTURED EVIDENCE BREAKDOWN</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-emerald-400 font-bold block mb-1">🟢 ESTABLISHED FACTS:</span>
                <ul className="list-disc list-inside text-slate-300 space-y-0.5">
                  {discovery.structuredBreakdown.establishedFacts.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-indigo-400 font-bold block mb-1">🔵 INFERENCES:</span>
                <ul className="list-disc list-inside text-slate-300 space-y-0.5">
                  {discovery.structuredBreakdown.inferences.map((inf, i) => (
                    <li key={i}>{inf}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* STRUCTURED RESEARCH HYPOTHESIS */}
        {discovery.structuredHypothesis ? (
          <div className="p-4 rounded-xl bg-gradient-to-r from-purple-950/40 via-indigo-950/30 to-slate-950 border border-purple-500/40 space-y-2">
            <div className="flex items-center gap-1.5 text-purple-300 font-bold uppercase text-xs">
              <Target className="w-4 h-4 text-purple-400" />
              <span>RIGOROUS RESEARCH HYPOTHESIS</span>
              {renderLabel('HYPOTHESIS')}
            </div>
            <div className="space-y-1.5 text-xs text-slate-200">
              <p><strong className="text-purple-300">PROPOSITION:</strong> {discovery.structuredHypothesis.proposition}</p>
              <p><strong className="text-cyan-300">PREDICTION:</strong> {discovery.structuredHypothesis.prediction}</p>
              <p><strong className="text-rose-300">FALSIFICATION CONDITION:</strong> {discovery.structuredHypothesis.falsificationCondition}</p>
              <p><strong className="text-emerald-300">EXPERIMENTAL DIRECTION:</strong> {discovery.structuredHypothesis.experimentalDirection}</p>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-gradient-to-r from-purple-950/40 via-indigo-950/30 to-slate-950 border border-purple-500/30">
            <div className="flex items-center gap-1.5 text-purple-300 font-bold uppercase mb-1">
              <HelpCircle className="w-3.5 h-3.5 text-purple-400" />
              <span>RESEARCH HYPOTHESIS</span>
              {renderLabel('HYPOTHESIS')}
            </div>
            <p className="text-slate-100 font-medium italic leading-relaxed text-xs">
              "{discovery.researchHypothesis}"
            </p>
          </div>
        )}

        {/* WHY WE MIGHT BE WRONG (MANDATORY SECTION) */}
        <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-500/40 space-y-2">
          <div className="flex items-center gap-2 text-rose-300 font-bold uppercase text-xs">
            <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>WHY WE MIGHT BE WRONG (ADVERSARIAL SELF-SKEPTICISM)</span>
          </div>
          <ul className="space-y-1.5 text-xs text-slate-300 pl-1">
            {(discovery.whyWeMightBeWrong || [discovery.whyItMightFail]).map((reason, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-rose-400 font-bold">•</span>
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* WHY IT MIGHT WORK / FAIL */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-800/50">
            <span className="text-emerald-400 font-bold block mb-1">WHY IT MIGHT WORK</span>
            <p className="text-slate-300">{discovery.whyItMightWork}</p>
          </div>
          <div className="p-3 rounded-xl bg-rose-950/20 border border-rose-800/50">
            <span className="text-rose-400 font-bold block mb-1">WHY IT MIGHT FAIL</span>
            <p className="text-slate-300">{discovery.whyItMightFail}</p>
          </div>
        </div>

        {/* NEXT RESEARCH STEPS */}
        {discovery.nextResearchSteps && discovery.nextResearchSteps.length > 0 && (
          <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <span className="text-slate-300 font-bold block mb-1.5">PROPOSED EXPERIMENTAL STEPS</span>
            <ul className="space-y-1 text-slate-300">
              {discovery.nextResearchSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-cyan-400 font-bold">{idx + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Bottom Adversarial Verification Trigger */}
      <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
        {discovery.verification ? (
          <div className="flex flex-col gap-1 text-xs font-mono">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-300 font-bold">VERDICT:</span>
              <span className="text-cyan-300 font-bold">{discovery.verification.adversarialVerdict || discovery.verification.status}</span>
            </div>
            <p className="text-[10px] text-slate-400 truncate max-w-sm">{discovery.verification.verdictReasoning}</p>
          </div>
        ) : (
          <span className="text-[11px] text-slate-400 font-mono">Adversarial verification recommended</span>
        )}

        <button
          onClick={() => onVerify(discovery)}
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 hover:text-cyan-200 border border-slate-700 hover:border-cyan-500/40 text-xs font-mono font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
        >
          <ShieldAlert className="w-4 h-4 text-cyan-400" />
          <span>VERIFY BLINDSPOT (6-CHALLENGE CHECK)</span>
        </button>
      </div>
    </div>
  );
};

