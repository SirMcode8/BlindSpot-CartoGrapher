import React, { useState } from 'react';
import { ConceptMapData, ConceptNode } from '../types';
import { Network, ZoomIn, ZoomOut, RefreshCw, AlertTriangle, Info, Eye } from 'lucide-react';

interface ConceptMapProps {
  data: ConceptMapData;
  fieldA: string;
  fieldB: string;
  onSelectNode?: (node: ConceptNode) => void;
}

export const ConceptMap: React.FC<ConceptMapProps> = ({
  data,
  fieldA,
  fieldB,
  onSelectNode,
}) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [filterCrossDomainOnly, setFilterCrossDomainOnly] = useState<boolean>(false);

  const nodes = data?.nodes || [];
  const edges = data?.edges || [];
  const bridges = data?.bridges || [];

  const handleNodeClick = (node: ConceptNode) => {
    setSelectedNodeId(node.id);
    if (onSelectNode) {
      onSelectNode(node);
    }
  };

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  // Group nodes by domain
  const nodesDomainA = nodes.filter(
    (n) => n.domain.toLowerCase() === fieldA.toLowerCase() || n.domain === 'Domain A'
  );
  const nodesDomainB = nodes.filter(
    (n) => n.domain.toLowerCase() === fieldB.toLowerCase() || n.domain === 'Domain B'
  );
  const nodesCross = nodes.filter(
    (n) =>
      n.domain !== fieldA &&
      n.domain !== fieldB &&
      n.domain !== 'Domain A' &&
      n.domain !== 'Domain B'
  );

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
      {/* Top Controls Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Network className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-mono font-bold text-slate-100 uppercase tracking-wider">
              AI-GENERATED CONCEPT MAP
            </h2>
          </div>
          <p className="text-[11px] text-amber-300 font-mono mt-0.5 flex items-center gap-1">
            <AlertTriangle className="w-3 h-3 text-amber-400 shrink-0" />
            <span>Disclaimer: Does not represent the complete scientific literature.</span>
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilterCrossDomainOnly(!filterCrossDomainOnly)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 ${
              filterCrossDomainOnly
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{filterCrossDomainOnly ? 'Showing Bridges Only' : 'Show All Connections'}</span>
          </button>

          <div className="flex items-center bg-slate-950 rounded-lg border border-slate-800 p-1">
            <button
              onClick={() => setZoomLevel((z) => Math.max(0.7, z - 0.15))}
              className="p-1 text-slate-400 hover:text-cyan-300 rounded"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-[10px] font-mono px-2 text-slate-400">{Math.round(zoomLevel * 100)}%</span>
            <button
              onClick={() => setZoomLevel((z) => Math.min(1.4, z + 0.15))}
              className="p-1 text-slate-400 hover:text-cyan-300 rounded"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => setZoomLevel(1)}
              className="p-1 text-slate-400 hover:text-cyan-300 rounded ml-1"
              title="Reset Zoom"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Concept Network Stage Container */}
      <div
        className="mt-6 relative min-h-[380px] bg-slate-950/80 rounded-xl border border-slate-800/80 p-6 overflow-x-auto transition-transform duration-200"
        style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'top center' }}
      >
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b20_1px,transparent_1px),linear-gradient(to_bottom,#1e293b20_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          {/* FIELD A COLUMN */}
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-cyan-500/30">
              <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-wider">{fieldA}</span>
              <span className="text-[10px] font-mono text-slate-500">DOMAIN A</span>
            </div>
            <div className="space-y-2">
              {nodesDomainA.length > 0 ? (
                nodesDomainA.map((node) => {
                  const isSelected = node.id === selectedNodeId;
                  return (
                    <div
                      key={node.id}
                      onClick={() => handleNodeClick(node)}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-cyan-950/80 border-cyan-400 text-cyan-200 shadow-lg shadow-cyan-500/20'
                          : 'bg-slate-900/80 hover:bg-slate-800/90 border-slate-800 text-slate-200 hover:border-cyan-500/40'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold">{node.label}</span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono uppercase">
                          {node.category}
                        </span>
                      </div>
                      {node.description && (
                        <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{node.description}</p>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="text-xs text-slate-500 font-mono italic">No concepts mapped yet.</div>
              )}
            </div>
          </div>

          {/* CROSS-DOMAIN BRIDGES / UNEXPLORED GAPS COLUMN */}
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-amber-500/40">
              <span className="font-mono text-xs font-bold text-amber-300 uppercase tracking-wider">
                CROSS-DOMAIN BRIDGES
              </span>
              <span className="text-[10px] font-mono text-amber-400 bg-amber-950 px-2 py-0.5 rounded border border-amber-800">
                GAPS
              </span>
            </div>

            <div className="space-y-3">
              {bridges.length > 0 ? (
                bridges.map((bridge, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-gradient-to-br from-amber-950/40 via-slate-900 to-indigo-950/40 border-2 border-amber-500/40 hover:border-amber-400 transition-all shadow-md text-center"
                  >
                    <span className="inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold mb-1">
                      POTENTIAL BRIDGE
                    </span>
                    <h4 className="font-mono text-xs font-bold text-slate-100">{bridge.bridgeConcept}</h4>
                    <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">{bridge.description}</p>
                  </div>
                ))
              ) : (
                <div className="p-4 rounded-xl bg-slate-900 border border-dashed border-slate-800 text-center text-xs text-slate-500 font-mono">
                  Bridges highlight when cross-domain relationships are computed.
                </div>
              )}
            </div>
          </div>

          {/* FIELD B COLUMN */}
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-indigo-500/30">
              <span className="font-mono text-xs font-bold text-indigo-400 uppercase tracking-wider">{fieldB}</span>
              <span className="text-[10px] font-mono text-slate-500">DOMAIN B</span>
            </div>
            <div className="space-y-2">
              {nodesDomainB.length > 0 ? (
                nodesDomainB.map((node) => {
                  const isSelected = node.id === selectedNodeId;
                  return (
                    <div
                      key={node.id}
                      onClick={() => handleNodeClick(node)}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-indigo-950/80 border-indigo-400 text-indigo-200 shadow-lg shadow-indigo-500/20'
                          : 'bg-slate-900/80 hover:bg-slate-800/90 border-slate-800 text-slate-200 hover:border-indigo-500/40'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold">{node.label}</span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono uppercase">
                          {node.category}
                        </span>
                      </div>
                      {node.description && (
                        <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{node.description}</p>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="text-xs text-slate-500 font-mono italic">No concepts mapped yet.</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Selected Node Details Drawer */}
      {selectedNode && (
        <div className="mt-4 p-4 rounded-xl bg-slate-950 border border-cyan-500/30 text-xs font-mono flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-cyan-400" />
              <span className="font-bold text-cyan-300">{selectedNode.label}</span>
              <span className="text-[10px] text-slate-400">({selectedNode.domain})</span>
            </div>
            <p className="text-slate-300 mt-1">{selectedNode.description || 'No additional description.'}</p>
          </div>
          <button
            onClick={() => setSelectedNodeId(null)}
            className="text-slate-500 hover:text-slate-200 text-xs"
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
};
