export type ITDomain =
  | 'Cloud & FinOps'
  | 'Cybersecurity & Zero-Trust'
  | 'Legacy Modernization'
  | 'AI Governance & Data'
  | 'DevOps & Platform Engineering'
  | 'Talent & Tool Sprawl';

export type SeverityLevel = 'Critical' | 'High' | 'Moderate';

export type CompanySize = 'Startup' | 'Mid-Market' | 'Enterprise';

export interface DomainMetadata {
  name: ITDomain;
  shortName: string;
  tagline: string;
  description: string;
  benchmarkStat: string;
  iconKey:
    | 'cloud'
    | 'shield'
    | 'layers'
    | 'brain'
    | 'git-branch'
    | 'workflow';
  accentColor: 'indigo' | 'emerald' | 'amber' | 'sky' | 'rose' | 'violet';
}

export interface RoadmapPhase {
  phase: string;
  title: string;
  duration: string;
  objective: string;
  deliverables: string[];
}

export interface RecommendedTool {
  name: string;
  category: string;
  role: string;
}

export interface RoiKpi {
  metric: string;
  baseline: string;
  target: string;
  improvement: string;
}

export interface TradeOffItem {
  dimension: string;
  pros: string;
  cons: string;
  mitigation: string;
}

export interface ITSolution {
  id: string;
  slug: string;
  title: string;
  domain: ITDomain;
  severity: SeverityLevel;
  companySizes: CompanySize[];
  executiveSummary: string;
  rootCauses: string[];
  roadmap: [RoadmapPhase, RoadmapPhase, RoadmapPhase, RoadmapPhase];
  recommendedArchitecture: string;
  recommendedTools: RecommendedTool[];
  expectedRoiKpis: RoiKpi[];
  estimatedTimeline: string;
  estimatedSavingsRange: string;
  tradeOffs: TradeOffItem[];
  readinessChecklist: string[];
}

export type DiagnosticCategory =
  | 'Infrastructure & Cloud'
  | 'Security & Zero-Trust'
  | 'Delivery & DevOps'
  | 'Data & AI Readiness'
  | 'Governance & Tooling';

export interface DiagnosticOption {
  id: string;
  label: string;
  description: string;
  maturityScore: number; // 0 (worst/highest risk) to 100 (best/lowest risk)
  riskDomains: ITDomain[];
}

export interface DiagnosticQuestion {
  id: string;
  stepLabel: string;
  category: DiagnosticCategory;
  weight: number;
  prompt: string;
  contextHint: string;
  options: DiagnosticOption[];
}

export interface CategoryScore {
  category: DiagnosticCategory;
  score: number;
  status: 'Critical' | 'At Risk' | 'Stable' | 'Optimized';
}

export interface DiagnosticSummary {
  overallScore: number;
  riskTier: 'Critical Exposure' | 'Elevated Risk' | 'Managed Foundation' | 'High-Resilience Leader';
  categoryScores: CategoryScore[];
  topVulnerabilities: DiagnosticCategory[];
  recommendedSolutions: ITSolution[];
}

export interface SavedActionItem {
  solutionId: string;
  addedAt: string;
  notes: string;
  completedChecklistIndices: number[];
  priorityOverride?: SeverityLevel;
}

export interface ActionPlanWorkspace {
  organizationName: string;
  briefTitle: string;
  executiveOwner: string;
  items: SavedActionItem[];
}

export interface ConsultationFormValues {
  fullName: string;
  workEmail: string;
  companyName: string;
  companySize: CompanySize;
  primaryDomain: ITDomain;
  projectTimeline: 'Immediate (0–30 days)' | 'Quarter (1–3 months)' | 'Strategic (3–6 months)';
  objectives: string;
}

export type ConsultationFormErrors = Partial<Record<keyof ConsultationFormValues, string>>;
