import React from 'react';
import { BlindspotCandidate } from '../types';
import { X, ArrowDown, BookOpen, ShieldCheck, AlertTriangle, Sparkles, CheckCircle2, XCircle } from 'lucide-react';
import { EvidencePanel } from './EvidencePanel';

interface DiscoveryDetailModalProps {
  discovery: BlindspotCandidate | null;
  fieldA: string;
  fieldB: string;
  onClose: () => void;
  onVerify: (discovery: BlindspotCandidate) => void;
}

export const DiscoveryDetailModal: React.FC<DiscoveryDetailModalProps> = ({
  discovery,
  fieldA,
  fieldB,
  onClose,
  onVerify,
}) => {
  if (!discovery) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl relative my-8 font-mono">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6 pb-4 border-b border-slate-800 pr-12">
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>DISCOVERY DETAIL REPORT</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-100 leading-snug">{discovery.title}</h2>
          <p className="text-xs text-slate-400 mt-1">
            Intersection: <span className="text-cyan-300">{fieldA}</span> × <span className="text-indigo-300">{fieldB}</span>
          </p>
        </div>

        {/* CONNECTION PIPELINE FLOW */}
        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 mb-6 text-center space-y-3">
          <div className="p-3 rounded-xl bg-slate-900 border border-cyan-500/30 text-xs font-bold text-cyan-300">
            FIELD A CONCEPT: {discovery.fieldAConcept}
          </div>
          <ArrowDown className="w-5 h-5 text-amber-400 mx-auto animate-bounce" />
          <div className="p-3.5 rounded-xl bg-gradient-to-r from-amber-950/60 via-slate-900 to-indigo-950/60 border-2 border-amber-500/50 text-xs font-bold text-amber-300 shadow-lg">
            POTENTIAL BRIDGE: {discovery.potentialMissingBridge}
          </div>
          <ArrowDown className="w-5 h-5 text-indigo-400 mx-auto animate-bounce" />
          <div className="p-3 rounded-xl bg-slate-900 border border-indigo-500/30 text-xs font-bold text-indigo-300">
            FIELD B CONCEPT: {discovery.fieldBConcept}
          </div>
        </div>

        {/* DETAILED SECTIONS */}
        <div className="space-y-6 text-xs">
          {/* WHAT WE KNOW */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
            <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>WHAT WE KNOW (EVIDENCE-BACKED KNOWLEDGE)</span>
            </h3>
            <div className="space-y-2 text-slate-300 leading-relaxed">
              <p><strong className="text-slate-200">Established in {fieldA}:</strong> {discovery.existingKnowledgeFieldA}</p>
              <p><strong className="text-slate-200">Established in {fieldB}:</strong> {discovery.existingKnowledgeFieldB}</p>
            </div>
          </div>

          {/* WHAT MAY BE MISSING */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
            <h3 className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-2 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>WHAT MAY BE MISSING (POTENTIAL GAP)</span>
            </h3>
            <p className="text-slate-300 leading-relaxed">{discovery.potentialMissingBridge}</p>
            <p className="text-[11px] text-slate-400 italic mt-2">
              "Limited evidence was found connecting these areas in the analyzed sources."
            </p>
          </div>

          {/* WHY IT MATTERS */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
            <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2">
              WHY IT MATTERS (POTENTIAL SIGNIFICANCE)
            </h3>
            <p className="text-slate-300 leading-relaxed">{discovery.whyFoundReasoning}</p>
          </div>

          {/* HYPOTHESIS */}
          {discovery.structuredHypothesis ? (
            <div className="p-5 rounded-xl bg-gradient-to-r from-purple-950/50 via-indigo-950/40 to-slate-950 border border-purple-500/40 space-y-2">
              <h3 className="text-xs font-bold text-purple-300 uppercase tracking-wider">
                RIGOROUS RESEARCH HYPOTHESIS
              </h3>
              <div className="space-y-1.5 text-slate-200">
                <p><strong className="text-purple-300">PROPOSITION:</strong> {discovery.structuredHypothesis.proposition}</p>
                <p><strong className="text-cyan-300">PREDICTION:</strong> {discovery.structuredHypothesis.prediction}</p>
                <p><strong className="text-rose-300">FALSIFICATION CONDITION:</strong> {discovery.structuredHypothesis.falsificationCondition}</p>
                <p><strong className="text-emerald-300">EXPERIMENTAL DIRECTION:</strong> {discovery.structuredHypothesis.experimentalDirection}</p>
              </div>
            </div>
          ) : (
            <div className="p-5 rounded-xl bg-gradient-to-r from-purple-950/50 via-indigo-950/40 to-slate-950 border border-purple-500/40">
              <h3 className="text-xs font-bold text-purple-300 uppercase tracking-wider mb-2">
                RESEARCH HYPOTHESIS
              </h3>
              <p className="text-slate-100 italic text-sm font-medium leading-relaxed">
                "{discovery.researchHypothesis}"
              </p>
            </div>
          )}

          {/* WHY WE MIGHT BE WRONG */}
          <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-500/40 space-y-2">
            <h3 className="text-xs font-bold text-rose-300 uppercase tracking-wider flex items-center gap-2">
              <XCircle className="w-4 h-4 text-rose-400" />
              <span>WHY WE MIGHT BE WRONG (ADVERSARIAL SELF-SKEPTICISM)</span>
            </h3>
            <ul className="space-y-1 text-slate-300 list-disc list-inside">
              {(discovery.whyWeMightBeWrong || [discovery.whyItMightFail]).map((reason, idx) => (
                <li key={idx}>{reason}</li>
              ))}
            </ul>
          </div>

          {/* NEXT STEPS */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2">
              NEXT RESEARCH STEPS
            </h3>
            <ol className="list-decimal list-inside space-y-1.5 text-slate-300">
              {(discovery.nextResearchSteps || []).map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>
          </div>

          {/* EVIDENCE SECTION */}
          <EvidencePanel evidence={discovery.evidence || []} />
        </div>

        {/* Footer Actions */}
        <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between">
          <button
            onClick={() => onVerify(discovery)}
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 text-xs font-bold flex items-center gap-2 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>RUN ADVERSARIAL CHECK</span>
          </button>

          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs cursor-pointer"
          >
            Close Detail
          </button>
        </div>
      </div>
    </div>
  );
};
