import React from 'react';
import { Compass, Sparkles, ArrowRight, ShieldCheck, Cpu, GitBranch, Lightbulb, Search, BookOpen, AlertTriangle } from 'lucide-react';
import { DEMO_PRESETS } from '../data/demoData';

interface HomepageProps {
  onStartInvestigation: () => void;
  onExploreDemo: () => void;
  onSelectPreset: (preset: { fieldA: string; fieldB: string; problem?: string }) => void;
}

export const Homepage: React.FC<HomepageProps> = ({
  onStartInvestigation,
  onExploreDemo,
  onSelectPreset,
}) => {
  return (
    <div className="relative overflow-hidden text-slate-100 min-h-[calc(100vh-4rem)] flex flex-col justify-between">
      {/* Background Subtle Grid & Node Graphic Mesh */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Decorative Glow Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Main Hero Container */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16">
        {/* Top Tag Banner */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 text-xs text-cyan-300 shadow-lg shadow-cyan-500/5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span className="font-mono tracking-wider">AI-POWERED CROSS-DOMAIN DISCOVERY ENGINE</span>
          </div>
        </div>

        {/* Hero Title */}
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-mono font-extrabold tracking-tight leading-none text-slate-100">
            BLINDSPOT <br />
            <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
              CARTOGRAPHER
            </span>
          </h1>

          <p className="mt-4 text-xl sm:text-2xl font-mono text-cyan-300/90 tracking-wide font-medium">
            "Mapping the gaps in human knowledge."
          </p>

          <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Explore the boundaries between disciplines. Discover potentially overlooked connections, research gaps, and new hypotheses with AI.
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              id="hero-start-investigation"
              onClick={onStartInvestigation}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-mono font-bold text-sm tracking-wide shadow-xl shadow-cyan-500/20 hover:shadow-cyan-500/30 transition-all flex items-center justify-center gap-2 group cursor-pointer"
            >
              <Compass className="w-5 h-5 text-slate-950 group-hover:rotate-45 transition-transform duration-300" />
              <span>START INVESTIGATION</span>
              <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              id="hero-explore-demo"
              onClick={onExploreDemo}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900/90 hover:bg-slate-800/90 border border-slate-700/80 hover:border-cyan-500/40 text-slate-200 font-mono font-bold text-sm tracking-wide transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>EXPLORE DEMO</span>
            </button>
          </div>
        </div>

        {/* Visual Knowledge Map Representation */}
        <div className="mt-16 relative max-w-4xl mx-auto p-1 rounded-2xl bg-gradient-to-b from-slate-800/80 via-slate-900/50 to-slate-950 border border-slate-800 shadow-2xl">
          <div className="p-6 bg-slate-950/90 rounded-[14px] overflow-hidden relative">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800/80">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                <GitBranch className="w-4 h-4 text-cyan-400" />
                <span>KNOWLEDGE GRAPH PREVIEW: UNEXPLORED CROSS-DOMAIN BRIDGES</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
                8 CONNECTION CATEGORIES
              </span>
            </div>

            {/* Simulated Interactive Graph Visual */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center relative py-6">
              {/* Field A Node */}
              <div className="bg-slate-900/90 border border-cyan-500/30 rounded-xl p-4 shadow-lg relative">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-cyan-400 font-bold uppercase">DOMAIN A</span>
                  <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded">e.g. Agriculture</span>
                </div>
                <ul className="text-xs space-y-1.5 text-slate-300">
                  <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>Canopy Microclimate</li>
                  <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>Evapotranspiration</li>
                  <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>Stomatal Resistance</li>
                </ul>
              </div>

              {/* Central Bridge / Blindspot Highlight */}
              <div className="bg-gradient-to-b from-cyan-950/60 to-indigo-950/60 border-2 border-dashed border-amber-400/60 rounded-xl p-5 text-center relative shadow-xl shadow-amber-500/5">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-300 font-bold mb-1">
                  <AlertTriangle className="w-4 h-4 text-amber-400 animate-pulse" />
                  <span>POTENTIAL BLINDSPOT</span>
                </div>
                <p className="text-xs text-slate-200 font-medium">
                  "Aerospace Boundary Layer Fluidics × Sub-Canopy Water Loss"
                </p>
                <div className="mt-3 flex items-center justify-center gap-3 text-[10px] font-mono text-slate-400">
                  <span className="text-cyan-300 font-bold">SCORE: 84/100</span>
                  <span>•</span>
                  <span className="text-amber-300 font-bold">NOVELTY: 88</span>
                </div>
              </div>

              {/* Field B Node */}
              <div className="bg-slate-900/90 border border-indigo-500/30 rounded-xl p-4 shadow-lg relative">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-indigo-400 font-bold uppercase">DOMAIN B</span>
                  <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded">e.g. Aerospace</span>
                </div>
                <ul className="text-xs space-y-1.5 text-slate-300">
                  <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>Boundary Layer Control</li>
                  <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>Vortex Generators</li>
                  <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>Micro-Channel Fluidics</li>
                </ul>
              </div>
            </div>

            {/* Core Question Quote Banner */}
            <div className="mt-4 p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
              <p className="text-xs text-slate-400 font-mono uppercase tracking-wider mb-1">THE CORE QUESTION</p>
              <p className="text-sm font-mono text-cyan-200 italic">
                «"What potentially useful connection exists between these fields that researchers may not have explored deeply?"»
              </p>
            </div>
          </div>
        </div>

        {/* Scientific Integrity Banner */}
        <div className="mt-12 max-w-3xl mx-auto p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div className="text-xs text-slate-300">
            <span className="font-bold text-emerald-400 font-mono">SCIENTIFIC INTEGRITY & GROUNDING:</span>{' '}
            BlindSpot Cartographer strictly separates established facts from AI hypotheses. Candidate connections are evaluated via adversarial verification and evidence citations. The engine never presents speculation as scientific proof.
          </div>
        </div>

        {/* Preset Investigation Examples */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h2 className="text-lg font-mono font-bold text-slate-200 tracking-wider">
              EXPLORE FEATURED DOMAIN INTERSECTIONS
            </h2>
            <p className="text-xs text-slate-400">Click any preset pair to initiate an investigation</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {DEMO_PRESETS.map((preset, idx) => (
              <div
                key={idx}
                onClick={() => onSelectPreset(preset)}
                className="p-4 rounded-xl bg-slate-900/80 hover:bg-slate-800/90 border border-slate-800 hover:border-cyan-500/40 transition-all cursor-pointer group shadow-md"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-200">
                    <span className="text-cyan-400">{preset.fieldA}</span>
                    <span className="text-slate-500">×</span>
                    <span className="text-indigo-400">{preset.fieldB}</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                </div>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {preset.problem}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
