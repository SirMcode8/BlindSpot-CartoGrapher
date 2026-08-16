import React from 'react';
import { CheckCircle2, Loader2, Compass, AlertCircle } from 'lucide-react';
import { PipelineStage } from '../types';

interface PipelineProgressProps {
  stages: PipelineStage[];
  currentStageIndex: number;
  fieldA: string;
  fieldB: string;
}

export const PipelineProgress: React.FC<PipelineProgressProps> = ({
  stages,
  currentStageIndex,
  fieldA,
  fieldB,
}) => {
  const overallProgress = Math.round(
    ((currentStageIndex + 1) / (stages.length || 9)) * 100
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Top Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl mb-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider mb-1">
              <Compass className="w-4 h-4 animate-spin text-cyan-400" style={{ animationDuration: '4s' }} />
              <span>LIVE ANALYSIS PIPELINE</span>
            </div>
            <h2 className="text-xl font-mono font-bold text-slate-100">
              Analyzing {fieldA} × {fieldB}
            </h2>
          </div>
          <div className="text-right font-mono">
            <span className="text-2xl font-bold text-cyan-400">{Math.min(100, overallProgress)}%</span>
            <p className="text-[10px] text-slate-400 uppercase">Analysis Progress</p>
          </div>
        </div>

        {/* Global Progress Bar */}
        <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 via-teal-400 to-indigo-500 rounded-full transition-all duration-300"
            style={{ width: `${Math.min(100, overallProgress)}%` }}
          />
        </div>
      </div>

      {/* Stage Cards Grid / List */}
      <div className="space-y-3">
        {stages.map((stage, idx) => {
          const isDone = idx < currentStageIndex;
          const isCurrent = idx === currentStageIndex;
          const isPending = idx > currentStageIndex;

          return (
            <div
              key={stage.id}
              className={`p-4 rounded-xl border transition-all duration-200 flex items-center justify-between ${
                isDone
                  ? 'bg-slate-900/60 border-slate-800/80 text-slate-300'
                  : isCurrent
                  ? 'bg-slate-900 border-cyan-500/50 text-slate-100 shadow-lg shadow-cyan-500/10'
                  : 'bg-slate-950/40 border-slate-900 text-slate-600'
              }`}
            >
              <div className="flex items-center gap-4">
                {/* Stage Number Code */}
                <span
                  className={`font-mono text-xs px-2.5 py-1 rounded-md font-bold ${
                    isDone
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : isCurrent
                      ? 'bg-cyan-950 text-cyan-300 border border-cyan-800'
                      : 'bg-slate-900 text-slate-600 border border-slate-800'
                  }`}
                >
                  {stage.code}
                </span>

                <div>
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider">{stage.name}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{stage.description}</p>
                </div>
              </div>

              {/* Status Indicator */}
              <div className="shrink-0 font-mono text-xs">
                {isDone && (
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    <span className="hidden sm:inline">Completed</span>
                  </span>
                )}
                {isCurrent && (
                  <span className="flex items-center gap-1.5 text-cyan-400 animate-pulse">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="hidden sm:inline">Analyzing...</span>
                  </span>
                )}
                {isPending && <span className="text-slate-600">Queued</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
