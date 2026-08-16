import React, { useState } from 'react';
import { Search, Compass, FileText, Upload, Trash2, HelpCircle, Sparkles, Layers } from 'lucide-react';
import { DEMO_PRESETS } from '../data/demoData';
import { DocumentAttachment } from '../types';

interface NewInvestigationProps {
  onRunInvestigation: (
    fieldA: string,
    fieldB: string,
    problemOrQuestion?: string,
    documents?: DocumentAttachment[]
  ) => void;
  isLoading: boolean;
}

export const NewInvestigation: React.FC<NewInvestigationProps> = ({
  onRunInvestigation,
  isLoading,
}) => {
  const [fieldA, setFieldA] = useState('');
  const [fieldB, setFieldB] = useState('');
  const [problemOrQuestion, setProblemOrQuestion] = useState('');
  const [documents, setDocuments] = useState<DocumentAttachment[]>([]);
  const [uploading, setUploading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fieldA.trim() || !fieldB.trim()) return;
    onRunInvestigation(fieldA.trim(), fieldB.trim(), problemOrQuestion.trim(), documents);
  };

  const handleSelectPreset = (preset: { fieldA: string; fieldB: string; problem?: string }) => {
    setFieldA(preset.fieldA);
    setFieldB(preset.fieldB);
    if (preset.problem) {
      setProblemOrQuestion(preset.problem);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        const newDoc: DocumentAttachment = {
          id: `doc-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
          fileName: file.name,
          fileSize: file.size,
          fileType: file.type || file.name.split('.').pop() || 'unknown',
          uploadDate: new Date().toISOString(),
          extractedText: text || `[Uploaded Document: ${file.name}]`,
        };
        setDocuments((prev) => [...prev, newDoc]);
        setUploading(false);
      };
      reader.readAsText(file);
    });
  };

  const handleRemoveDoc = (id: string) => {
    setDocuments((prev) => prev.filter((d) => d.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 font-bold mb-1 uppercase tracking-wider">
          <Compass className="w-4 h-4" />
          <span>RESEARCH DISCOVERY ENGINE</span>
        </div>
        <h1 className="text-3xl font-mono font-bold text-slate-100">NEW INVESTIGATION</h1>
        <p className="text-xs text-slate-400 mt-1">
          Specify two distinct domains to analyze potential knowledge gaps, transfer mechanisms, and unverified hypotheses.
        </p>
      </div>

      {/* Main Input Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* FIELD A */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/30 transition-all shadow-lg">
            <label htmlFor="fieldA-input" className="block text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider mb-2">
              FIELD A <span className="text-rose-400">*</span>
            </label>
            <input
              id="fieldA-input"
              type="text"
              required
              value={fieldA}
              onChange={(e) => setFieldA(e.target.value)}
              placeholder="e.g. Agriculture"
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700/80 text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 font-mono transition-all"
            />
            <p className="text-[11px] text-slate-400 mt-2">Primary discipline or source domain</p>
          </div>

          {/* FIELD B */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-indigo-500/30 transition-all shadow-lg">
            <label htmlFor="fieldB-input" className="block text-xs font-mono font-bold text-indigo-300 uppercase tracking-wider mb-2">
              FIELD B <span className="text-rose-400">*</span>
            </label>
            <input
              id="fieldB-input"
              type="text"
              required
              value={fieldB}
              onChange={(e) => setFieldB(e.target.value)}
              placeholder="e.g. Aerospace"
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700/80 text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500 font-mono transition-all"
            />
            <p className="text-[11px] text-slate-400 mt-2">Secondary discipline or target domain</p>
          </div>
        </div>

        {/* PROBLEM OR QUESTION */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="problem-input" className="block text-xs font-mono font-bold text-slate-200 uppercase tracking-wider">
              PROBLEM OR QUESTION <span className="text-slate-500 font-normal">(OPTIONAL)</span>
            </label>
            <span className="text-[10px] text-slate-400 font-mono">Gives targeted direction</span>
          </div>
          <textarea
            id="problem-input"
            rows={3}
            value={problemOrQuestion}
            onChange={(e) => setProblemOrQuestion(e.target.value)}
            placeholder="What problem are you trying to solve?"
            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700/80 text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 font-mono transition-all resize-none"
          />

          {/* Example Prompts */}
          <div className="mt-3">
            <p className="text-[11px] text-slate-400 font-mono mb-1.5 flex items-center gap-1">
              <HelpCircle className="w-3 h-3 text-cyan-400" />
              <span>Example questions:</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                'How can agriculture use less water?',
                'How can batteries become more efficient?',
                'How can robots navigate difficult environments?',
              ].map((ex, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setProblemOrQuestion(ex)}
                  className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-cyan-300 border border-slate-700 transition-all text-left"
                >
                  "{ex}"
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* DOCUMENT ATTACHMENTS SECTION */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider">
                ATTACH RESEARCH DOCUMENTS <span className="text-slate-500 font-normal">(PDF, TXT, CSV, DOCX)</span>
              </h3>
              <p className="text-[11px] text-slate-400">Include your own papers or notes as grounding evidence</p>
            </div>
            <label className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-cyan-300 font-mono flex items-center gap-1.5 cursor-pointer transition-all">
              <Upload className="w-3.5 h-3.5 text-cyan-400" />
              <span>Upload Document</span>
              <input
                type="file"
                multiple
                accept=".pdf,.txt,.csv,.docx"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>

          {documents.length > 0 ? (
            <div className="space-y-2 mt-3">
              {documents.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono">
                  <div className="flex items-center gap-2 truncate">
                    <FileText className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="text-slate-200 truncate">{doc.fileName}</span>
                    <span className="text-[10px] text-slate-500">({Math.round(doc.fileSize / 1024)} KB)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveDoc(doc.id)}
                    className="p-1 hover:bg-rose-950 text-slate-500 hover:text-rose-400 rounded transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4 border border-dashed border-slate-800 rounded-xl bg-slate-950/50 text-xs text-slate-500 font-mono">
              No custom documents attached yet.
            </div>
          )}
        </div>

        {/* SUBMIT BUTTON */}
        <div className="pt-2">
          <button
            id="find-blindspots-btn"
            type="submit"
            disabled={isLoading || !fieldA.trim() || !fieldB.trim()}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 text-slate-950 font-mono font-bold text-base tracking-wider shadow-xl shadow-cyan-500/20 hover:shadow-cyan-500/30 transition-all flex items-center justify-center gap-3 cursor-pointer"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                <span>ANALYZING CROSS-DOMAIN KNOWLEDGE...</span>
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                <span>FIND BLINDSPOTS</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* PRESETS LIST */}
      <div className="mt-12 pt-8 border-t border-slate-800/80">
        <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>PRESET DOMAIN COMBINATIONS</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {DEMO_PRESETS.map((p, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelectPreset(p)}
              className="p-3.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-slate-800/80 hover:border-cyan-500/40 text-left transition-all group"
            >
              <div className="font-mono text-xs font-bold text-slate-200 group-hover:text-cyan-300">
                {p.fieldA} <span className="text-slate-500">×</span> {p.fieldB}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
