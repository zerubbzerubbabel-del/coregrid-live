import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart2,
  Compass,
  Layers,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { ConsultationForm } from '@/components/ConsultationForm';

export const metadata: Metadata = {
  title: 'Evaluation Methodology & Advisory | CoreGrid',
  description:
    'Understand CoreGrid’s weighted architectural scoring framework, financial rigor, and request an executive IT consultation.',
};

const EVALUATION_PILLARS = [
  {
    title: 'Risk & Blast-Radius Exposure (30%)',
    description:
      'Measures single points of failure, lateral movement surface, unmonitored AI/PII egress, and compliance drift across Tier-1 systems.',
    icon: ShieldCheck,
  },
  {
    title: 'Operational & Cognitive Drag (25%)',
    description:
      'Quantifies weekly engineering hours lost to flaky CI pipelines, manual CAB gates, alert fatigue, and ticket-driven provisioning.',
    icon: Layers,
  },
  {
    title: 'Financial & Unit-Cost Leverage (25%)',
    description:
      'Benchmarks idle compute waste, cross-AZ egress inflation, overlapping SaaS contracts, and payback horizon in months.',
    icon: BarChart2,
  },
  {
    title: 'Incremental Execution Feasibility (20%)',
    description:
      'Evaluates strangler-fig decomposability, rollback safety, and organizational readiness without disruptive multi-quarter freeze rewrites.',
    icon: Scale,
  },
];

const WEIGHTING_TABLE = [
  { pillar: 'Security & Zero-Trust Posture', weight: '22%', focus: 'ZTNA, mTLS, OIDC workload identity & SBOM admission' },
  { pillar: 'Cloud & FinOps Economics', weight: '20%', focus: 'K8s right-sizing, cost attribution & commitment coverage' },
  { pillar: 'Delivery & Platform Engineering', weight: '18%', focus: 'DORA lead time, progressive canary & IDP self-service' },
  { pillar: 'Core Architecture & Decoupling', weight: '14%', focus: 'Domain isolation, CDC streaming & batch offload' },
  { pillar: 'AI Governance & Data Readiness', weight: '14%', focus: 'AI Gateway DLP, ZDR contracts & ACL-aware RAG evals' },
  { pillar: 'Tool Consolidation & Talent', weight: '12%', focus: 'OpenTelemetry unification, SLO alerting & runbook depth' },
];

export default function MethodologyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
          <Compass className="h-3.5 w-3.5" />
          Research &amp; Scoring Standards
        </span>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          CoreGrid Evaluation Methodology
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Every blueprint, diagnostic score, and financial benchmark in CoreGrid is anchored to
          repeatable architectural criteria—prioritizing measurable risk reduction and near-term
          payback over theoretical vendor hype.
        </p>
      </div>

      {/* 4 Evaluation Pillars */}
      <section className="mt-12">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Four-Pillar Blueprint Evaluation Framework
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {EVALUATION_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Diagnostic Weighting Matrix */}
      <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/60">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Diagnostic Composite Weighting Matrix (100%)
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              How the IT Bottleneck Diagnostic computes your 0–100 Health &amp; Risk Score.
            </p>
          </div>
          <Link
            href="/diagnostic"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
          >
            <span>Run Diagnostic Now</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold tracking-wide text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400">
                <th className="py-3 pr-4">Assessment Dimension</th>
                <th className="px-4 py-3">Weight</th>
                <th className="py-3 pl-4">Primary Architectural Signals</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {WEIGHTING_TABLE.map((row) => (
                <tr key={row.pillar}>
                  <td className="py-3.5 pr-4 font-semibold text-slate-900 dark:text-white">
                    {row.pillar}
                  </td>
                  <td className="px-4 py-3.5 font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    {row.weight}
                  </td>
                  <td className="py-3.5 pl-4 text-slate-600 dark:text-slate-300">{row.focus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Enterprise Consultation Form */}
      <section id="inquiry" className="mt-14 scroll-mt-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              Executive Advisory
            </span>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
              Request an Architecture Review Briefing
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Engage CoreGrid Principal Architects to validate your diagnostic findings, benchmark
              multi-cloud unit costs, or review a custom Strangler-Fig migration roadmap with your
              engineering leadership.
            </p>
            <ul className="mt-6 space-y-2.5 text-xs text-slate-600 dark:text-slate-400">
              <li>• 60-minute executive architecture readout &amp; risk triage</li>
              <li>• Custom ROI sensitivity model tailored to your engineering headcount</li>
              <li>• Vendor-neutral reference stack &amp; phased sequencing review</li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <ConsultationForm />
          </div>
        </div>
      </section>
    </div>
  );
}
