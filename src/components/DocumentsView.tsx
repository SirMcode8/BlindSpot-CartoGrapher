import React from 'react';
import { HardDriveUpload, FileText, Trash2, Upload, AlertCircle } from 'lucide-react';
import { DocumentAttachment } from '../types';

interface DocumentsViewProps {
  documents: DocumentAttachment[];
  onUploadDocument: (doc: DocumentAttachment) => void;
  onRemoveDocument: (id: string) => void;
}

export const DocumentsView: React.FC<DocumentsViewProps> = ({
  documents,
  onUploadDocument,
  onRemoveDocument,
}) => {
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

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
        onUploadDocument(newDoc);
      };
      reader.readAsText(file);
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 font-mono space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider mb-1">
            <HardDriveUpload className="w-4 h-4" />
            <span>RESEARCH LIBRARY</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100">Uploaded Grounding Documents</h1>
        </div>

        <label className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-2 cursor-pointer shadow-md">
          <Upload className="w-4 h-4" />
          <span>Upload Document (PDF/TXT)</span>
          <input
            type="file"
            multiple
            accept=".pdf,.txt,.csv,.docx"
            onChange={handleFileUpload}
            className="hidden"
          />
        </label>
      </div>

      <div className="space-y-4">
        {documents.length > 0 ? (
          documents.map((doc) => (
            <div
              key={doc.id}
              className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-all flex items-start justify-between gap-4 shadow-xl"
            >
              <div className="flex items-start gap-3 min-w-0">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-400 shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-100 truncate">{doc.fileName}</h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    Uploaded: {new Date(doc.uploadDate).toLocaleDateString()} • {Math.round(doc.fileSize / 1024)} KB
                  </p>
                  <p className="text-xs text-slate-300 mt-2 line-clamp-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800/80">
                    "{doc.extractedText.substring(0, 200)}..."
                  </p>
                </div>
              </div>

              <button
                onClick={() => onRemoveDocument(doc.id)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-rose-950 text-slate-400 hover:text-rose-400 border border-slate-700 text-xs shrink-0 cursor-pointer"
                title="Remove Document"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        ) : (
          <div className="p-12 text-center bg-slate-900 border border-dashed border-slate-800 rounded-2xl text-slate-500 text-xs">
            <AlertCircle className="w-6 h-6 mx-auto mb-2 text-slate-600" />
            <p>No uploaded research documents in library.</p>
            <p className="mt-1 text-[11px]">Upload papers, TXT, or CSV data to include custom evidence in investigations.</p>
          </div>
        )}
      </div>
    </div>
  );
};
