import { IT_SOLUTIONS } from '@/data/itSolutions';
import type {
  CategoryScore,
  DiagnosticCategory,
  DiagnosticQuestion,
  DiagnosticSummary,
  ITDomain,
  ITSolution,
} from '@/lib/types';

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'q-cloud-finops',
    stepLabel: '01 / Cloud & FinOps',
    category: 'Infrastructure & Cloud',
    weight: 0.2,
    prompt: 'How accurately can your organization attribute cloud spend and right-size compute workloads?',
    contextHint: 'Evaluates cost telemetry, Kubernetes/VM utilization, and commitment automation.',
    options: [
      {
        id: 'cloud-1',
        label: 'Ad-hoc monthly invoices, minimal tagging',
        description: 'Over 40% of cloud spend is unattributed; clusters run static oversized nodes 24/7.',
        maturityScore: 18,
        riskDomains: ['Cloud & FinOps', 'Talent & Tool Sprawl'],
      },
      {
        id: 'cloud-2',
        label: 'Basic billing dashboards, manual quarterly reviews',
        description: 'Core tags exist on new workloads, but idle environments and cross-AZ egress remain unmanaged.',
        maturityScore: 46,
        riskDomains: ['Cloud & FinOps'],
      },
      {
        id: 'cloud-3',
        label: 'Namespace showback & automated autoscaling',
        description: 'OpenCost/FinOps tooling tracks unit costs and Karpenter/VPA tune compute weekly.',
        maturityScore: 76,
        riskDomains: ['Cloud & FinOps'],
      },
      {
        id: 'cloud-4',
        label: 'Shift-left Infracost gates & real-time unit economics',
        description: 'PR-level cost diffs, automated Spot/RI treasury, and <20 min anomaly alerts are enforced.',
        maturityScore: 95,
        riskDomains: [],
      },
    ],
  },
  {
    id: 'q-security-zerotrust',
    stepLabel: '02 / Security & Zero-Trust',
    category: 'Security & Zero-Trust',
    weight: 0.22,
    prompt: 'How do engineers and production services authenticate and isolate network access?',
    contextHint: 'Evaluates VPN blast radius, credential lifecycle, and software supply-chain provenance.',
    options: [
      {
        id: 'sec-1',
        label: 'Flat corporate VPN & long-lived static credentials',
        description: 'VPN grants broad subnet access; static IAM/SSH keys and unsigned container images are common.',
        maturityScore: 15,
        riskDomains: ['Cybersecurity & Zero-Trust'],
      },
      {
        id: 'sec-2',
        label: 'SSO + MFA enforced, periodic vulnerability scans',
        description: 'Perimeter MFA is active, yet east-west pod traffic is unencrypted and CI builds lack SBOM signing.',
        maturityScore: 44,
        riskDomains: ['Cybersecurity & Zero-Trust'],
      },
      {
        id: 'sec-3',
        label: 'Identity-aware access & automated CVE admission gates',
        description: 'ZTNA protects admin portals and CI signs containers, with partial JIT secret rotation.',
        maturityScore: 74,
        riskDomains: ['Cybersecurity & Zero-Trust'],
      },
      {
        id: 'sec-4',
        label: 'Full Zero-Trust mesh, OIDC federation & SLSA provenance',
        description: 'Strict mTLS everywhere, 0 static secrets, Cosign admission enforcement, and drift alerts.',
        maturityScore: 96,
        riskDomains: [],
      },
    ],
  },
  {
    id: 'q-devops-delivery',
    stepLabel: '03 / Delivery & DevOps',
    category: 'Delivery & DevOps',
    weight: 0.18,
    prompt: 'What does your typical production release cycle and rollback experience look like?',
    contextHint: 'Evaluates DORA deployment frequency, CI speed, and progressive canary safety.',
    options: [
      {
        id: 'dev-1',
        label: 'Bi-weekly/monthly release trains with manual CAB gates',
        description: 'Long-lived branches, 40+ min flaky CI, and weekend maintenance cutovers.',
        maturityScore: 20,
        riskDomains: ['DevOps & Platform Engineering', 'Legacy Modernization'],
      },
      {
        id: 'dev-2',
        label: 'Weekly automated deploys, manual rollback scripts',
        description: 'CI runs automatically, but all-or-nothing rollouts require manual intervention on regressions.',
        maturityScore: 48,
        riskDomains: ['DevOps & Platform Engineering'],
      },
      {
        id: 'dev-3',
        label: 'Daily trunk-based deployments with feature flags',
        description: 'Teams ship independently behind flags with Golden Path CI templates and fast smoke checks.',
        maturityScore: 78,
        riskDomains: ['DevOps & Platform Engineering'],
      },
      {
        id: 'dev-4',
        label: 'On-demand progressive canary delivery with auto-rollback',
        description: 'Sub-10 min hermetic CI, Backstage self-service IDP, and SLO-driven <2 min rollbacks.',
        maturityScore: 95,
        riskDomains: [],
      },
    ],
  },
  {
    id: 'q-architecture-legacy',
    stepLabel: '04 / Core Architecture',
    category: 'Infrastructure & Cloud',
    weight: 0.14,
    prompt: 'How decoupled are your core revenue systems, databases, and batch data pipelines?',
    contextHint: 'Evaluates monolith coupling, mainframe/ETL bottlenecks, and fault isolation.',
    options: [
      {
        id: 'arch-1',
        label: 'Tightly coupled monolith & overnight batch dependencies',
        description: 'Shared relational tables block independent deploys; stale nightly ETL limits digital channels.',
        maturityScore: 22,
        riskDomains: ['Legacy Modernization'],
      },
      {
        id: 'arch-2',
        label: 'API facade over legacy core, mixed batch/event syncs',
        description: 'Edge gateway exists, but core schema changes still coordinate across multiple squads.',
        maturityScore: 50,
        riskDomains: ['Legacy Modernization'],
      },
      {
        id: 'arch-3',
        label: 'Modular domains with CDC streaming for key workloads',
        description: 'High-churn domains extracted via Strangler-Fig and Debezium/Kafka pipelines.',
        maturityScore: 79,
        riskDomains: ['Legacy Modernization'],
      },
      {
        id: 'arch-4',
        label: 'Domain-isolated services & real-time event backbone',
        description: 'Independent data ownership, contract-tested APIs, and sub-second event streaming.',
        maturityScore: 94,
        riskDomains: [],
      },
    ],
  },
  {
    id: 'q-ai-data',
    stepLabel: '05 / AI Governance & Data',
    category: 'Data & AI Readiness',
    weight: 0.14,
    prompt: 'How are LLM usage, data permissions, and enterprise AI pipelines currently governed?',
    contextHint: 'Evaluates shadow AI exposure, PII protection, and production RAG faithfulness.',
    options: [
      {
        id: 'ai-1',
        label: 'Unmonitored consumer AI tools or blanket policy bans',
        description: 'No AI gateway or DLP filtering; teams paste proprietary code/data into external chats.',
        maturityScore: 16,
        riskDomains: ['AI Governance & Data'],
      },
      {
        id: 'ai-2',
        label: 'Approved enterprise LLM seats, fragmented RAG pilots',
        description: 'Basic DPA signed, but internal RAG bots lack ACL enforcement and automated accuracy evals.',
        maturityScore: 45,
        riskDomains: ['AI Governance & Data'],
      },
      {
        id: 'ai-3',
        label: 'Central AI gateway with token quotas & PII redaction',
        description: 'Prompt routing and audit logging live; core knowledge bases sync incrementally.',
        maturityScore: 76,
        riskDomains: ['AI Governance & Data'],
      },
      {
        id: 'ai-4',
        label: 'Governed AI plane with ACL-aware RAG & CI faithfulness gates',
        description: 'Real-time Presidio DLP, ZDR endpoints, hybrid reranking, and automated RAGAS regression checks.',
        maturityScore: 96,
        riskDomains: [],
      },
    ],
  },
  {
    id: 'q-tools-talent',
    stepLabel: '06 / Tooling & Resilience',
    category: 'Governance & Tooling',
    weight: 0.12,
    prompt: 'How consolidated are your observability stack, incident runbooks, and team ownership?',
    contextHint: 'Evaluates SaaS sprawl, alert fatigue, and single-point-of-failure tribal knowledge.',
    options: [
      {
        id: 'tal-1',
        label: 'Fragmented monitoring tools, noisy alerts & hero escalations',
        description: '5+ overlapping APM/log tools, high false-positive paging, and undocumented tribal systems.',
        maturityScore: 19,
        riskDomains: ['Talent & Tool Sprawl', 'Cloud & FinOps'],
      },
      {
        id: 'tal-2',
        label: 'Primary incident hub, inconsistent wiki documentation',
        description: 'PagerDuty routes alerts, yet overlapping SaaS tools and stale Confluence pages slow MTTR.',
        maturityScore: 48,
        riskDomains: ['Talent & Tool Sprawl'],
      },
      {
        id: 'tal-3',
        label: 'OpenTelemetry standards & Git-colocated runbooks',
        description: 'Most services emit unified OTel signals with SLO burn-rate alerts and clear catalog owners.',
        maturityScore: 77,
        riskDomains: ['Talent & Tool Sprawl'],
      },
      {
        id: 'tal-4',
        label: 'Consolidated observability, executable runbooks & game-days',
        description: 'Zero single-owner critical systems, <15 min MTTD, and continuous SaaS license governance.',
        maturityScore: 95,
        riskDomains: [],
      },
    ],
  },
];

