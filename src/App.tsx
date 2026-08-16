import React, { useState, useEffect } from 'react';
import {
  Investigation,
  BlindspotCandidate,
  AdversarialVerification,
  DocumentAttachment,
  PipelineStage,
} from './types';
import {
  getSavedInvestigations,
  saveInvestigation,
  deleteInvestigation as deleteInvestigationFromStorage,
  getSavedDiscoveries,
  toggleSaveDiscovery as toggleSaveDiscoveryStorage,
  updateDiscoveryNotes,
  runInvestigationAPI,
  runAdversarialVerificationAPI,
} from './services/api';

import { Navbar } from './components/Navbar';
import { Homepage } from './components/Homepage';
import { NewInvestigation } from './components/NewInvestigation';
import { PipelineProgress } from './components/PipelineProgress';
import { ConceptMap } from './components/ConceptMap';
import { BlindspotCard } from './components/BlindspotCard';
import { BlindspotMap } from './components/BlindspotMap';
import { AdversarialModal } from './components/AdversarialModal';
import { DiscoveryDetailModal } from './components/DiscoveryDetailModal';
import { ResearchAssistant } from './components/ResearchAssistant';
import { EvidencePanel } from './components/EvidencePanel';
import { DashboardView } from './components/DashboardView';
import { HistoryView } from './components/HistoryView';
import { SavedDiscoveriesView } from './components/SavedDiscoveriesView';
import { DocumentsView } from './components/DocumentsView';
import { ReportView } from './components/ReportView';
import { KnowledgeGraphArchModal } from './components/KnowledgeGraphArchModal';
import { SettingsView } from './components/SettingsView';

import { DEMO_AGRI_AERO_INVESTIGATION, DEMO_NEURO_AI_INVESTIGATION } from './data/demoData';

