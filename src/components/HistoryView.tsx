import React, { useState } from 'react';
import { Investigation } from '../types';
import { Compass, Download, Trash2, Edit2, ArrowRight, Check, FileText } from 'lucide-react';

interface HistoryViewProps {
  investigations: Investigation[];
  onOpenInvestigation: (investigation: Investigation) => void;
  onDeleteInvestigation: (id: string) => void;
  onRenameInvestigation: (id: string, newTitle: string) => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  investigations,
  onOpenInvestigation,
  onDeleteInvestigation,
  onRenameInvestigation,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');

  const startRename = (inv: Investigation) => {
    setEditingId(inv.id);
    setEditTitle(inv.title);
  };

  const saveRename = (id: string) => {
    if (editTitle.trim()) {
      onRenameInvestigation(id, editTitle.trim());
    }
    setEditingId(null);
  };

  const exportInvestigationJSON = (inv: Investigation) => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(inv, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `blindspot-investigation-${inv.fieldA}-${inv.fieldB}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 font-mono space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider mb-1">
            <Compass className="w-4 h-4" />
            <span>INVESTIGATION ARCHIVE</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100">My Saved Investigations</h1>
        </div>
        <span className="text-xs text-slate-400">{investigations.length} Saved Runs</span>
      </div>

      <div className="space-y-4">
        {investigations.length > 0 ? (
          investigations.map((inv) => (
            <div
              key={inv.id}
              className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl"
            >
              <div className="flex-1 min-w-0">
                {editingId === inv.id ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="px-3 py-1 rounded bg-slate-950 border border-cyan-500 text-xs text-slate-100 font-mono"
                    />
                    <button
                      onClick={() => saveRename(inv.id)}
                      className="p-1 rounded bg-cyan-500 text-slate-950 font-bold"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-slate-100 truncate">{inv.title}</h3>
                    <button
                      onClick={() => startRename(inv)}
                      className="text-slate-500 hover:text-slate-300 p-1"
                      title="Rename"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                <p className="text-xs text-cyan-400 font-bold mt-0.5">
                  {inv.fieldA} <span className="text-slate-500">×</span> {inv.fieldB}
                </p>

                {inv.problemOrQuestion && (
                  <p className="text-xs text-slate-400 mt-1 line-clamp-1">{inv.problemOrQuestion}</p>
                )}

                <div className="flex items-center gap-4 text-[10px] text-slate-500 mt-2">
                  <span>Created: {new Date(inv.createdAt).toLocaleDateString()}</span>
                  <span>•</span>
                  <span>{inv.discoveries?.length || 0} Discoveries</span>
                  <span>•</span>
                  <span>{inv.documents?.length || 0} Documents</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => exportInvestigationJSON(inv)}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs flex items-center gap-1.5 cursor-pointer"
                  title="Export JSON"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Export</span>
                </button>

                <button
                  onClick={() => onDeleteInvestigation(inv.id)}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-rose-950 text-slate-400 hover:text-rose-400 border border-slate-700 text-xs cursor-pointer"
                  title="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onOpenInvestigation(inv)}
                  className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  <span>Open</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 text-center bg-slate-900 border border-dashed border-slate-800 rounded-2xl text-slate-500 text-xs">
            No saved investigations found.
          </div>
        )}
      </div>
    </div>
  );
};
