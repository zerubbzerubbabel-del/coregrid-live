import type { DomainMetadata, ITDomain, ITSolution } from '@/lib/types';

export const IT_DOMAINS: DomainMetadata[] = [
  {
    name: 'Cloud & FinOps',
    shortName: 'Cloud & FinOps',
    tagline: 'Unit economics, Kubernetes right-sizing & multi-cloud governance',
    description:
      'Eliminate unallocated cloud spend, idle compute clusters, and unpredictable egress bills with automated FinOps guardrails and workload placement.',
    benchmarkStat: '32% avg. cloud waste recovered',
    iconKey: 'cloud',
    accentColor: 'indigo',
  },
  {
    name: 'Cybersecurity & Zero-Trust',
    shortName: 'Cybersecurity',
    tagline: 'Identity-first perimeters, micro-segmentation & posture automation',
    description:
      'Replace brittle VPNs and implicit network trust with continuous cryptographic verification, least-privilege IAM, and automated threat containment.',
    benchmarkStat: '68% faster lateral-movement containment',
    iconKey: 'shield',
    accentColor: 'emerald',
  },
  {
    name: 'Legacy Modernization',
    shortName: 'Modernization',
    tagline: 'Strangler-fig decomposition, event-driven APIs & mainframe offload',
    description:
      'De-risk decades-old monoliths and tightly coupled databases through incremental domain boundaries, CDC pipelines, and zero-downtime cutovers.',
    benchmarkStat: '4.1x faster feature delivery',
    iconKey: 'layers',
    accentColor: 'amber',
  },
  {
    name: 'AI Governance & Data',
    shortName: 'AI & Data',
    tagline: 'Enterprise LLM gateways, RAG lineage & semantic data contracts',
    description:
      'Control shadow AI adoption, prevent PII leakage, and build auditable data pipelines that support compliant enterprise AI workloads.',
    benchmarkStat: '94% reduction in unmonitored AI prompts',
    iconKey: 'brain',
    accentColor: 'violet',
  },
  {
    name: 'DevOps & Platform Engineering',
    shortName: 'Platform Eng.',
    tagline: 'Internal developer portals, golden paths & progressive delivery',
    description:
      'Reduce cognitive load and deployment bottlenecks with standardized paved roads, ephemeral environments, and automated canary rollbacks.',
    benchmarkStat: '78% lower change-failure rate',
    iconKey: 'git-branch',
    accentColor: 'sky',
  },
  {
    name: 'Talent & Tool Sprawl',
    shortName: 'Tool Consolidation',
    tagline: 'SaaS rationalization, observability unification & SRE enablement',
    description:
      'Collapse fragmented monitoring, ticketing, and SaaS stacks into an integrated operational plane while upskilling teams around clear ownership.',
    benchmarkStat: '41% reduction in licensing overlap',
    iconKey: 'workflow',
    accentColor: 'rose',
  },
];

export const HERO_BENCHMARKS = [
  {
    label: 'Avg. Enterprise Downtime Cost',
    value: '$9,200 / min',
    context: 'Across Tier-1 customer-facing workloads',
  },
  {
    label: 'Unallocated Cloud Spend',
    value: '31.4%',
    context: 'Idle compute, over-provisioned K8s & orphan storage',
  },
  {
    label: 'Shadow AI & SaaS Exposure',
    value: '64%',
    context: 'Orgs lacking centralized LLM & egress telemetry',
  },
  {
    label: 'Platform Engineering ROI',
    value: '3.6x',
    context: 'Median 18-month payback on golden-path IDP adoption',
  },
];

export const FEATURED_CASE_STUDY = {
  clientProfile: 'Global FinTech Clearing Platform — 1,400 Engineers, $4.2B Daily Volume',
  title: 'Zero-Trust Cloud & Platform Transformation Without Halting Clearing Operations',
  summary:
    'Facing 18-day release cycles, $14.8M/yr in unattributed AWS/GCP spend, and audit findings around flat VPC networking, the client executed a 24-week CoreGrid-aligned remediation program.',
  before: [
    'Monolithic release train requiring 4-hour weekend maintenance windows',
    '42% Kubernetes cluster utilization with zero team-level FinOps chargeback',
    'Shared bastion hosts and static IAM keys across 90+ production accounts',
    '14 overlapping observability and incident tools causing 52-minute MTTR',
  ],
  after: [
    'Automated canary pipelines shipping 38+ deployments/day with zero downtime',
    '74% effective compute utilization and automated Karpenter spot/RI orchestration',
    'Short-lived OIDC workload identities & SPIFFE mTLS mesh across every service',
    'Unified OpenTelemetry lakehouse cutting MTTR to 11 minutes (-79%)',
  ],
  kpis: [
    { label: 'Annual Cloud Savings', value: '$4.9M / yr', delta: '-33% spend' },
    { label: 'Deployment Frequency', value: '38 / day', delta: '+1,100%' },
    { label: 'Mean Time to Recovery', value: '11 min', delta: '-79% MTTR' },
    { label: 'Audit Findings Open', value: '0 Critical', delta: '100% SOC2/PCI' },
  ],
};