import { Bot, MessageSquare } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('homepage');
  const [investigations, setInvestigations] = useState<Investigation[]>([
    DEMO_NEURO_AI_INVESTIGATION,
    DEMO_AGRI_AERO_INVESTIGATION,
  ]);
  const [savedDiscoveries, setSavedDiscoveries] = useState<BlindspotCandidate[]>([]);
  const [currentInvestigation, setCurrentInvestigation] = useState<Investigation | null>(
    DEMO_NEURO_AI_INVESTIGATION
  );

  // Analysis Pipeline state
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [pipelineStages, setPipelineStages] = useState<PipelineStage[]>([
    { id: 1, code: '01', name: 'UNDERSTANDING', description: 'Analyze Field A', status: 'idle', progress: 0 },
    { id: 2, code: '02', name: 'UNDERSTANDING', description: 'Analyze Field B', status: 'idle', progress: 0 },
    { id: 3, code: '03', name: 'CONCEPT MAPPING', description: 'Extract concepts and mechanisms', status: 'idle', progress: 0 },
    { id: 4, code: '04', name: 'CROSS-DOMAIN ANALYSIS', description: 'Compare cross-domain principles', status: 'idle', progress: 0 },
    { id: 5, code: '05', name: 'GAP DETECTION', description: 'Search for underexplored relationships', status: 'idle', progress: 0 },
    { id: 6, code: '06', name: 'EVIDENCE CHECK', description: 'Evaluate supporting evidence', status: 'idle', progress: 0 },
    { id: 7, code: '07', name: 'ADVERSARIAL VERIFICATION', description: 'Attempt to disprove blindspots', status: 'idle', progress: 0 },
    { id: 8, code: '08', name: 'HYPOTHESIS GENERATION', description: 'Formulate research hypotheses', status: 'idle', progress: 0 },
    { id: 9, code: '09', name: 'RANKING', description: 'Rank strongest opportunities', status: 'idle', progress: 0 },
  ]);
  const [currentPipelineStageIndex, setCurrentPipelineStageIndex] = useState(0);

  // Verification Modal state
  const [selectedDiscoveryForVerification, setSelectedDiscoveryForVerification] =
    useState<BlindspotCandidate | null>(null);
  const [verificationResult, setVerificationResult] = useState<AdversarialVerification | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  // Discovery Detail Modal
  const [selectedDiscoveryForDetail, setSelectedDiscoveryForDetail] =
    useState<BlindspotCandidate | null>(null);

  // Research Assistant Drawer
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  // Global Documents Library
  const [globalDocuments, setGlobalDocuments] = useState<DocumentAttachment[]>([]);

  // Initial load
  useEffect(() => {
    const loadedInvestigations = getSavedInvestigations();
    if (loadedInvestigations.length > 0) {
      // Merge saved investigations with default demo ones if not already present
      const combined = [...loadedInvestigations];
      if (!combined.some(i => i.id === DEMO_NEURO_AI_INVESTIGATION.id)) {
        combined.push(DEMO_NEURO_AI_INVESTIGATION);
      }
      if (!combined.some(i => i.id === DEMO_AGRI_AERO_INVESTIGATION.id)) {
        combined.push(DEMO_AGRI_AERO_INVESTIGATION);
      }
      setInvestigations(combined);
      setCurrentInvestigation(combined[0]);
    } else {
      setInvestigations([DEMO_NEURO_AI_INVESTIGATION, DEMO_AGRI_AERO_INVESTIGATION]);
      setCurrentInvestigation(DEMO_NEURO_AI_INVESTIGATION);
    }

    const loadedSaved = getSavedDiscoveries();
    setSavedDiscoveries(loadedSaved);
  }, []);

  // Handle running a new investigation
  const handleRunInvestigation = async (
    fieldA: string,
    fieldB: string,
    problemOrQuestion?: string,
    documents?: DocumentAttachment[]
  ) => {
    setIsAnalyzing(true);
    setCurrentPipelineStageIndex(0);
    setActiveTab('pipeline');

    // Simulate stage progress sequence
    const interval = setInterval(() => {
      setCurrentPipelineStageIndex((prev) => {
        if (prev >= 8) {
          clearInterval(interval);
          return 8;
        }
        return prev + 1;
      });
    }, 600);

    try {
      const docContext = (documents || [])
        .map((d) => `Document: ${d.fileName}\n${d.extractedText}`)
        .join('\n\n');

      const result = await runInvestigationAPI(fieldA, fieldB, problemOrQuestion, docContext);

      clearInterval(interval);

      const newInv: Investigation = {
        id: `inv-${Date.now()}`,
        title: `${fieldA} × ${fieldB} Discovery`,
        fieldA,
        fieldB,
        problemOrQuestion,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        domainAAnalysis: result.domainAAnalysis || DEMO_AGRI_AERO_INVESTIGATION.domainAAnalysis,
        domainBAnalysis: result.domainBAnalysis || DEMO_AGRI_AERO_INVESTIGATION.domainBAnalysis,
        conceptMap: result.conceptMap || DEMO_AGRI_AERO_INVESTIGATION.conceptMap,
        discoveries: result.discoveries || DEMO_AGRI_AERO_INVESTIGATION.discoveries,
        documents: documents || [],
        pipelineStages: pipelineStages.map((s) => ({ ...s, status: 'completed', progress: 100 })),
      };

      saveInvestigation(newInv);
      setInvestigations(getSavedInvestigations());
      setCurrentInvestigation(newInv);
      setIsAnalyzing(false);
      setActiveTab('blindspot-map');
    } catch (err) {
      console.error('Investigation error:', err);
      clearInterval(interval);
      setIsAnalyzing(false);
      setActiveTab('blindspot-map');
    }
  };

  // Run Adversarial Verification
  const handleRunVerification = async (discovery: BlindspotCandidate) => {
    setSelectedDiscoveryForVerification(discovery);
    setIsVerifying(true);
    setVerificationResult(null);

    try {
      const fieldA = currentInvestigation?.fieldA || 'Domain A';
      const fieldB = currentInvestigation?.fieldB || 'Domain B';
      const result = await runAdversarialVerificationAPI(discovery, fieldA, fieldB);
      setVerificationResult(result);

      // Attach verification back to discovery in state
      if (currentInvestigation) {
        const updatedDiscoveries = (currentInvestigation.discoveries || []).map((d) =>
          d.id === discovery.id ? { ...d, verification: result } : d
        );
        const updatedInv = { ...currentInvestigation, discoveries: updatedDiscoveries };
        saveInvestigation(updatedInv);
        setCurrentInvestigation(updatedInv);
      }
    } catch (err) {
      console.error('Verification failed:', err);
    } finally {
      setIsVerifying(false);
    }
  };

  // Toggle saving discovery
  const handleToggleSaveDiscovery = (discovery: BlindspotCandidate, notes?: string) => {
    toggleSaveDiscoveryStorage(discovery, notes);
    setSavedDiscoveries(getSavedDiscoveries());
  };

  // Delete investigation
  const handleDeleteInvestigation = (id: string) => {
    deleteInvestigationFromStorage(id);
    const remaining = getSavedInvestigations();
    setInvestigations(remaining);
    if (currentInvestigation?.id === id) {
      setCurrentInvestigation(remaining[0] || null);
    }
  };

  // Rename investigation
  const handleRenameInvestigation = (id: string, newTitle: string) => {
    const list = getSavedInvestigations();
    const item = list.find((i) => i.id === id);
    if (item) {
      item.title = newTitle;
      saveInvestigation(item);
      setInvestigations(getSavedInvestigations());
      if (currentInvestigation?.id === id) {
        setCurrentInvestigation({ ...currentInvestigation, title: newTitle });
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 bg-geometric-grid text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeInvestigationTitle={currentInvestigation?.title}
        isDemo={currentInvestigation?.isDemo}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* HOMEPAGE VIEW */}
        {activeTab === 'homepage' && (
          <Homepage
            onStartInvestigation={() => setActiveTab('new-investigation')}
            onExploreDemo={() => {
              setCurrentInvestigation(DEMO_AGRI_AERO_INVESTIGATION);
              setActiveTab('blindspot-map');
            }}
            onSelectPreset={(preset) => {
              handleRunInvestigation(preset.fieldA, preset.fieldB, preset.problem);
            }}
          />
        )}

        {/* DASHBOARD VIEW */}
        {activeTab === 'dashboard' && (
          <DashboardView
            investigations={investigations}
            savedDiscoveries={savedDiscoveries}
            onOpenInvestigation={(inv) => {
              setCurrentInvestigation(inv);
              setActiveTab('blindspot-map');
            }}
            onNewInvestigation={() => setActiveTab('new-investigation')}
            onOpenSavedDiscoveries={() => setActiveTab('my-discoveries')}
          />
        )}

        {/* NEW INVESTIGATION VIEW */}
        {activeTab === 'new-investigation' && (
          <NewInvestigation
            onRunInvestigation={handleRunInvestigation}
            isLoading={isAnalyzing}
          />
        )}

        {/* PIPELINE PROGRESS VIEW */}
        {activeTab === 'pipeline' && (
          <PipelineProgress
            stages={pipelineStages}
            currentStageIndex={currentPipelineStageIndex}
            fieldA={currentInvestigation?.fieldA || 'Field A'}
            fieldB={currentInvestigation?.fieldB || 'Field B'}
          />
        )}

        {/* BLINDSPOT MAP VIEW */}
        {activeTab === 'blindspot-map' && currentInvestigation && (
          <div className="space-y-8">
            <BlindspotMap
              investigation={currentInvestigation}
              onOpenDiscovery={(disc) => setSelectedDiscoveryForDetail(disc)}
            />

            {/* Concept Map & Discoveries Stack */}
            <div className="max-w-7xl mx-auto px-4 pb-12 space-y-8">
              <ConceptMap
                data={currentInvestigation.conceptMap}
                fieldA={currentInvestigation.fieldA}
                fieldB={currentInvestigation.fieldB}
              />

              {/* Discoveries List */}
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 font-mono">
                  <h2 className="text-lg font-bold text-slate-100 uppercase tracking-wider">
                    RANKED CROSS-DOMAIN DISCOVERIES ({currentInvestigation.discoveries?.length || 0})
                  </h2>
                  <span className="text-xs text-cyan-400">Sorted by Heuristic Score</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {(currentInvestigation.discoveries || []).map((disc) => (
                    <BlindspotCard
                      key={disc.id}
                      discovery={disc}
                      onVerify={handleRunVerification}
                      onToggleSave={handleToggleSaveDiscovery}
                      onOpenDetail={(d) => setSelectedDiscoveryForDetail(d)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MY DISCOVERIES VIEW */}
        {activeTab === 'my-discoveries' && (
          <SavedDiscoveriesView
            savedDiscoveries={savedDiscoveries}
            onToggleSave={handleToggleSaveDiscovery}
            onUpdateNotes={(id, notes) => {
              updateDiscoveryNotes(id, notes);
              setSavedDiscoveries(getSavedDiscoveries());
            }}
            onVerify={handleRunVerification}
          />
        )}

        {/* RESEARCH LIBRARY VIEW */}
        {activeTab === 'research-library' && (
          <DocumentsView
            documents={globalDocuments}
            onUploadDocument={(doc) => setGlobalDocuments((prev) => [...prev, doc])}
            onRemoveDocument={(id) => setGlobalDocuments((prev) => prev.filter((d) => d.id !== id))}
          />
        )}

        {/* REPORTS VIEW */}
        {activeTab === 'reports' && (
          <ReportView investigation={currentInvestigation || DEMO_AGRI_AERO_INVESTIGATION} />
        )}

        {/* KNOWLEDGE GRAPH ARCH VIEW */}
        {activeTab === 'arch' && <KnowledgeGraphArchModal />}

        {/* SETTINGS VIEW */}
        {activeTab === 'settings' && <SettingsView />}
      </main>

      {/* Floating AI Research Assistant Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          id="toggle-research-assistant-btn"
          onClick={() => setIsAssistantOpen(!isAssistantOpen)}
          className="p-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 shadow-2xl shadow-cyan-500/30 flex items-center gap-2 font-mono font-bold text-xs transition-transform hover:scale-105 cursor-pointer"
        >
          <Bot className="w-5 h-5" />
          <span className="hidden sm:inline">RESEARCH ASSISTANT</span>
        </button>
      </div>

      {/* Modals & Drawers */}
      <AdversarialModal
        discovery={selectedDiscoveryForVerification}
        verification={verificationResult}
        isLoading={isVerifying}
        onClose={() => setSelectedDiscoveryForVerification(null)}
      />

      <DiscoveryDetailModal
        discovery={selectedDiscoveryForDetail}
        fieldA={currentInvestigation?.fieldA || 'Field A'}
        fieldB={currentInvestigation?.fieldB || 'Field B'}
        onClose={() => setSelectedDiscoveryForDetail(null)}
        onVerify={handleRunVerification}
      />

      <ResearchAssistant
        investigation={currentInvestigation || undefined}
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
      />
    </div>
  );
}
