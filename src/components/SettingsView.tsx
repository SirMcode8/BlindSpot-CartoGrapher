import React, { useState } from 'react';
import { Settings, Cpu, Key, ShieldCheck, Sliders, CheckCircle2 } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const [model, setModel] = useState('gemini-3.6-flash');
  const [rigorLevel, setRigorLevel] = useState('adversarial');
  const [searchGrounding, setSearchGrounding] = useState(true);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 font-mono space-y-6">
      <div className="pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider mb-1">
          <Settings className="w-4 h-4" />
          <span>ENGINE CONFIGURATION</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-100">Settings & Model Control</h1>
      </div>

      <div className="space-y-6">
        {/* Model Selection */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-200 uppercase">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span>PRIMARY GEMINI AI MODEL</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div
              onClick={() => setModel('gemini-3.6-flash')}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                model === 'gemini-3.6-flash'
                  ? 'bg-cyan-950/60 border-cyan-400 text-slate-100 shadow-lg shadow-cyan-500/10'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between font-bold mb-1">
                <span className="text-cyan-300">gemini-3.6-flash</span>
                {model === 'gemini-3.6-flash' && <CheckCircle2 className="w-4 h-4 text-cyan-400" />}
              </div>
              <p className="text-[11px] text-slate-400">High-speed structured cross-domain synthesis and graph extraction.</p>
            </div>

            <div
              onClick={() => setModel('gemini-3.1-pro-preview')}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                model === 'gemini-3.1-pro-preview'
                  ? 'bg-indigo-950/60 border-indigo-400 text-slate-100 shadow-lg shadow-indigo-500/10'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between font-bold mb-1">
                <span className="text-indigo-300">gemini-3.1-pro-preview</span>
                {model === 'gemini-3.1-pro-preview' && <CheckCircle2 className="w-4 h-4 text-indigo-400" />}
              </div>
              <p className="text-[11px] text-slate-400">Deep STEM reasoning model with high thinking capability.</p>
            </div>
          </div>
        </div>

        {/* Scientific Rigor Level */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-200 uppercase">
            <Sliders className="w-4 h-4 text-amber-400" />
            <span>SCIENTIFIC RIGOR & ADVERSARIAL FILTER</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            {[
              { id: 'novelty', label: 'Novelty First', desc: 'Maximizes unique cross-domain suggestions.' },
              { id: 'adversarial', label: 'Adversarial Strict (Default)', desc: 'Rigorous disproval checks on all candidates.' },
              { id: 'balanced', label: 'Evidence Balanced', desc: 'Requires stronger initial citation support.' },
            ].map((r) => (
              <div
                key={r.id}
                onClick={() => setRigorLevel(r.id)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                  rigorLevel === r.id
                    ? 'bg-amber-950/50 border-amber-400 text-amber-200'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <span className="font-bold block mb-1">{r.label}</span>
                <span className="text-[10px] text-slate-400 leading-snug">{r.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* System & API Status */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-3 text-xs">
          <div className="flex items-center gap-2 font-bold text-slate-200 uppercase mb-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>SYSTEM & ENVIRONMENT STATUS</span>
          </div>

          <div className="space-y-2 text-slate-300">
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800">
              <span>Server-Side Gemini API Proxy</span>
              <span className="text-emerald-400 font-bold">Active</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800">
              <span>Google Search Grounding Tool</span>
              <span className="text-emerald-400 font-bold">Enabled</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800">
              <span>Local Prototype Storage</span>
              <span className="text-emerald-400 font-bold">localStorage Persisted</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
