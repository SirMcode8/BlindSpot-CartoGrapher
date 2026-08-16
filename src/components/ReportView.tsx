import React from 'react';
import { Investigation } from '../types';
import { FileText, Download, Printer, ShieldCheck, AlertCircle, Compass, Sparkles } from 'lucide-react';

interface ReportViewProps {
  investigation?: Investigation;
}

export const ReportView: React.FC<ReportViewProps> = ({ investigation }) => {
  if (!investigation) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center font-mono text-slate-500">
        No investigation selected for report generation. Start or select an investigation first.
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  const exportMarkdown = () => {
    const mdContent = `# BLINDSPOT CARTOGRAPHER RESEARCH REPORT
Investigation: ${investigation.fieldA} x ${investigation.fieldB}
Date: ${new Date(investigation.createdAt).toLocaleDateString()}

## 1. INVESTIGATION QUESTION
${investigation.problemOrQuestion || 'Cross-domain blindspot exploration.'}

## 2. DOMAINS ANALYZED
- Domain A: ${investigation.fieldA}
- Domain B: ${investigation.fieldB}

## 3. METHODOLOGY
Systematic AI cross-domain graph decomposition, concept mapping, heuristic blindspot scoring, adversarial verification, and grounding evidence synthesis.

## 4. TOP BLINDSPOTS & HYPOTHESES
${(investigation.discoveries || []).map((d, i) => `
### ${i + 1}. ${d.title} (Score: ${d.score?.overallScore}/100)
- **Classification**: ${d.classification}
- **Hypothesis**: ${d.researchHypothesis}
- **Why It Might Work**: ${d.whyItMightWork}
- **Why It Might Fail**: ${d.whyItMightFail}
`).join('\n')}

## 5. SCIENTIFIC LIMITATIONS
Blindspot Cartographer heuristics are AI-generated hypothesis proposals and do not constitute peer-reviewed proof.
`;

    const blob = new Blob([mdContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `research-report-${investigation.fieldA}-${investigation.fieldB}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 font-mono space-y-6">
      {/* Action Bar */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800 print:hidden">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider mb-1">
            <FileText className="w-4 h-4" />
            <span>EXECUTIVE RESEARCH REPORT</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100">
            {investigation.fieldA} × {investigation.fieldB}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={exportMarkdown}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4 text-cyan-400" />
            <span>Export Markdown</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Report Sheet */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-8 shadow-2xl space-y-8 print:bg-white print:text-black print:p-0 print:border-none">
        {/* Report Title */}
        <div className="text-center border-b border-slate-800 pb-6 print:border-black">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest block mb-1">
            BLINDSPOT CARTOGRAPHER SCIENTIFIC SYNTHESIS
          </span>
          <h2 className="text-2xl font-bold text-slate-100 print:text-black">
            Cross-Domain Research Opportunity Analysis
          </h2>
          <p className="text-xs text-slate-400 mt-1 print:text-gray-600">
            {investigation.fieldA} × {investigation.fieldB} • Generated {new Date(investigation.createdAt).toLocaleDateString()}
          </p>
        </div>

        {/* 1. INVESTIGATION QUESTION */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-cyan-300 uppercase tracking-wider border-b border-slate-800 pb-1">
            1. INVESTIGATION QUESTION & OBJECTIVE
          </h3>
          <p className="text-xs text-slate-200 print:text-gray-800 leading-relaxed">
            {investigation.problemOrQuestion || `Exploring unexamined overlaps between ${investigation.fieldA} and ${investigation.fieldB}.`}
          </p>
        </div>

        {/* 2. DOMAINS ANALYZED */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-cyan-300 uppercase tracking-wider border-b border-slate-800 pb-1">
            2. DOMAINS ANALYZED
          </h3>
          <div className="grid grid-cols-2 gap-4 text-xs text-slate-300 print:text-gray-800">
            <div>
              <strong className="text-slate-100 block mb-1">Domain A: {investigation.fieldA}</strong>
              <p className="text-[11px] text-slate-400">Concepts: {(investigation.domainAAnalysis?.concepts || []).slice(0, 4).join(', ')}</p>
            </div>
            <div>
              <strong className="text-slate-100 block mb-1">Domain B: {investigation.fieldB}</strong>
              <p className="text-[11px] text-slate-400">Concepts: {(investigation.domainBAnalysis?.concepts || []).slice(0, 4).join(', ')}</p>
            </div>
          </div>
        </div>

        {/* 3. METHODOLOGY */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-cyan-300 uppercase tracking-wider border-b border-slate-800 pb-1">
            3. METHODOLOGY
          </h3>
          <p className="text-xs text-slate-300 print:text-gray-800 leading-relaxed">
            Data extraction via Gemini 3 AI synthesis, cross-domain concept graph bridging, heuristic blindspot classification (0–100), adversarial disproval check, and peer-reviewed literature grounding.
          </p>
        </div>

        {/* 4. TOP BLINDSPOTS & HYPOTHESES */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-cyan-300 uppercase tracking-wider border-b border-slate-800 pb-1">
            4. TOP BLINDSPOTS & HYPOTHESES
          </h3>

          {(investigation.discoveries || []).map((disc, i) => (
            <div key={disc.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
              <div className="flex items-center justify-between font-bold">
                <span className="text-slate-100">{i + 1}. {disc.title}</span>
                <span className="text-cyan-400">Score: {disc.score?.overallScore}/100</span>
              </div>
              <p className="text-purple-300 italic">"{disc.researchHypothesis}"</p>
              <div className="text-[11px] text-slate-400 grid grid-cols-2 gap-2 mt-2">
                <div><strong>Why Work:</strong> {disc.whyItMightWork}</div>
                <div><strong>Why Fail:</strong> {disc.whyItMightFail}</div>
              </div>
            </div>
          ))}
        </div>

        {/* 5. LIMITATIONS */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
          <h3 className="font-bold text-amber-300 uppercase">
            5. SCIENTIFIC LIMITATIONS & SAFETY DISCLAIMER
          </h3>
          <p className="text-slate-400 leading-relaxed">
            This document contains AI-generated hypotheses intended for exploratory scientific inquiry. Absence of literature evidence in automated indexing is not absolute proof of novel discovery. Qualified professional domain oversight is required prior to laboratory or field experimentation.
          </p>
        </div>
      </div>
    </div>
  );
};
