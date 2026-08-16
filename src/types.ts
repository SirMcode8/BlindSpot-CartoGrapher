/**
 * BlindSpot Cartographer Data Models
 */

export type ConnectionCategory =
  | 'ANALOGIES'
  | 'TRANSFERABLE_METHODS'
  | 'SHARED_MATHEMATICAL_STRUCTURES'
  | 'SHARED_PHYSICAL_PRINCIPLES'
  | 'TECHNOLOGY_TRANSFER'
  | 'OPTIMIZATION_TRANSFER'
  | 'UNDEREXPLORED_INTERSECTIONS'
  | 'CONTRADICTIONS';

export type ClassificationType =
  | 'WELL_EXPLORED'
  | 'UNDEREXPLORED'
  | 'POTENTIAL_BLINDSPOT'
  | 'INSUFFICIENT_EVIDENCE';

export type DiscoveryStatus =
  | 'ESTABLISHED_CONNECTION'
  | 'EMERGING_CONNECTION'
  | 'POTENTIAL_BLINDSPOT'
  | 'SPECULATIVE'
  | 'INSUFFICIENT_EVIDENCE';

export type EvidenceStrengthLabel =
  | 'DIRECTLY_SUPPORTED'
  | 'STRONGLY_RELATED'
  | 'INDIRECTLY_RELATED'
  | 'WEAK_EVIDENCE'
  | 'UNSUPPORTED';

export type ClaimLabel =
  | 'FACT'
  | 'EVIDENCE'
  | 'INFERENCE'
  | 'HYPOTHESIS'
  | 'SPECULATION';

export type VerificationStatus =
  | 'CONFIRMED_UNDEREXPLORED'
  | 'POSSIBLY_UNDEREXPLORED'
  | 'ALREADY_WELL_STUDIED'
  | 'INSUFFICIENT_EVIDENCE';

export type AdversarialVerdict =
  | 'LIKELY_UNDEREXPLORED'
  | 'POTENTIALLY_UNDEREXPLORED'
  | 'WEAK_NOVELTY_EVIDENCE'
  | 'EXISTING_RESEARCH_COVERS'
  | 'INSUFFICIENT_EVIDENCE';

export interface DomainAnalysis {
  domain: string;
  concepts: string[];
  technologies: string[];
  problems: string[];
  methods: string[];
  principles: string[];
  limitations: string[];
}

export interface ConceptNode {
  id: string;
  label: string;
  domain: string;
  category: 'concept' | 'technology' | 'method' | 'problem' | 'principle';
  description?: string;
  x?: number;
  y?: number;
}

export interface RelationshipEdge {
  id: string;
  source: string;
  target: string;
  relationship: string;
  isCrossDomain?: boolean;
  strength?: number;
}

export interface ConceptMapData {
  nodes: ConceptNode[];
  edges: RelationshipEdge[];
  bridges: {
    sourceId: string;
    targetId: string;
    bridgeConcept: string;
    description: string;
  }[];
}

export interface BlindspotScore {
  overallScore: number;
  novelty: number;
  connectionStrength: number;
  evidenceStrength: number;
  transferability: number;
  confidence: number;
  literatureCoverage: number; // 0-100 percentage
  literatureCoverageStatus?: 'LIMITED' | 'MODERATE' | 'BROAD';
}

export interface EvidenceItem {
  id: string;
  title: string;
  author: string;
  year: number | string;
  organization: string;
  sourceType: 'Journal Paper' | 'Patent' | 'Technical Report' | 'Preprint' | 'Academic Consortium';
  url?: string;
  relevance: number;
  claimSupported: string;
  label: ClaimLabel;
  evidenceStrength?: EvidenceStrengthLabel;
}

export interface AdversarialVerification {
  isVerified: boolean;
  status: VerificationStatus;
  adversarialVerdict?: AdversarialVerdict;
  literatureFoundCount: number;
  synonymsChecked: string[];
  adjacentFieldsEvaluated: string[];
  verdictReasoning: string;
  whySurvivedOrRejected: string;
  counterarguments: string[];
  verificationDate?: string;
  // 6 Adversarial Challenges
  existingWorkChallenge?: string;
  assumptionChallenge?: string;
  alternativeExplanationChallenge?: string;
  evidenceChallenge?: string;
  noveltyChallenge?: string;
  feasibilityChallenge?: string;
}

export interface StructuredHypothesis {
  proposition: string;
  prediction: string;
  falsificationCondition: string;
  requiredEvidence: string;
  experimentalDirection: string;
}

export interface StructuredBreakdown {
  establishedFacts: string[];
  inferences: string[];
  testableHypotheses: string[];
  speculations: string[];
}

export interface NeuroSynthDistinction {
  established: string;
  notEstablished: string;
  hypothesis: string;
}

export interface BlindspotCandidate {
  id: string;
  title: string;
  fieldAConcept: string;
  fieldBConcept: string;
  category: ConnectionCategory;
  classification: ClassificationType;
  discoveryStatus?: DiscoveryStatus;
  score: BlindspotScore;
  whyFoundReasoning: string;
  existingKnowledgeFieldA: string;
  existingKnowledgeFieldB: string;
  potentialMissingBridge: string;
  researchHypothesis: string;
  structuredHypothesis?: StructuredHypothesis;
  structuredBreakdown?: StructuredBreakdown;
  whyItMightWork: string;
  whyItMightFail: string;
  whyWeMightBeWrong?: string[];
  neuroSynthDistinction?: NeuroSynthDistinction;
  nextResearchSteps: string[];
  evidence: EvidenceItem[];
  verification?: AdversarialVerification;
  saved?: boolean;
  userNotes?: string;
  noveltyDisclaimer?: string;
}

export interface PipelineStage {
  id: number;
  code: string;
  name: string;
  description: string;
  status: 'idle' | 'running' | 'completed' | 'error';
  progress: number;
}

export interface DocumentAttachment {
  id: string;
  fileName: string;
  fileSize: number;
  fileType: string;
  uploadDate: string;
  extractedText: string;
  summary?: string;
}

export interface Investigation {
  id: string;
  title: string;
  fieldA: string;
  fieldB: string;
  problemOrQuestion?: string;
  createdAt: string;
  updatedAt: string;
  domainAAnalysis: DomainAnalysis;
  domainBAnalysis: DomainAnalysis;
  conceptMap: ConceptMapData;
  discoveries: BlindspotCandidate[];
  documents: DocumentAttachment[];
  pipelineStages: PipelineStage[];
  isDemo?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  groundingSources?: { title: string; url: string }[];
  suggestedPrompts?: string[];
}

export interface ResearchReport {
  investigationId: string;
  investigationQuestion: string;
  domainsAnalyzed: [string, string];
  methodologySummary: string;
  topBlindspots: BlindspotCandidate[];
  evidenceSynthesis: EvidenceItem[];
  adversarialSummary: string;
  keyCounterarguments: string[];
  suggestedResearchDirections: string[];
  scientificLimitations: string[];
  generatedAt: string;
}

export interface KnowledgeGraphEntity {
  id: string;
  name: string;
  type: 'Paper' | 'Author' | 'Organization' | 'Concept' | 'Technology' | 'Problem' | 'Method' | 'Patent' | 'Domain' | 'Hypothesis';
  metadata: Record<string, any>;
}

export interface KnowledgeGraphRelation {
  sourceId: string;
  targetId: string;
  relationType: 'discusses' | 'related_to' | 'solves' | 'used_in' | 'potentially_transfers_to';
}
