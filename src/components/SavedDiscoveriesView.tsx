import React, { useState } from 'react';
import { BlindspotCandidate } from '../types';
import { BookMarked, Trash2, Edit3, Save, ShieldAlert, Sparkles, ExternalLink } from 'lucide-react';

interface SavedDiscoveriesViewProps {
  savedDiscoveries: BlindspotCandidate[];
  onToggleSave: (discovery: BlindspotCandidate) => void;
  onUpdateNotes: (discoveryId: string, notes: string) => void;
  onVerify: (discovery: BlindspotCandidate) => void;
}

export const SavedDiscoveriesView: React.FC<SavedDiscoveriesViewProps> = ({
  savedDiscoveries,
  onToggleSave,
  onUpdateNotes,
  onVerify,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [notesText, setNotesText] = useState('');

  const handleEditNotes = (disc: BlindspotCandidate) => {
    setEditingId(disc.id);
    setNotesText(disc.userNotes || '');
  };

  const handleSaveNotes = (id: string) => {
    onUpdateNotes(id, notesText);
    setEditingId(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 font-mono space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
            <BookMarked className="w-4 h-4" />
            <span>SAVED DISCOVERIES & HYPOTHESES</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100">My Discoveries</h1>
        </div>
        <span className="text-xs text-slate-400">{savedDiscoveries.length} Bookmarked</span>
      </div>

      <div className="space-y-6">
        {savedDiscoveries.length > 0 ? (
          savedDiscoveries.map((disc) => (
            <div
              key={disc.id}
              className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
                <span className="text-xs font-bold text-amber-300 uppercase px-2.5 py-0.5 rounded bg-amber-950 border border-amber-800">
                  {disc.category.replace(/_/g, ' ')}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-cyan-400 font-bold">SCORE: {disc.score?.overallScore}</span>
                  <button
                    onClick={() => onToggleSave(disc)}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-950 text-slate-400 hover:text-rose-400 border border-slate-700"
                    title="Remove from saved"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-100">{disc.title}</h3>
                <p className="text-xs text-cyan-400 mt-0.5">
                  {disc.fieldAConcept} × {disc.fieldBConcept}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-purple-500/30">
                <span className="text-[10px] text-purple-300 font-bold uppercase block mb-1">HYPOTHESIS</span>
                <p className="text-xs text-slate-200 italic">"{disc.researchHypothesis}"</p>
              </div>

              {/* Research Notes Box */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-300 uppercase flex items-center gap-1.5">
                    <Edit3 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>MY RESEARCH NOTES</span>
                  </span>

                  {editingId === disc.id ? (
                    <button
                      onClick={() => handleSaveNotes(disc.id)}
                      className="px-3 py-1 rounded bg-cyan-500 text-slate-950 font-bold text-xs flex items-center gap-1 cursor-pointer"
                    >
                      <Save className="w-3 h-3" />
                      <span>Save Notes</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => handleEditNotes(disc)}
                      className="text-xs text-cyan-400 hover:underline cursor-pointer"
                    >
                      {disc.userNotes ? 'Edit Notes' : 'Add Note'}
                    </button>
                  )}
                </div>

                {editingId === disc.id ? (
                  <textarea
                    rows={3}
                    value={notesText}
                    onChange={(e) => setNotesText(e.target.value)}
                    placeholder="e.g. Discuss with university engineering department..."
                    className="w-full p-3 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-100 font-mono focus:outline-none focus:border-cyan-500 resize-none"
                  />
                ) : (
                  <p className="text-xs text-slate-300 italic">
                    {disc.userNotes || 'No notes added yet. Click "Add Note" to annotate this discovery.'}
                  </p>
                )}
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => onVerify(disc)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                  <span>Verify Blindspot</span>
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 text-center bg-slate-900 border border-dashed border-slate-800 rounded-2xl text-slate-500 text-xs">
            No saved discoveries yet. Bookmark discoveries during investigations to view them here.
          </div>
        )}
      </div>
    </div>
  );
};
