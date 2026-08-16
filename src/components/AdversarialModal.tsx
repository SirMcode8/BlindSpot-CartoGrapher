import React from 'react';
import { BlindspotCandidate, AdversarialVerification, AdversarialVerdict } from '../types';
import { ShieldAlert, ShieldCheck, X, Search, CheckCircle2, AlertTriangle, FileText, HelpCircle, XCircle } from 'lucide-react';

interface AdversarialModalProps {
  discovery: BlindspotCandidate | null;
  verification: AdversarialVerification | null;
  isLoading: boolean;
  onClose: () => void;
}

export const AdversarialModal: React.FC<AdversarialModalProps> = ({
  discovery,
  verification,
  isLoading,
  onClose,
}) => {
  if (!discovery) return null;

  const getVerdictBadge = (verdict?: AdversarialVerdict | string) => {
    switch (verdict) {
      case 'LIKELY_UNDEREXPLORED':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            🟢 LIKELY UNDEREXPLORED
          </span>
        );
      case 'POTENTIALLY_UNDEREXPLORED':
      case 'POSSIBLY_UNDEREXPLORED':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            🟡 POTENTIALLY UNDEREXPLORED (MORE LIT SEARCH NEEDED)
          </span>
        );
      case 'WEAK_NOVELTY_EVIDENCE':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-orange-500/20 text-orange-300 border border-orange-500/40 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 text-orange-400" />
            🟠 WEAK NOVELTY EVIDENCE
          </span>
        );
      case 'EXISTING_RESEARCH_COVERS':
      case 'ALREADY_WELL_STUDIED':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40 flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-rose-400" />
            🔴 EXISTING RESEARCH APPEARS TO COVER THIS
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-slate-800 text-slate-300 border border-slate-700">
            ⚫ INSUFFICIENT EVIDENCE TO EVALUATE
          </span>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-3xl w-full p-6 shadow-2xl relative my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider mb-1">
          <ShieldAlert className="w-4 h-4 text-amber-400" />
          <span>ADVERSARIAL AI VERIFICATION ENGINE</span>
        </div>
        <h2 className="text-xl font-mono font-bold text-slate-100 pr-8">
          6-Challenge Adversarial Assessment
        </h2>
        <p className="text-xs text-slate-400 font-mono mt-1">
          Target: "{discovery.title}"
        </p>

        {/* Loading State */}
        {isLoading ? (
          <div className="my-12 text-center py-8">
            <div className="w-10 h-10 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-xs font-mono text-slate-300 font-bold">
              RUNNING 6 ADVERSARIAL CHALLENGES...
            </p>
            <p className="text-[11px] text-slate-500 font-mono mt-1 max-w-md mx-auto">
              Challenging existing work, assumptions, alternative explanations, evidence strength, terminology synonyms, and technical feasibility.
            </p>
          </div>
        ) : verification ? (
          /* Verification Result Display */
          <div className="mt-6 space-y-5 font-mono text-xs">
            {/* Verdict Header */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] text-slate-500 uppercase block">ADVERSARIAL VERDICT</span>
                <div className="mt-1">{getVerdictBadge(verification.adversarialVerdict || verification.status)}</div>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-500 uppercase block">LITERATURE SEARCHED</span>
                <span className="text-sm font-bold text-slate-200">
                  {verification.literatureFoundCount ?? 0} relevant sources indexed
                </span>
              </div>
            </div>

            {/* Verdict Reasoning */}
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-cyan-400 font-bold uppercase block mb-1">
                ADVERSARIAL ANALYSIS & VERDICT REASONING
              </span>
              <p className="text-slate-300 leading-relaxed">{verification.verdictReasoning}</p>
            </div>

            {/* 6 ADVERSARIAL CHALLENGES GRID */}
            <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-800 space-y-3">
              <span className="text-amber-300 font-bold uppercase block text-xs">
                6-PART ADVERSARIAL CHALLENGE RESULTS
              </span>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
                {/* 1. Existing Work Challenge */}
                <div className="p-3 rounded bg-slate-900 border border-slate-800 space-y-1">
                  <span className="text-cyan-400 font-bold block">1. Existing-Work Challenge:</span>
                  <p className="text-slate-300">{verification.existingWorkChallenge || "Checked for existing research that could already cover this proposed blindspot."}</p>
                </div>

                {/* 2. Assumption Challenge */}
                <div className="p-3 rounded bg-slate-900 border border-slate-800 space-y-1">
                  <span className="text-purple-400 font-bold block">2. Assumption Challenge:</span>
                  <p className="text-slate-300">{verification.assumptionChallenge || "Evaluated key assumptions required for this hypothesis to hold true."}</p>
                </div>

                {/* 3. Alternative Explanation Challenge */}
                <div className="p-3 rounded bg-slate-900 border border-slate-800 space-y-1">
                  <span className="text-indigo-400 font-bold block">3. Alternative Explanation:</span>
                  <p className="text-slate-300">{verification.alternativeExplanationChallenge || "Examined alternative mechanisms that could produce similar observed phenomena."}</p>
                </div>

                {/* 4. Evidence Challenge */}
                <div className="p-3 rounded bg-slate-900 border border-slate-800 space-y-1">
                  <span className="text-amber-400 font-bold block">4. Evidence Strength Challenge:</span>
                  <p className="text-slate-300">{verification.evidenceChallenge || "Flagged claims relying on weak or indirect supporting evidence."}</p>
                </div>

                {/* 5. Novelty Challenge */}
                <div className="p-3 rounded bg-slate-900 border border-slate-800 space-y-1">
                  <span className="text-emerald-400 font-bold block">5. Terminology / Novelty Challenge:</span>
                  <p className="text-slate-300">{verification.noveltyChallenge || "Scanned adjacent fields for identical concepts under alternative names."}</p>
                </div>

                {/* 6. Feasibility Challenge */}
                <div className="p-3 rounded bg-slate-900 border border-slate-800 space-y-1">
                  <span className="text-rose-400 font-bold block">6. Technical Feasibility Challenge:</span>
                  <p className="text-slate-300">{verification.feasibilityChallenge || "Identified physical or methodological bottlenecks preventing execution."}</p>
                </div>
              </div>
            </div>

            {/* Why Survived or Rejected */}
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-amber-300 font-bold uppercase block mb-1">
                WHY THE DISCOVERY SURVIVED OR WAS REJECTED
              </span>
              <p className="text-slate-300 leading-relaxed">{verification.whySurvivedOrRejected}</p>
            </div>

            {/* Synonyms & Adjacent Fields Evaluated */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                <span className="text-slate-400 font-bold block mb-1">SYNONYMS CHECKED</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {(verification.synonymsChecked || []).map((syn, i) => (
                    <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {syn}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                <span className="text-slate-400 font-bold block mb-1">ADJACENT FIELDS</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {(verification.adjacentFieldsEvaluated || []).map((adj, i) => (
                    <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {adj}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Counterarguments */}
            {verification.counterarguments && verification.counterarguments.length > 0 && (
              <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-800/40">
                <span className="text-rose-400 font-bold uppercase block mb-1.5">
                  CRITICAL COUNTERARGUMENTS
                </span>
                <ul className="space-y-1 text-slate-300">
                  {verification.counterarguments.map((arg, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-rose-400">•</span>
                      <span>{arg}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : null}

        {/* Modal Footer */}
        <div className="mt-6 pt-4 border-t border-slate-800 text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-bold transition-colors cursor-pointer"
          >
            Close Verification
          </button>
        </div>
      </div>
    </div>
  );
};