export const IT_SOLUTIONS: ITSolution[] = [
  {
    id: 'CG-FIN-01',
    slug: 'uncontrolled-multi-cloud-spend-and-kubernetes-overprovisioning',
    title: 'Uncontrolled Multi-Cloud Spend & Kubernetes Overprovisioning',
    domain: 'Cloud & FinOps',
    severity: 'Critical',
    companySizes: ['Mid-Market', 'Enterprise'],
    estimatedTimeline: '12–16 Weeks',
    estimatedSavingsRange: '28%–38% annual cloud reduction',
    executiveSummary:
      'Rapid cloud adoption without unit-cost telemetry leads to zombie clusters, oversized node groups, and unattributed cross-AZ data transfer fees. Implementing automated Kubernetes right-sizing, commitment orchestration, and real-time showback aligns engineering velocity with margin discipline.',
    rootCauses: [
      'Static CPU/memory requests copied across Helm charts with 3x–5x safety buffers.',
      'Zero mandatory tagging enforcement at Terraform/IaC admission time.',
      'On-demand compute usage exceeding 75% due to fragmented account purchasing.',
      'Absence of engineering team-level unit economics (cost per transaction or tenant).',
    ],
    roadmap: [
      {
        phase: 'Phase 01',
        title: 'Telemetry & Cost Attribution Baseline',
        duration: 'Weeks 1–3',
        objective: 'Achieve 95%+ spend visibility across AWS, GCP, and Kubernetes namespaces.',
        deliverables: [
          'Deploy OpenCost/Kubecost collectors mapped to business unit labels.',
          'Enforce OPA/Kyverno policy-as-code requiring owner, env, and cost-center tags.',
          'Audit top 20 cross-AZ egress and orphan EBS/snapshot cost drivers.',
        ],
      },
      {
        phase: 'Phase 02',
        title: 'Workload Right-Sizing & Autoscaling',
        duration: 'Weeks 4–7',
        objective: 'Eliminate idle compute slack without degrading p99 latency SLOs.',
        deliverables: [
          'Replace static Cluster Autoscaler with Karpenter bin-packing and Graviton/ARM nodes.',
          'Enable Vertical Pod Autoscaler (VPA) in recommendation then auto-tune mode.',
          'Schedule non-production dev/staging clusters to hibernate outside business hours.',
        ],
      },
      {
        phase: 'Phase 03',
        title: 'Commitment & Storage Tiering Automation',
        duration: 'Weeks 8–11',
        objective: 'Capture deep commitment discounts while preserving architectural flexibility.',
        deliverables: [
          'Consolidate Savings Plans and Committed Use Discounts under central FinOps treasury.',
          'Implement S3/GCS intelligent lifecycle tiering and log retention compression.',
          'Route fault-tolerant batch and CI runners onto Spot/Preemptible pools.',
        ],
      },
      {
        phase: 'Phase 04',
        title: 'Continuous FinOps Guardrails & Unit Economics',
        duration: 'Weeks 12–16',
        objective: 'Embed cost awareness directly into pull requests and executive reporting.',
        deliverables: [
          'Integrate Infracost PR comments showing monthly delta before infrastructure merge.',
          'Publish weekly unit-cost scorecards (cost per 1k API calls) to product leads.',
          'Configure automated anomaly alerts routed to Slack/PagerDuty within 15 minutes.',
        ],
      },
    ],
    recommendedArchitecture:
      'Centralized cloud billing exports (CUR/BigQuery) + OpenCost telemetry feeding an automated FinOps lakehouse, paired with Karpenter just-in-time node provisioning and Infracost CI gates.',
    recommendedTools: [
      { name: 'Karpenter', category: 'Compute Autoscaling', role: 'Just-in-time Kubernetes node bin-packing' },
      { name: 'OpenCost / Kubecost', category: 'K8s Cost Telemetry', role: 'Namespace & pod-level cost allocation' },
      { name: 'Infracost', category: 'Shift-Left FinOps', role: 'Terraform pull-request cost diff gating' },
      { name: 'OPA Gatekeeper', category: 'Policy Engine', role: 'Mandatory resource tagging & quota enforcement' },
    ],
    expectedRoiKpis: [
      { metric: 'Cluster CPU/Memory Utilization', baseline: '24%', target: '68%', improvement: '+183% density' },
      { metric: 'Tagged & Attributed Spend', baseline: '48%', target: '97%', improvement: '+49 pts visibility' },
      { metric: 'Annual Compute & Storage Bill', baseline: '$6.4M', target: '$4.2M', improvement: '$2.2M saved/yr' },
      { metric: 'Cost Anomaly Detection Time', baseline: '28 days (invoice)', target: '< 20 min', improvement: '99% faster' },
    ],
    tradeOffs: [
      {
        dimension: 'Spot Instance Adoption',
        pros: '60%–75% compute discount for stateless and batch workloads.',
        cons: '2-minute interruption notices can cause tail latency spikes if pods lack graceful drain.',
        mitigation: 'Restrict Spot to stateless/fault-tolerant pools with PodDisruptionBudgets and multi-AZ diversification.',
      },
      {
        dimension: 'Strict IaC Tagging Gates',
        pros: 'Guarantees near-100% financial attribution across teams.',
        cons: 'Can slow emergency hotfixes if policy checks block deployments.',
        mitigation: 'Provide a break-glass tag inheritance default tied to the repository owner.',
      },
    ],
    readinessChecklist: [
      'Consolidated billing exports enabled across all production cloud accounts',
      'SLO latency baselines captured for Tier-1 Kubernetes services prior to right-sizing',
      'Service-to-business-unit ownership directory validated with engineering directors',
      'Non-production environment hibernation windows approved by QA and release leads',
    ],
  },
  {
    id: 'CG-FIN-02',
    slug: 'unpredictable-data-egress-and-observability-ingestion-costs',
    title: 'Unpredictable Data Egress & Observability Ingestion Costs',
    domain: 'Cloud & FinOps',
    severity: 'High',
    companySizes: ['Startup', 'Mid-Market', 'Enterprise'],
    estimatedTimeline: '8–12 Weeks',
    estimatedSavingsRange: '35%–52% telemetry & network spend reduction',
    executiveSummary:
      'Verbose debug logs, high-cardinality custom metrics, and chatty cross-region replication silently turn observability and network egress into a top-three cloud line item. Edge filtering, tail-based trace sampling, and local-zone routing tame costs without losing diagnostic fidelity.',
    rootCauses: [
      'Unbounded Prometheus/Datadog custom metric cardinality from user/session IDs in labels.',
      '100% trace ingestion and duplicate JSON log indexing across multi-tier pipelines.',
      'Services communicating across availability zones via public/NAT gateway endpoints.',
    ],
    roadmap: [
      {
        phase: 'Phase 01',
        title: 'Cardinality & Egress Flow Audit',
        duration: 'Weeks 1–2',
        objective: 'Pinpoint top 10 noisy metrics, log streams, and cross-AZ traffic pairs.',
        deliverables: [
          'Run VPC Flow Log analysis to map top NAT Gateway and inter-AZ transfer paths.',
          'Identify high-cardinality metric series exceeding 10k active time series.',
          'Quantify per-GB ingestion cost across logs, metrics, and APM traces.',
        ],
      },
      {
        phase: 'Phase 02',
        title: 'OpenTelemetry Edge Filtering & Sampling',
        duration: 'Weeks 3–5',
        objective: 'Drop redundant telemetry before it hits commercial SaaS ingestion endpoints.',
        deliverables: [
          'Deploy OpenTelemetry Collector gateway with Vector/FluentBit edge log deduplication.',
          'Implement tail-based sampling keeping 100% of error/slow traces and 5% of healthy 200s.',
          'Strip high-cardinality labels and PII fields at the collector pipeline.',
        ],
      },
      {
        phase: 'Phase 03',
        title: 'Topology-Aware Routing & Private Endpoints',
        duration: 'Weeks 6–8',
        objective: 'Eliminate avoidable NAT Gateway and cross-AZ data transfer charges.',
        deliverables: [
          'Enable Kubernetes Topology Aware Hints so microservices prefer in-zone replicas.',
          'Migrate S3, ECR, and DynamoDB traffic from NAT Gateways to VPC Gateway Endpoints.',
          'Front high-bandwidth static and API responses with edge CDN caching.',
        ],
      },
      {
        phase: 'Phase 04',
        title: 'Tiered Retention & Quotas',
        duration: 'Weeks 9–12',
        objective: 'Match telemetry storage tier to compliance and incident-response value.',
        deliverables: [
          'Route raw compliance/debug logs to low-cost object storage (S3/Parquet) for ad-hoc query.',
          'Set namespace ingestion budgets and automated cardinality circuit breakers.',
          'Establish quarterly telemetry hygiene reviews with SRE and product owners.',
        ],
      },
    ],
    recommendedArchitecture:
      'Decoupled OpenTelemetry Collector tier performing tail-sampling and PII redaction, routing hot alerts to APM and cold archives to Parquet/ClickHouse object storage.',
    recommendedTools: [
      { name: 'OpenTelemetry Collector', category: 'Telemetry Pipeline', role: 'Vendor-neutral routing, filtering & tail sampling' },
      { name: 'Vector', category: 'Log Router', role: 'High-throughput log normalization & deduplication' },
      { name: 'ClickHouse', category: 'Log Analytics', role: 'Low-cost columnar storage for high-volume logs' },
      { name: 'AWS/GCP VPC Endpoints', category: 'Network Routing', role: 'Zero-NAT private traffic to object storage' },
    ],
    expectedRoiKpis: [
      { metric: 'Monthly Observability Bill', baseline: '$145k / mo', target: '$74k / mo', improvement: '-49% spend' },
      { metric: 'Cross-AZ & NAT Egress Volume', baseline: '420 TB / mo', target: '165 TB / mo', improvement: '-61% transfer' },
      { metric: 'Error Trace Capture Rate', baseline: '10% (head-sampled)', target: '100% (tail-sampled)', improvement: '+10x fidelity' },
      { metric: 'P95 Log Search Latency', baseline: '8.4 s', target: '1.9 s', improvement: '4.4x faster' },
    ],
    tradeOffs: [
      {
        dimension: 'Tail-Based Trace Sampling',
        pros: 'Captures 100% of anomalies and latency outliers while cutting volume by 80%+.',
        cons: 'Requires stateful trace-ID routing in collector tier and extra RAM buffer.',
        mitigation: 'Deploy load-balancing exporter in OpenTelemetry Gateway with autoscaled collector pods.',
      },
      {
        dimension: 'Cold Object-Storage Logs',
        pros: '90% cheaper long-term retention compared to hot SaaS log indexes.',
        cons: 'Slower query warm-up for historical investigations (>30 days).',
        mitigation: 'Keep 14-day hot index for live incidents and partition Parquet files by service/date.',
      },
    ],
    readinessChecklist: [
      'Service owners aligned on critical error vs. informational log retention policies',
      'VPC Endpoint coverage audited for object storage and container registries',
      'OpenTelemetry SDKs standardized across top 10 revenue-generating services',
      'Compliance team sign-off on cold-archive audit log query SLAs',
    ],
  },
  {
    id: 'CG-SEC-01',
    slug: 'perimeter-vpn-fragility-and-excessive-lateral-movement-risk',
    title: 'Perimeter VPN Fragility & Excessive Lateral Movement Risk',
    domain: 'Cybersecurity & Zero-Trust',
    severity: 'Critical',
    companySizes: ['Mid-Market', 'Enterprise'],
    estimatedTimeline: '14–20 Weeks',
    estimatedSavingsRange: '65%–80% breach blast-radius reduction',
    executiveSummary:
      'Legacy flat corporate networks and static VPN concentrators grant overly broad network reachability once an endpoint or credential is compromised. Transitioning to Zero-Trust Network Access (ZTNA) and cryptographic workload identity eliminates implicit trust across hybrid environments.',
    rootCauses: [
      'Broad RFC1918 CIDR routing after VPN login exposing internal admin and database subnets.',
      'Long-lived static API keys, SSH keys, and shared service-account credentials.',
      'Lack of service-to-service mTLS authentication inside Kubernetes and VM clusters.',
    ],
    roadmap: [
      {
        phase: 'Phase 01',
        title: 'Identity & Blast-Radius Mapping',
        duration: 'Weeks 1–4',
        objective: 'Inventory all human, machine, and network trust paths across crown-jewel assets.',
        deliverables: [
          'Map east-west traffic flows and privilege escalation paths using graph analysis.',
          'Enforce phishing-resistant MFA (FIDO2/WebAuthn) across all IdP and cloud logins.',
          'Catalog and quarantine legacy shared accounts and static SSH bastion keys.',
        ],
      },
      {
        phase: 'Phase 02',
        title: 'ZTNA Rollout & Ephemeral Access',
        duration: 'Weeks 5–9',
        objective: 'Replace broad-network VPNs with per-application identity-aware proxies.',
        deliverables: [
          'Deploy ZTNA/IAP connectors in front of internal admin consoles, Git, and CI tools.',
          'Integrate device posture checks (EDR health, disk encryption, OS patch level) into access policy.',
          'Introduce Just-in-Time (JIT) ephemeral SSH/database access expiring after 4 hours.',
        ],
      },
      {
        phase: 'Phase 03',
        title: 'Workload Identity & Micro-Segmentation',
        duration: 'Weeks 10–15',
        objective: 'Require cryptographic mTLS identity for every service-to-service call.',
        deliverables: [
          'Roll out SPIFFE/SPIRE or service-mesh mTLS in strict mode across production namespaces.',
          'Replace static cloud keys with OIDC workload identity federation.',
          'Apply default-deny Kubernetes NetworkPolicies and VPC security group micro-segments.',
        ],
      },
      {
        phase: 'Phase 04',
        title: 'Continuous Verification & Breach Simulation',
        duration: 'Weeks 16–20',
        objective: 'Validate containment continuously through automated purple-team exercises.',
        deliverables: [
          'Run automated lateral-movement attack simulations against segmented enclaves.',
          'Stream ZTNA and mTLS policy denials into SIEM for real-time anomaly correlation.',
          'Decommission legacy VPN concentrators and legacy jump-box subnets.',
        ],
      },
    ],
    recommendedArchitecture:
      'Identity-aware access proxy (ZTNA) integrated with corporate IdP + EDR posture signals for humans, paired with SPIFFE/mTLS service mesh and OIDC federation for workloads.',
    recommendedTools: [
      { name: 'Tailscale / Cloudflare Access', category: 'ZTNA Proxy', role: 'Device-posture-verified per-app access' },
      { name: 'Cilium / Istio', category: 'Service Mesh & eBPF', role: 'L7 micro-segmentation & transparent mTLS' },
      { name: 'HashiCorp Vault / Boundary', category: 'Secrets & JIT', role: 'Dynamic short-lived DB/SSH credentials' },
      { name: 'Okta / Entra ID (FIDO2)', category: 'Identity Provider', role: 'Phishing-resistant workforce authentication' },
    ],
    expectedRoiKpis: [
      { metric: 'Exposed Internal Subnets per User', baseline: '100% VPC', target: 'App-only (0 CIDR)', improvement: '-98% attack surface' },
      { metric: 'Static Long-Lived Secrets', baseline: '1,400+ keys', target: '0 (100% dynamic)', improvement: '100% rotated' },
      { metric: 'Lateral Containment Time', baseline: '4.5 hours', target: '< 12 min', improvement: '95% faster' },
      { metric: 'VPN Support Tickets', baseline: '180 / mo', target: '22 / mo', improvement: '-88% IT toil' },
    ],
    tradeOffs: [
      {
        dimension: 'Strict Service-Mesh mTLS',
        pros: 'Cryptographic identity and encrypted east-west traffic out of the box.',
        cons: 'Adds 1–3 ms sidecar/eBPF latency and operational complexity during cert rotation.',
        mitigation: 'Use ambient/eBPF data plane (Cilium) for ultra-low latency tiers and automate cert rotation tests.',
      },
      {
        dimension: 'Just-in-Time Production Access',
        pros: 'Eliminates standing admin privileges required by SOC2/ISO27001.',
        cons: 'Adds 30-second approval friction during urgent Sev-1 incidents.',
        mitigation: 'Pre-authorize on-call PagerDuty responders for instant self-elevation with full session recording.',
      },
    ],
    readinessChecklist: [
      'Corporate Identity Provider supports OIDC/SAML and FIDO2 hardware/passkey enforcement',
      'Endpoint Detection & Response (EDR) agent deployed across 98%+ of engineering laptops',
      'Crown-jewel databases and admin portals inventoried with named owners',
      'On-call break-glass escalation procedure reviewed by InfoSec and SRE leads',
    ],
  },
  {
    id: 'CG-SEC-02',
    slug: 'software-supply-chain-vulnerabilities-and-compliance-drift',
    title: 'Software Supply Chain Vulnerabilities & Compliance Drift',
    domain: 'Cybersecurity & Zero-Trust',
    severity: 'High',
    companySizes: ['Startup', 'Mid-Market', 'Enterprise'],
    estimatedTimeline: '10–14 Weeks',
    estimatedSavingsRange: '70% faster audit prep & CVE remediation',
    executiveSummary:
      'Unverified open-source dependencies, unsigned container images, and manual cloud console changes expose enterprises to supply-chain compromise and continuous SOC2/ISO compliance drift. Automated SBOM provenance and policy-as-code admission gates close the loop from commit to runtime.',
    rootCauses: [
      'Developers pulling unvetted base images and transitive packages directly from public registries.',
      'Absence of cryptographic build provenance (SLSA) verifying CI pipeline integrity.',
      'Manual console hotfixes drifting away from Terraform state and security baselines.',
    ],
    roadmap: [
      {
        phase: 'Phase 01',
        title: 'Artifact Inventory & Private Registry Proxy',
        duration: 'Weeks 1–3',
        objective: 'Route all external dependencies through scanned, cached internal mirrors.',
        deliverables: [
          'Stand up private pull-through caches for npm, PyPI, Maven, and Docker Hub.',
          'Generate CycloneDX/SPDX SBOMs automatically on every CI build.',
          'Pin base container images to immutable SHA256 digests using minimal/distroless images.',
        ],
      },
      {
        phase: 'Phase 02',
        title: 'Build Signing & CI Attestation',
        duration: 'Weeks 4–7',
        objective: 'Ensure only CI-built, vulnerability-checked artifacts can enter production.',
        deliverables: [
          'Sign container images and SBOMs with Sigstore Cosign using keyless OIDC.',
          'Block builds containing reachable Critical CVEs with available fixes.',
          'Achieve SLSA Level 2+ provenance attestations on core release pipelines.',
        ],
      },
      {
        phase: 'Phase 03',
        title: 'Runtime Admission & Drift Detection',
        duration: 'Weeks 8–11',
        objective: 'Prevent unsigned workloads and manual cloud configuration drift.',
        deliverables: [
          'Enforce Kyverno/OPA admission controllers verifying Cosign signatures in production clusters.',
          'Run scheduled Terraform/Driftctl scans alerting on out-of-band IAM or SG edits.',
          'Eliminate human write permissions in production cloud consoles.',
        ],
      },
      {
        phase: 'Phase 04',
        title: 'Continuous Compliance Evidence Automation',
        duration: 'Weeks 12–14',
        objective: 'Replace quarterly screenshot audits with continuous cryptographic compliance.',
        deliverables: [
          'Stream admission, vulnerability SLA, and drift metrics to compliance GRC platform.',
          'Automate Dependabot/Renovate batched PRs with auto-merge for passing patch updates.',
          'Publish live supply-chain security posture dashboard for enterprise customer trust.',
        ],
      },
    ],
    recommendedArchitecture:
      'Private artifact proxy + GitHub Actions/GitLab OIDC signing (Sigstore Cosign) + SLSA provenance + Kubernetes Kyverno admission verification + continuous IaC drift detection.',
    recommendedTools: [
      { name: 'Sigstore Cosign', category: 'Artifact Signing', role: 'Keyless cryptographic container & SBOM signing' },
      { name: 'Trivy / Wiz', category: 'Vulnerability & CSPM', role: 'Reachable CVE, IaC, and runtime scanning' },
      { name: 'Kyverno', category: 'K8s Policy Engine', role: 'Admission control blocking unsigned images' },
      { name: 'Renovate', category: 'Dependency Automation', role: 'Automated grouped dependency patch PRs' },
    ],
    expectedRoiKpis: [
      { metric: 'Mean Time to Remediate Critical CVE', baseline: '34 days', target: '< 48 hours', improvement: '94% faster' },
      { metric: 'Signed Production Workloads', baseline: '12%', target: '100%', improvement: 'Full provenance' },
      { metric: 'Annual Audit Evidence Prep Hours', baseline: '920 hrs', target: '180 hrs', improvement: '-80% audit toil' },
      { metric: 'Container Image Vulnerability Surface', baseline: '140 CVEs/img', target: '6 CVEs/img', improvement: '-95% bloat' },
    ],
    tradeOffs: [
      {
        dimension: 'Hard CI CVE Build Gates',
        pros: 'Prevents known exploitable libraries from reaching production.',
        cons: 'Can block urgent feature releases if an upstream library lacks a patch.',
        mitigation: 'Gate strictly on reachable/fixable Critical CVEs and support time-boxed CISO waiver annotations.',
      },
      {
        dimension: 'Distroless Base Images',
        pros: 'Removes shells, package managers, and 90%+ OS-level CVEs.',
        cons: 'Engineers cannot exec into a shell inside running pods to debug.',
        mitigation: 'Use `kubectl debug` ephemeral sidecar containers for live incident troubleshooting.',
      },
    ],
    readinessChecklist: [
      'Central container registry supports OCI artifacts for SBOMs and signatures',
      'CI/CD runners issue OIDC tokens without static registry secrets',
      'Vulnerability SLA policy (Critical/High remediation windows) ratified by engineering',
      'Read-only production console roles defined for troubleshooting',
    ],
  },
  {
    id: 'CG-MOD-01',
    slug: 'monolithic-core-system-bottlenecks-and-coupled-databases',
    title: 'Monolithic Core System Bottlenecks & Coupled Databases',
    domain: 'Legacy Modernization',
    severity: 'Critical',
    companySizes: ['Mid-Market', 'Enterprise'],
    estimatedTimeline: '20–28 Weeks',
    estimatedSavingsRange: '3.8x faster release cadence & 60% fewer Sev-1s',
    executiveSummary:
      'Revenue-critical monoliths with shared relational schemas create deployment gridlock, cascading outages, and multi-hour regression cycles. Applying Domain-Driven Strangler-Fig decomposition with Change Data Capture (CDC) decouples bounded contexts safely without risky big-bang rewrites.',
    rootCauses: [
      'Hundreds of engineers committing to a single deployment unit with shared database tables.',
      'Direct cross-module SQL joins preventing independent scaling or schema evolution.',
      'Long-lived release branches causing merge conflicts and brittle weekend cutovers.',
    ],
    roadmap: [
      {
        phase: 'Phase 01',
        title: 'Domain Boundary & Coupling Discovery',
        duration: 'Weeks 1–5',
        objective: 'Identify high-change, high-pain bounded contexts for incremental extraction.',
        deliverables: [
          'Run EventStorming and code-churn vs. defect heatmaps across the monolith.',
          'Map table-level foreign keys and stored procedures blocking domain separation.',
          'Stand up an API gateway / edge router to intercept and route selected paths.',
        ],
      },
      {
        phase: 'Phase 02',
        title: 'Modular Monolith & Contract Seams',
        duration: 'Weeks 6–11',
        objective: 'Enforce clean internal module boundaries before splitting network hops.',
        deliverables: [
          'Introduce ArchUnit/lint rules forbidding cross-domain database queries.',
          'Wrap legacy data access behind versioned internal service interfaces.',
          'Add comprehensive golden-master contract tests around top API endpoints.',
        ],
      },
      {
        phase: 'Phase 03',
        title: 'CDC Event Sync & Strangler Extraction',
        duration: 'Weeks 12–20',
        objective: 'Extract first 2–3 high-velocity domains with zero-downtime dual-read parity.',
        deliverables: [
          'Stream legacy DB changes via Debezium CDC to Kafka for asynchronous read projections.',
          'Shadow-route production read traffic and verify 99.99% payload parity.',
          'Flip write authority behind feature flags and retire legacy tables incrementally.',
        ],
      },
      {
        phase: 'Phase 04',
        title: 'Independent Scaling & Legacy Decommission',
        duration: 'Weeks 21–28',
        objective: 'Operate extracted domains with independent CI/CD pipelines and SLOs.',
        deliverables: [
          'Grant domain teams dedicated CI/CD pipelines, autoscaling, and on-call ownership.',
          'Archive deprecated monolith endpoints and shrink core DB footprint.',
          'Document repeatable Strangler-Fig blueprint for remaining domains.',
        ],
      },
    ],
    recommendedArchitecture:
      'Edge API Gateway (Kong/Envoy) routing traffic between legacy monolith and newly extracted domain microservices, synchronized during migration via Debezium CDC + Kafka.',
    recommendedTools: [
      { name: 'Debezium + Kafka', category: 'Change Data Capture', role: 'Zero-downtime database synchronization' },
      { name: 'Kong / Envoy Gateway', category: 'Traffic Routing', role: 'Incremental path-based strangler cutover' },
      { name: 'LaunchDarkly / OpenFeature', category: 'Progressive Cutover', role: 'Shadow reads & instant rollback switches' },
      { name: 'Pact / Buf', category: 'Contract Testing', role: 'Schema & API compatibility enforcement' },
    ],
    expectedRoiKpis: [
      { metric: 'Lead Time for Changes', baseline: '19 days', target: '< 2 days', improvement: '9.5x faster' },
      { metric: 'Deployment Frequency', baseline: '2 / month', target: '45+ / week', improvement: '90x higher' },
      { metric: 'Change Failure Rate', baseline: '28%', target: '< 6%', improvement: '-79% rollbacks' },
      { metric: 'Weekend Maintenance Windows', baseline: '24 hrs / yr', target: '0 hrs / yr', improvement: 'Zero-downtime' },
    ],
    tradeOffs: [
      {
        dimension: 'Distributed Services vs. Modular Monolith',
        pros: 'Independent scaling, fault isolation, and autonomous team deployments.',
        cons: 'Introduces network latency, distributed tracing needs, and eventual consistency.',
        mitigation: 'Extract only domains with clear scaling/cadence divergence; keep tightly coupled core cohesive.',
      },
      {
        dimension: 'CDC Dual-Write Transition Period',
        pros: 'Enables safe instant rollback to monolith without losing writes.',
        cons: 'Temporary operational overhead maintaining Debezium connectors and parity checks.',
        mitigation: 'Time-box transition phases to 4 weeks per domain with automated parity dashboards.',
      },
    ],
    readinessChecklist: [
      'End-to-end distributed tracing (OpenTelemetry) operational across monolith entry points',
      'Automated smoke and contract test suite covering top 20 revenue workflows',
      'Conway’s Law alignment: product squads structured around business domains',
      'Executive commitment to incremental ROI rather than 18-month rewrite freezes',
    ],
  },
  {
    id: 'CG-MOD-02',
    slug: 'brittle-batch-etl-and-mainframe-data-lock-in',
    title: 'Brittle Batch ETL & Mainframe Data Lock-In',
    domain: 'Legacy Modernization',
    severity: 'High',
    companySizes: ['Enterprise'],
    estimatedTimeline: '16–24 Weeks',
    estimatedSavingsRange: '40%–55% MIPS/ETL licensing savings',
    executiveSummary:
      'Overnight batch ETL jobs and mainframe-coupled reads throttle digital channels with stale data and skyrocketing MIPS consumption. Offloading read workloads via real-time CDC streams and event-driven APIs unlocks sub-second data freshness while cutting mainframe peak utilization.',
    rootCauses: [
      'Customer mobile/web apps polling mainframe systems directly, spiking peak MIPS charges.',
      'Fragile overnight cron/Informatica batch windows failing before market open.',
      'Proprietary COBOL copybook schemas undocumented outside tenured engineers.',
    ],
    roadmap: [
      {
        phase: 'Phase 01',
        title: 'MIPS Cost & Batch Dependency Profiling',
        duration: 'Weeks 1–4',
        objective: 'Identify the 20% of read transactions driving 80% of mainframe CPU spend.',
        deliverables: [
          'Analyze SMF/RMF telemetry to rank top MIPS-consuming CICS and batch jobs.',
          'Generate machine-readable Avro/Protobuf schemas from legacy copybooks.',
          'Prioritize high-read, low-write customer inquiry APIs for immediate offload.',
        ],
      },
      {
        phase: 'Phase 02',
        title: 'Operational Data Store (ODS) & CDC Pipeline',
        duration: 'Weeks 5–10',
        objective: 'Stream mainframe mutations into a cloud-native low-latency read layer.',
        deliverables: [
          'Deploy mainframe CDC replication (Qlik/IBM IDR/Debezium) into Kafka topics.',
          'Build materialized views in PostgreSQL/Redis/DynamoDB for sub-20ms API reads.',
          'Run continuous checksum reconciliation comparing ODS state against system of record.',
        ],
      },
      {
        phase: 'Phase 03',
        title: 'API Offload & Event-Driven Streaming',
        duration: 'Weeks 11–18',
        objective: 'Shift digital channel reads and downstream analytics off batch windows.',
        deliverables: [
          'Redirect mobile, partner, and portal read APIs to the cloud ODS.',
          'Replace nightly flat-file FTP drops with real-time schema-validated Kafka streams.',
          'Validate sub-second data freshness SLOs under 2x peak load testing.',
        ],
      },
      {
        phase: 'Phase 04',
        title: 'Batch Retirement & Capacity Down-Tiering',
        duration: 'Weeks 19–24',
        objective: 'Lock in recurring infrastructure savings by retiring legacy batch chains.',
        deliverables: [
          'Decommission redundant nightly extract jobs and downstream ETL licences.',
          'Renegotiate mainframe MLC/tailored-fit pricing tiers based on lowered peak MIPS.',
          'Transition operational runbooks to modern SRE observability dashboards.',
        ],
      },
    ],
    recommendedArchitecture:
      'Mainframe/Legacy DB -> Real-Time CDC -> Schema Registry + Kafka -> Cloud Operational Data Store (PostgreSQL/Redis) serving REST/GraphQL APIs and analytical lakehouse.',
    recommendedTools: [
      { name: 'Apache Kafka + Confluent Schema Registry', category: 'Event Streaming', role: 'Guaranteed-order immutable data backbone' },
      { name: 'PostgreSQL / AlloyDB + Redis', category: 'Operational Read Layer', role: 'Sub-20ms indexed reads offloaded from mainframe' },
      { name: 'dbt Core', category: 'Transformation', role: 'Version-controlled SQL transforms replacing legacy ETL' },
      { name: 'Grafana + OpenTelemetry', category: 'Pipeline Observability', role: 'Replication lag & checksum parity alerting' },
    ],
    expectedRoiKpis: [
      { metric: 'Mainframe Peak MIPS Consumption', baseline: '100% baseline', target: '52% baseline', improvement: '-48% MIPS load' },
      { metric: 'Data Freshness Latency', baseline: '24 hrs (nightly)', target: '< 1.5 sec', improvement: 'Real-time' },
      { metric: 'Digital API P99 Latency', baseline: '680 ms', target: '32 ms', improvement: '21x faster' },
      { metric: 'Batch Failure Incidents', baseline: '9 / quarter', target: '0 / quarter', improvement: '100% SLA met' },
    ],
    tradeOffs: [
      {
        dimension: 'Eventual Consistency on Offloaded Reads',
        pros: 'Protects core ledger from read spikes and cuts API latency by >90%.',
        cons: '100–500ms replication lag means read-after-write flows require care.',
        mitigation: 'Route strict read-your-own-writes flows through session-sticky cache or synchronous core read.',
      },
      {
        dimension: 'Schema Translation Complexity',
        pros: 'Exposes clean JSON/Protobuf APIs to modern product teams.',
        cons: 'Packed decimal and EBCDIC encodings require rigorous transformation testing.',
        mitigation: 'Automate bit-level regression assertions against historical production snapshots.',
      },
    ],
    readinessChecklist: [
      'System-of-record transaction logs enabled for CDC capture without production overhead',
      'Data reconciliation tolerances defined with finance and compliance teams',
      'Copybook and legacy schema owners assigned to phase-1 domain mapping',
      'Mainframe software licensing renewal dates aligned with capacity down-tier milestones',
    ],
  },
  {
    id: 'CG-AI-01',
    slug: 'shadow-ai-adoption-and-uncontrolled-pii-leakage',
    title: 'Shadow AI Adoption & Uncontrolled PII Leakage',
    domain: 'AI Governance & Data',
    severity: 'Critical',
    companySizes: ['Startup', 'Mid-Market', 'Enterprise'],
    estimatedTimeline: '6–10 Weeks',
    estimatedSavingsRange: '94% reduction in unmonitored AI data exposure',
    executiveSummary:
      'Employees pasting proprietary source code, customer PII, and financial contracts into public consumer LLMs create acute IP and regulatory exposure. Deploying an enterprise AI Gateway with real-time PII redaction, model routing, and audit logging unlocks safe AI productivity without blanket bans.',
    rootCauses: [
      'Blanket corporate AI bans driving engineers and analysts to personal devices and browsers.',
      'No unified API gateway governing prompt logging, token budgets, or model selection.',
      'Lack of automated DLP/NER scrubbing before prompts leave corporate trust boundaries.',
    ],
    roadmap: [
      {
        phase: 'Phase 01',
        title: 'AI Discovery & Policy Classification',
        duration: 'Weeks 1–2',
        objective: 'Replace reactive bans with clear data-tier rules and approved use cases.',
        deliverables: [
          'Audit DNS/CASB telemetry to baseline shadow AI SaaS usage across departments.',
          'Publish 3-tier AI Data Handling Policy (Public, Internal Confidential, Restricted PII/IP).',
          'Negotiate zero-data-retention enterprise agreements with primary LLM providers.',
        ],
      },
      {
        phase: 'Phase 02',
        title: 'Enterprise AI Gateway Deployment',
        duration: 'Weeks 3–5',
        objective: 'Centralize all internal app and IDE LLM traffic through one governed control plane.',
        deliverables: [
          'Deploy LiteLLM / Kong AI Gateway integrated with corporate SSO and RBAC.',
          'Configure automated Microsoft Presidio PII/secret redaction on outbound prompts.',
          'Enable semantic prompt caching and per-team token budget rate limits.',
        ],
      },
      {
        phase: 'Phase 03',
        title: 'Approved Workspace & Coding Assistant Rollout',
        duration: 'Weeks 6–8',
        objective: 'Give staff superior, sanctioned tools so shadow tools become unnecessary.',
        deliverables: [
          'Launch internal Chat UI and IDE coding assistants backed by private VPC/ZDR endpoints.',
          'Block unapproved consumer AI upload endpoints at secure web gateway (SWG).',
          'Stream immutable prompt/response metadata (redacted) to SIEM for compliance.',
        ],
      },
      {
        phase: 'Phase 04',
        title: 'Model Evaluation & Cost Optimization',
        duration: 'Weeks 9–10',
        objective: 'Route simple tasks to fast, low-cost models while tracking productivity ROI.',
        deliverables: [
          'Implement complexity-based model routing (small/fast models vs. frontier reasoning).',
          'Run monthly red-team prompt-injection and jailbreak benchmarks.',
          'Deliver executive adoption & time-saved scorecards across engineering and ops.',
        ],
      },
    ],
    recommendedArchitecture:
      'Corporate SSO -> Secure AI Gateway (auth, rate limits, semantic cache, Presidio PII scrubber) -> Zero-Data-Retention Cloud Models & Private VPC Open-Weight Models + SIEM Audit Sink.',
    recommendedTools: [
      { name: 'LiteLLM / Kong AI Gateway', category: 'LLM Control Plane', role: 'Unified model routing, quotas & audit logging' },
      { name: 'Microsoft Presidio', category: 'DLP / Redaction', role: 'Real-time PII, API key & SSN masking' },
      { name: 'Azure / Bedrock / Vertex Private Endpoints', category: 'Model Hosting', role: 'VPC-isolated inference with zero retention' },
      { name: 'Langfuse / Arize Phoenix', category: 'AI Observability', role: 'Trace latency, hallucinations & eval scores' },
    ],
    expectedRoiKpis: [
      { metric: 'Shadow AI Tool Traffic', baseline: '68% unmonitored', target: '< 4%', improvement: '-94% exposure' },
      { metric: 'PII/Secret Leak Attempts Blocked', baseline: '0% visibility', target: '100% intercepted', improvement: 'Full DLP gate' },
      { metric: 'Token Spend via Model Routing & Cache', baseline: '$48k / mo', target: '$26k / mo', improvement: '-46% inference cost' },
      { metric: 'Sanctioned Engineering AI Adoption', baseline: '22%', target: '89%', improvement: '4x safe velocity' },
    ],
    tradeOffs: [
      {
        dimension: 'Inline PII Redaction Latency',
        pros: 'Prevents accidental leakage of customer names, keys, and financial IDs.',
        cons: 'Adds 40–90ms inline NLP inspection latency per request.',
        mitigation: 'Run lightweight regex + quantized NER models on local GPU/CPU gateway sidecars.',
      },
      {
        dimension: 'Centralized Gateway Single Point',
        pros: 'Consistent governance, failover across model providers, and unified cost tracking.',
        cons: 'Gateway outage disrupts all internal AI workflows.',
        mitigation: 'Deploy active-active multi-AZ gateway replicas with automatic multi-provider fallback.',
      },
    ],
    readinessChecklist: [
      'Legal and InfoSec sign-off on Zero-Data-Retention (ZDR) LLM vendor DPAs',
      'Enterprise SSO group mappings ready for role-based model tier access',
      'Secure Web Gateway / DNS filtering ready for post-rollout shadow-AI enforcement',
      'Prompt logging retention period aligned with GDPR/CCPA policy',
    ],
  },
  {
    id: 'CG-AI-02',
    slug: 'fragmented-data-silos-and-unreliable-rag-hallucinations',
    title: 'Fragmented Data Silos & Unreliable RAG Hallucinations',
    domain: 'AI Governance & Data',
    severity: 'High',
    companySizes: ['Mid-Market', 'Enterprise'],
    estimatedTimeline: '12–16 Weeks',
    estimatedSavingsRange: '85%+ grounded answer accuracy in production',
    executiveSummary:
      'Enterprise AI copilots fail in production when built over stale SharePoint dumps, broken document permissions, and unverified chunking pipelines. Establishing governed data contracts, ACL-aware hybrid retrieval, and automated RAG evaluation turns prototypes into auditable decision systems.',
    rootCauses: [
      'Naïve fixed-token chunking destroying tables, policies, and hierarchical context.',
      'Vector databases ignoring source-system ACLs, risking unauthorized data exposure.',
      'Zero automated faithfulness/groundedness CI evaluation before prompt or model updates.',
    ],
    roadmap: [
      {
        phase: 'Phase 01',
        title: 'Gold-Dataset Curation & Data Contracts',
        duration: 'Weeks 1–3',
        objective: 'Establish authoritative sources of truth and document freshness SLAs.',
        deliverables: [
          'Audit top knowledge repositories and deprecate conflicting legacy wikis.',
          'Define schema contracts and ownership metadata (owner, valid_until, classification).',
          'Build 200+ expert-verified Q&A golden evaluation pairs for regression testing.',
        ],
      },
      {
        phase: 'Phase 02',
        title: 'ACL-Aware Hybrid Ingestion Pipeline',
        duration: 'Weeks 4–8',
        objective: 'Preserve document structure and user permissions end-to-end.',
        deliverables: [
          'Implement layout-aware parsing (tables, headers, PDFs) with semantic chunking.',
          'Index both dense vectors and BM25 sparse keywords for hybrid search + reranking.',
          'Propagate source ACL group IDs onto every chunk and enforce query-time filtering.',
        ],
      },
      {
        phase: 'Phase 03',
        title: 'Citation Grounding & Guardrails',
        duration: 'Weeks 9–12',
        objective: 'Force verifiable inline citations and graceful abstention on low confidence.',
        deliverables: [
          'Require strict chunk-ID citations and confidence thresholds before response generation.',
          'Add guardrail classifiers for hallucination detection and out-of-domain queries.',
          'Wire incremental webhook syncs so updated policies re-index within 5 minutes.',
        ],
      },
      {
        phase: 'Phase 04',
        title: 'Continuous RAG Ops & Feedback Loop',
        duration: 'Weeks 13–16',
        objective: 'Prevent silent accuracy regression as models, prompts, and documents evolve.',
        deliverables: [
          'Run automated RAGAS/TruLens CI gates on every prompt or retriever change.',
          'Capture user thumbs-down feedback directly into golden eval triage queue.',
          'Publish retrieval precision, citation coverage, and freshness dashboards.',
        ],
      },
    ],
    recommendedArchitecture:
      'Event-driven document ingestion (layout parser + ACL sync) -> Hybrid Vector/BM25 Index -> Cross-Encoder Reranker -> Grounded LLM with inline citations -> CI Eval Pipeline.',
    recommendedTools: [
      { name: 'Qdrant / pgvector', category: 'Hybrid Vector Store', role: 'Dense + sparse search with strict ACL metadata filtering' },
      { name: 'Unstructured / Docling', category: 'Document Parsing', role: 'Table-preserving PDF, DOCX & Confluence extraction' },
      { name: 'Cohere Rerank / BGE', category: 'Retrieval Reranker', role: 'High-precision top-k context re-scoring' },
      { name: 'RAGAS / Promptfoo', category: 'LLM Evaluation', role: 'Automated faithfulness & context recall CI gates' },
    ],
    expectedRoiKpis: [
      { metric: 'Grounded Citation Accuracy', baseline: '54%', target: '93%', improvement: '+39 pts accuracy' },
      { metric: 'Permission-Leakage Incidents', baseline: 'Unverified', target: '0 (ACL-enforced)', improvement: '100% compliant' },
      { metric: 'Knowledge Freshness Lag', baseline: '14 days', target: '< 5 min', improvement: 'Near real-time' },
      { metric: 'Support / Ops Deflection Rate', baseline: '14%', target: '46%', improvement: '3.3x self-service' },
    ],
    tradeOffs: [
      {
        dimension: 'Cross-Encoder Reranking & Hybrid Search',
        pros: 'Dramatically lifts top-5 retrieval precision and reduces hallucinations.',
        cons: 'Adds 180–350ms retrieval latency compared to pure ANN vector lookup.',
        mitigation: 'Stream LLM tokens immediately after retrieval and cap candidate pool to top 25 chunks.',
      },
      {
        dimension: 'Strict Source ACL Filtering',
        pros: 'Guarantees users never retrieve restricted HR, legal, or financial chunks.',
        cons: 'Requires near-real-time group membership sync with IdP.',
        mitigation: 'Pass signed user group claims in the retrieval JWT on every query.',
      },
    ],
    readinessChecklist: [
      'Authoritative document repositories identified and stale archives excluded',
      'Domain SMEs allocated (4 hrs/wk) to curate and grade golden evaluation sets',
      'Identity Provider group claims accessible at RAG API query boundary',
      'Refusal/abstention UX approved for low-confidence queries',
    ],
  },
  {
    id: 'CG-DEV-01',
    slug: 'high-cognitive-load-and-slow-developer-onboarding',
    title: 'High Cognitive Load & Slow Developer Onboarding',
    domain: 'DevOps & Platform Engineering',
    severity: 'High',
    companySizes: ['Mid-Market', 'Enterprise'],
    estimatedTimeline: '12–18 Weeks',
    estimatedSavingsRange: '60% faster onboarding & 3.2x service spin-up speed',
    executiveSummary:
      'When every product squad must master bespoke Terraform modules, Helm boilerplate, and undocumented ticket queues to ship a service, platform engineers drown in support requests and product velocity stalls. Productizing an Internal Developer Platform (IDP) with self-service Golden Paths restores flow.',
    rootCauses: [
      'Ticket-driven infrastructure provisioning creating 2–4 week wait states.',
      'Copy-pasted CI/CD YAML and Kubernetes manifests diverging across 50+ repos.',
      'No central service catalog mapping ownership, SLOs, APIs, and runbooks.',
    ],
    roadmap: [
      {
        phase: 'Phase 01',
        title: 'Developer Friction Audit & Platform Product Charter',
        duration: 'Weeks 1–3',
        objective: 'Treat internal developers as customers and target the top 3 wait states.',
        deliverables: [
          'Run SPACE/DORA survey and time-motion study of new-service creation.',
          'Standardize 3 Golden Path templates (API service, async worker, frontend app).',
          'Define platform team SLAs and self-service adoption metrics.',
        ],
      },
      {
        phase: 'Phase 02',
        title: 'Service Catalog & Self-Service Scaffolding',
        duration: 'Weeks 4–8',
        objective: 'Enable any engineer to scaffold a compliant production-ready service in <15 minutes.',
        deliverables: [
          'Deploy Backstage/Port portal synced with GitHub/GitLab and PagerDuty ownership.',
          'Build Golden Path software templates bundling CI, Dockerfile, OTel, and Terraform.',
          'Replace Slack/Jira infra tickets with automated self-service PR workflows.',
        ],
      },
      {
        phase: 'Phase 03',
        title: 'Ephemeral Preview Environments & GitOps',
        duration: 'Weeks 9–13',
        objective: 'Eliminate shared staging bottlenecks with per-PR isolated environments.',
        deliverables: [
          'Automate ArgoCD / Crossplane ephemeral environment spin-up on pull requests.',
          'Tear down preview namespaces automatically on PR merge or 24h inactivity.',
          'Embed automated security, FinOps, and SLO checks invisibly inside Golden Paths.',
        ],
      },
      {
        phase: 'Phase 04',
        title: 'Ecosystem Adoption & Continuous DX Telemetry',
        duration: 'Weeks 14–18',
        objective: 'Migrate 80%+ of Tier-1/Tier-2 services onto managed platform templates.',
        deliverables: [
          'Provide automated codemods to upgrade existing repos onto standard CI workflows.',
          'Track DORA metrics and developer NPS quarterly inside the portal.',
          'Establish inner-source contribution model so product teams can extend templates.',
        ],
      },
    ],
    recommendedArchitecture:
      'Internal Developer Portal (Backstage/Port) orchestrating versioned Golden Path templates -> Crossplane/Terraform infra composition -> ArgoCD GitOps continuous reconciliation.',
    recommendedTools: [
      { name: 'Backstage / Port', category: 'Developer Portal', role: 'Unified service catalog, scorecards & self-service actions' },
      { name: 'ArgoCD', category: 'GitOps Delivery', role: 'Declarative cluster state & progressive sync' },
      { name: 'Crossplane / Terraform', category: 'Infra Composition', role: 'Guardrailed self-service cloud resources' },
      { name: 'GitHub Actions / Buildkite', category: 'Standard CI', role: 'Reusable versioned build & compliance workflows' },
    ],
    expectedRoiKpis: [
      { metric: 'Time to First Production Commit (New Hire)', baseline: '26 days', target: '3 days', improvement: '-88% ramp time' },
      { metric: 'New Microservice Provisioning Time', baseline: '3 weeks', target: '12 min', improvement: '99% faster' },
      { metric: 'Platform Support Tickets / Week', baseline: '64', target: '14', improvement: '-78% interruption' },
      { metric: 'Golden Path Adoption Rate', baseline: '0%', target: '86%', improvement: 'Standardized fleet' },
    ],
    tradeOffs: [
      {
        dimension: 'Opinionated Golden Paths vs. Full Flexibility',
        pros: 'Removes boilerplate, bakes in security/observability, and slashes maintenance.',
        cons: 'Teams with specialized workloads may feel constrained by standard templates.',
        mitigation: 'Provide documented "escape hatches" for custom infra while reserving platform SLA for Golden Paths.',
      },
      {
        dimension: 'Backstage Portal Maintenance',
        pros: 'Highly extensible central hub across all engineering tools.',
        cons: 'Requires dedicated TypeScript/platform engineering bandwidth to curate plugins.',
        mitigation: 'Start lean with 3 core plugins (Catalog, Scaffolder, TechDocs) or consider managed Port.',
      },
    ],
    readinessChecklist: [
      'Executive sponsorship treating Platform Engineering as a product team with dedicated PM',
      'Baseline DORA metrics and developer satisfaction survey captured',
      'Standard cloud account vending and IAM roles automated',
      'At least 2 pilot product squads committed to co-designing initial Golden Paths',
    ],
  },
  {
    id: 'CG-DEV-02',
    slug: 'fragile-ci-cd-pipelines-and-manual-release-gates',
    title: 'Fragile CI/CD Pipelines & Manual Release Gates',
    domain: 'DevOps & Platform Engineering',
    severity: 'Critical',
    companySizes: ['Startup', 'Mid-Market', 'Enterprise'],
    estimatedTimeline: '8–12 Weeks',
    estimatedSavingsRange: '75% fewer release rollbacks & 3x faster CI builds',
    executiveSummary:
      'Flaky 45-minute test suites, manual CAB change-approval boards, and all-at-once production cutovers turn every deployment into a high-stress event. Progressive canary delivery, automated SLO rollback gates, and hermetic CI caching transform releases into non-events.',
    rootCauses: [
      'Un-cached builds and serial end-to-end browser tests blocking merge queues for hours.',
      'Manual Change Advisory Board (CAB) approvals substituting for automated verification.',
      'All-or-nothing deployments exposing 100% of users to regressions simultaneously.',
    ],
    roadmap: [
      {
        phase: 'Phase 01',
        title: 'CI Bottleneck & Flaky Test Quarantine',
        duration: 'Weeks 1–3',
        objective: 'Cut PR feedback cycles under 10 minutes with deterministic test execution.',
        deliverables: [
          'Enable remote build/layer caching (Bazel/Turborepo/BuildKit) and test sharding.',
          'Automatically quarantine and ticket flaky tests exceeding 2% failure variance.',
          'Replace heavy E2E UI gates with fast API contract + critical-path synthetic checks.',
        ],
      },
      {
        phase: 'Phase 02',
        title: 'Decoupled Deploy vs. Release (Feature Flags)',
        duration: 'Weeks 4–6',
        objective: 'Separate dark-code deployment from customer-facing feature activation.',
        deliverables: [
          'Integrate OpenFeature/LaunchDarkly SDKs for progressive percentage rollouts.',
          'Establish trunk-based development with short-lived branches (<24 hours).',
          'Eliminate manual CAB meetings for standard changes backed by automated checks.',
        ],
      },
      {
        phase: 'Phase 03',
        title: 'Automated Canary & SLO Rollback',
        duration: 'Weeks 7–9',
        objective: 'Catch bad releases at 5% traffic and auto-rollback in under 2 minutes.',
        deliverables: [
          'Deploy Argo Rollouts / Flagger analyzing error rate, p99 latency, and saturation.',
          'Configure 5% -> 25% -> 50% -> 100% progressive traffic shifting.',
          'Automate instant rollback + Slack/PagerDuty alert with failing metric snapshot.',
        ],
      },
      {
        phase: 'Phase 04',
        title: 'DORA Scorecards & Continuous Improvement',
        duration: 'Weeks 10–12',
        objective: 'Sustain elite deployment velocity without eroding reliability.',
        deliverables: [
          'Implement error-budget policies linking release speed to SLO burn rate.',
          'Run monthly game-days testing automated rollback triggers in staging/prod.',
          'Publish automated release notes and change-audit trails for compliance.',
        ],
      },
    ],
    recommendedArchitecture:
      'Hermetic sharded CI runners -> Signed OCI artifact -> Argo Rollouts progressive canary controller querying Prometheus/Datadog SLOs -> Feature-flag controlled exposure.',
    recommendedTools: [
      { name: 'Argo Rollouts', category: 'Progressive Delivery', role: 'Automated canary traffic shifting & metric-driven rollback' },
      { name: 'OpenFeature / LaunchDarkly', category: 'Feature Management', role: 'Decoupled feature release & instant kill switches' },
      { name: 'BuildKit + Remote Cache', category: 'CI Acceleration', role: 'Sub-10-minute deterministic container & test builds' },
      { name: 'Datadog / Prometheus', category: 'SLO Analysis', role: 'Automated canary health verification gates' },
    ],
    expectedRoiKpis: [
      { metric: 'CI Pipeline Median Duration', baseline: '44 min', target: '8.5 min', improvement: '5.2x faster' },
      { metric: 'Change Failure Rate', baseline: '24%', target: '5%', improvement: '-79% failures' },
      { metric: 'Rollback Recovery Time', baseline: '38 min (manual)', target: '90 sec (auto)', improvement: '25x faster' },
      { metric: 'Weekly Production Releases', baseline: '4 / week', target: '52 / week', improvement: '13x throughput' },
    ],
    tradeOffs: [
      {
        dimension: 'Replacing Manual CAB with Automated Gates',
        pros: 'Removes multi-day release queues while improving auditability via git history.',
        cons: 'Auditors initially scrutinize removal of human sign-off meetings.',
        mitigation: 'Provide immutable CI test logs, peer-review approvals, and canary metrics as automated change evidence.',
      },
      {
        dimension: 'Feature Flag Lifecycle Discipline',
        pros: 'Enables safe trunk-based development and instant kill switches.',
        cons: 'Stale flags create dead code branches and testing matrix bloat.',
        mitigation: 'Enforce 30-day flag expiration alerts and automated cleanup PR reminders.',
      },
    ],
    readinessChecklist: [
      'Production golden signals (latency, traffic, errors, saturation) emitted per service',
      'Database migrations decoupled using expand-and-contract backward-compatible patterns',
      'Audit/compliance stakeholders aligned on automated peer-review change evidence',
      'On-call engineers trained on feature-flag kill switches and canary pause controls',
    ],
  },
  {
    id: 'CG-TAL-01',
    slug: 'observability-and-saas-tool-sprawl-causing-alert-fatigue',
    title: 'Observability & SaaS Tool Sprawl Causing Alert Fatigue',
    domain: 'Talent & Tool Sprawl',
    severity: 'High',
    companySizes: ['Startup', 'Mid-Market', 'Enterprise'],
    estimatedTimeline: '10–14 Weeks',
    estimatedSavingsRange: '38%–48% SaaS license consolidation savings',
    executiveSummary:
      'Years of decentralized departmental purchasing leave enterprises juggling 4+ monitoring tools, redundant incident platforms, and thousands of unactionable alerts. Consolidating onto an OpenTelemetry-backed observability plane and symptom-based SLO alerting restores engineer focus and cuts overlapping SaaS spend.',
    rootCauses: [
      'Each business unit buying point-solution APM, logging, RUM, and uptime tools independently.',
      'Legacy static CPU/disk threshold alerts paging engineers without user-facing impact.',
      'Context switching across 6+ dashboards during Sev-1 incidents inflating MTTR.',
    ],
    roadmap: [
      {
        phase: 'Phase 01',
        title: 'SaaS Inventory & Renewal Calendar Audit',
        duration: 'Weeks 1–3',
        objective: 'Map every observability, incident, and DevSecOps tool by cost and active usage.',
        deliverables: [
          'Pull AP/SSO login logs to identify shelfware and overlapping capabilities.',
          'Quantify per-seat and per-GB overlap across APM, log, and alerting vendors.',
          'Lock consolidation roadmap to upcoming 6-month contract renewal cliffs.',
        ],
      },
      {
        phase: 'Phase 02',
        title: 'Unified OpenTelemetry Plane & Single Pane',
        duration: 'Weeks 4–8',
        objective: 'Standardize instrumentation so teams correlate logs, metrics, and traces in one UI.',
        deliverables: [
          'Migrate proprietary vendor agents to standard OpenTelemetry instrumentation.',
          'Establish one primary observability workspace and one incident paging hub.',
          'Auto-link service catalog ownership, recent deploys, and runbooks inside incident alerts.',
        ],
      },
      {
        phase: 'Phase 03',
        title: 'SLO-Based Alert Hygiene & Runbook Automation',
        duration: 'Weeks 9–11',
        objective: 'Eliminate noisy non-actionable pages by 70%+.',
        deliverables: [
          'Convert cause-based resource alerts into multi-window SLO burn-rate pages.',
          'Require every Sev-1/Sev-2 page to attach a verified runbook or auto-remediation script.',
          'Mute or ticket-route low-urgency warnings into daily triage digests.',
        ],
      },
      {
        phase: 'Phase 04',
        title: 'Vendor Offboarding & Procurement Governance',
        duration: 'Weeks 12–14',
        objective: 'Decommission redundant tools and prevent future shadow SaaS re-sprawl.',
        deliverables: [
          'Archive historical data and cancel redundant SaaS contracts prior to auto-renewal.',
          'Route new engineering tool requests through lightweight Architecture Review Board.',
          'Track weekly on-call page volume per engineer as a core health KPI.',
        ],
      },
    ],
    recommendedArchitecture:
      'Vendor-agnostic OpenTelemetry instrumentation -> Consolidated Observability Backend -> SLO Burn-Rate Alert Engine -> Unified Incident Response & Postmortem Hub.',
    recommendedTools: [
      { name: 'OpenTelemetry', category: 'Instrumentation Standard', role: 'Eliminates vendor-agent lock-in across services' },
      { name: 'Grafana Stack / Datadog', category: 'Unified Observability', role: 'Correlated metrics, logs, traces & SLOs' },
      { name: 'PagerDuty / Incident.io', category: 'Incident Orchestration', role: 'Automated escalation, Slack war-rooms & timelines' },
      { name: 'Zylo / Torii', category: 'SaaS Governance', role: 'SSO-backed license utilization & renewal tracking' },
    ],
    expectedRoiKpis: [
      { metric: 'Overlapping Observability & SaaS Vendors', baseline: '11 tools', target: '3 core tools', improvement: '-73% stack bloat' },
      { metric: 'Nightly Non-Actionable Pages', baseline: '46 / week', target: '7 / week', improvement: '-85% alert noise' },
      { metric: 'Mean Time to Diagnose (MTTD)', baseline: '39 min', target: '9 min', improvement: '4.3x faster' },
      { metric: 'Annual SaaS Licensing Spend', baseline: '$1.35M', target: '$740k', improvement: '$610k saved/yr' },
    ],
    tradeOffs: [
      {
        dimension: 'Multi-Tool Consolidation',
        pros: 'Major licensing leverage, unified incident context, and lower training overhead.',
        cons: 'Teams attached to niche point-tools experience migration friction.',
        mitigation: 'Run side-by-side shadow validation for 30 days and migrate saved dashboards automatically.',
      },
      {
        dimension: 'Aggressive Alert Pruning',
        pros: 'Stops on-call burnout and restores urgency when a page actually fires.',
        cons: 'Fear of missing silent background degradations.',
        mitigation: 'Route pruned capacity warnings to asynchronous daily Slack digests instead of deleting telemetry.',
      },
    ],
    readinessChecklist: [
      'Finance and procurement provided 12-month SaaS renewal notice deadlines',
      'SSO telemetry available to audit active monthly seats per tool',
      'Tier-1 service owners agreed on customer-facing SLO error budgets',
      'Historical compliance log export path validated before sunsetting legacy vendors',
    ],
  },
  {
    id: 'CG-TAL-02',
    slug: 'critical-skill-gaps-and-tribal-knowledge-single-points-of-failure',
    title: 'Critical Skill Gaps & Tribal Knowledge Single Points of Failure',
    domain: 'Talent & Tool Sprawl',
    severity: 'Moderate',
    companySizes: ['Startup', 'Mid-Market', 'Enterprise'],
    estimatedTimeline: '10–16 Weeks',
    estimatedSavingsRange: '50% faster incident triage & zero key-person stalls',
    executiveSummary:
      'When architectural decisions, deployment quirks, and emergency recovery steps live solely in the heads of two tenured staff engineers, organizations face severe operational fragility and burnout. Codifying runbooks-as-code, Architecture Decision Records (ADRs), and structured SRE rotation breaks knowledge silos permanently.',
    rootCauses: [
      'Hero-culture incident response where the same 3 engineers get escalated on every outage.',
      'Stale Confluence pages disconnected from Git repositories and actual infrastructure code.',
      'Absence of structured upskilling paths for cloud-native, Kubernetes, and security skills.',
    ],
    roadmap: [
      {
        phase: 'Phase 01',
        title: 'Bus-Factor & Escalation Concentration Audit',
        duration: 'Weeks 1–3',
        objective: 'Quantify single points of failure across repositories, infra, and on-call queues.',
        deliverables: [
          'Analyze Git commit concentration and PagerDuty escalation overrides by individual.',
          'Identify top 15 critical systems with single-owner bus factor.',
          'Mandate Git-colocated ADRs and README runbooks as part of Definition of Done.',
        ],
      },
      {
        phase: 'Phase 02',
        title: 'Docs-as-Code & Executable Runbooks',
        duration: 'Weeks 4–8',
        objective: 'Turn tribal heroics into repeatable, versioned operational playbooks.',
        deliverables: [
          'Embed TechDocs/Markdown runbooks inside every service repository.',
          'Automate common remediation steps (pod drain, cache flush, failover) as self-service scripts.',
          'Institute blameless postmortems focused on systemic tooling gaps.',
        ],
      },
      {
        phase: 'Phase 03',
        title: 'Shadow On-Call & Game-Day Cross-Training',
        duration: 'Weeks 9–12',
        objective: 'Distribute operational confidence safely across the broader engineering org.',
        deliverables: [
          'Launch paired shadow-on-call rotations pairing senior mentors with mid-level engineers.',
          'Run bi-weekly Chaos/Game-Day drills where junior engineers lead recovery using runbooks.',
          'Pair SRE embeds with product squads for 6-week capability-transfer sprints.',
        ],
      },
      {
        phase: 'Phase 04',
        title: 'Structured Capability Matrix & Retention Loop',
        duration: 'Weeks 13–16',
        objective: 'Build continuous technical growth tracks tied to modern platform standards.',
        deliverables: [
          'Roll out role-based Cloud, Security, and FinOps hands-on lab certifications.',
          'Enforce mandatory 2-reviewer knowledge sharing on critical infra PRs.',
          'Track escalation-override rate and bus-factor score monthly in engineering reviews.',
        ],
      },
    ],
    recommendedArchitecture:
      'Docs-as-Code (Git + TechDocs) + Executable Runbook Automation (Rundeck/Backstage Actions) + Blameless Incident Learning Repository + Paired SRE Enablement.',
    recommendedTools: [
      { name: 'Backstage TechDocs', category: 'Docs-as-Code', role: 'Git-colocated architecture & runbook portal' },
      { name: 'Rundeck / GitHub Actions', category: 'Runbook Automation', role: 'Audited one-click safe operational recovery' },
      { name: 'Gremlin / Chaos Mesh', category: 'Game-Day Drills', role: 'Controlled fault injection for team readiness' },
      { name: 'MADR (Markdown ADRs)', category: 'Decision Records', role: 'Versioned architectural rationale in Git' },
    ],
    expectedRoiKpis: [
      { metric: 'Single-Owner Critical Systems (Bus Factor=1)', baseline: '15 systems', target: '0 systems', improvement: '100% resilient' },
      { metric: 'Senior Escalation Override Rate', baseline: '62%', target: '14%', improvement: '-77% hero reliance' },
      { metric: 'Runbook Accuracy Score', baseline: '31% current', target: '95% tested', improvement: '+64 pts reliability' },
      { metric: 'Engineering Voluntary Attrition', baseline: '18% / yr', target: '9% / yr', improvement: '-50% turnover' },
    ],
    tradeOffs: [
      {
        dimension: 'Paired Shadow On-Call Rotations',
        pros: 'Rapidly multiplies operational literacy and relieves burned-out senior leads.',
        cons: 'Temporarily doubles on-call stipend or coordination overhead during ramp.',
        mitigation: 'Cap shadow rotations to 4 weeks per engineer and graduate via supervised Game-Day sign-off.',
      },
      {
        dimension: 'Docs-as-Code Enforcement in CI',
        pros: 'Prevents documentation from rotting away from live infrastructure changes.',
        cons: 'Can be gamed with minimal boilerplate edits if not peer-reviewed.',
        mitigation: 'Include runbook verification as an explicit step in quarterly Game-Day tests.',
      },
    ],
    readinessChecklist: [
      'Engineering leadership allocates 15% sprint capacity to documentation and game-days',
      'Git repositories standardized with `/docs` and ADR templates',
      'Blameless postmortem culture charter published by CTO/VP Engineering',
      'On-call compensation and healthy rotation ratio (min 6 engineers/pool) established',
    ],
  },
];

export function getSolutionBySlug(slug: string): ITSolution | undefined {
  return IT_SOLUTIONS.find((item) => item.slug === slug);
}

export function getSolutionsByDomain(domain: ITDomain): ITSolution[] {
  return IT_SOLUTIONS.filter((item) => item.domain === domain);
}