function classifyCategoryStatus(score: number): CategoryScore['status'] {
  if (score < 40) return 'Critical';
  if (score < 65) return 'At Risk';
  if (score < 85) return 'Stable';
  return 'Optimized';
}

function classifyRiskTier(score: number): DiagnosticSummary['riskTier'] {
  if (score < 40) return 'Critical Exposure';
  if (score < 65) return 'Elevated Risk';
  if (score < 85) return 'Managed Foundation';
  return 'High-Resilience Leader';
}

export function computeDiagnosticSummary(
  answers: Record<string, string>,
): DiagnosticSummary {
  let weightedTotal = 0;
  let totalWeight = 0;

  const categoryBuckets = new Map<DiagnosticCategory, { weightedSum: number; weight: number }>();
  const domainRiskScores = new Map<ITDomain, number>();

  for (const question of DIAGNOSTIC_QUESTIONS) {
    const selectedId = answers[question.id];
    const selectedOption =
      question.options.find((opt) => opt.id === selectedId) ?? question.options[0];

    weightedTotal += selectedOption.maturityScore * question.weight;
    totalWeight += question.weight;

    const existing = categoryBuckets.get(question.category) ?? { weightedSum: 0, weight: 0 };
    categoryBuckets.set(question.category, {
      weightedSum: existing.weightedSum + selectedOption.maturityScore * question.weight,
      weight: existing.weight + question.weight,
    });

    const riskIntensity = (100 - selectedOption.maturityScore) * question.weight;
    for (const domain of selectedOption.riskDomains) {
      domainRiskScores.set(domain, (domainRiskScores.get(domain) ?? 0) + riskIntensity);
    }
  }

  const overallScore = Math.round(totalWeight > 0 ? weightedTotal / totalWeight : 0);

  const categoryScores: CategoryScore[] = Array.from(categoryBuckets.entries()).map(
    ([category, bucket]) => {
      const score = Math.round(bucket.weightedSum / bucket.weight);
      return {
        category,
        score,
        status: classifyCategoryStatus(score),
      };
    },
  );

  const sortedCategories = [...categoryScores].sort((a, b) => a.score - b.score);
  const topVulnerabilities = sortedCategories.slice(0, 3).map((item) => item.category);

  const severityWeight: Record<ITSolution['severity'], number> = {
    Critical: 15,
    High: 8,
    Moderate: 3,
  };

  const rankedSolutions = [...IT_SOLUTIONS]
    .map((solution) => {
      const domainScore = domainRiskScores.get(solution.domain) ?? 2;
      const totalPriority = domainScore + severityWeight[solution.severity];
      return { solution, totalPriority };
    })
    .sort((a, b) => b.totalPriority - a.totalPriority)
    .slice(0, 3)
    .map((entry) => entry.solution);

  return {
    overallScore,
    riskTier: classifyRiskTier(overallScore),
    categoryScores,
    topVulnerabilities,
    recommendedSolutions: rankedSolutions,
  };
}
