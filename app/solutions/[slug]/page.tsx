import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Cpu,
  Layers,
  Scale,
  TrendingUp,
} from 'lucide-react';
import { ActionPlanButton } from '@/components/ActionPlanButton';
import { getSolutionBySlug, IT_SOLUTIONS } from '@/data/itSolutions';
import { getSeverityBadgeClasses } from '@/lib/formatters';

interface SolutionDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  return IT_SOLUTIONS.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({
  params,
}: SolutionDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) {
    return { title: 'Solution Not Found | CoreGrid' };
  }
  return {
    title: `${solution.title} | CoreGrid Blueprint`,
    description: solution.executiveSummary,
  };
}

const TOC_ITEMS = [
  { id: 'overview', label: 'Executive Summary' },
  { id: 'root-causes', label: 'Root Causes' },
  { id: 'roadmap', label: '4-Phase Roadmap' },
  { id: 'architecture', label: 'Architecture & Stack' },
  { id: 'tradeoffs', label: 'Pros & Cons Trade-Offs' },
  { id: 'kpis', label: 'Expected ROI & KPIs' },
  { id: 'readiness', label: 'Readiness Checklist' },
];

export default async function SolutionDetailPage({ params }: SolutionDetailPageProps) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    notFound();
  }

  const relatedSolutions = IT_SOLUTIONS.filter(
    (item) => item.domain === solution.domain && item.id !== solution.id,
  ).slice(0, 2);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
        <Link
          href="/solutions"
          className="inline-flex items-center gap-1.5 text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Solution Directory</span>
        </Link>
        <span>/</span>
        <Link
          href={`/solutions?domain=${encodeURIComponent(solution.domain)}`}
          className="hover:text-indigo-600 dark:hover:text-indigo-400"
        >
          {solution.domain}
        </Link>
        <span>/</span>
        <span className="font-mono text-slate-700 dark:text-slate-200">{solution.id}</span>
      </div>

      {/* Hero Header */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/60">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {solution.id}
          </span>
          <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
            {solution.domain}
          </span>
          <span
            className={`rounded-full border px-3 py-1 text-xs font-semibold ${getSeverityBadgeClasses(solution.severity)}`}
          >
            {solution.severity} Severity
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {solution.title}
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-indigo-500" />
            Estimated Timeline: <strong className="font-semibold">{solution.estimatedTimeline}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <TrendingUp className="h-4 w-4 text-emerald-500" />
            Impact Benchmark:{' '}
            <strong className="font-mono text-emerald-600 dark:text-emerald-400">
              {solution.estimatedSavingsRange}
            </strong>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Layers className="h-4 w-4 text-slate-400" />
            Tiers: {solution.companySizes.join(', ')}
          </span>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-6 dark:border-slate-800">
          <ActionPlanButton solutionId={solution.id} />
        </div>
      </div>

      {/* Main Content + Sticky TOC */}
      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Sticky Table of Contents */}
        <aside className="lg:col-span-3">
          <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/50">
            <h2 className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              On This Blueprint
            </h2>
            <nav className="mt-3 flex flex-col gap-1" aria-label="Blueprint Table of Contents">
              {TOC_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-indigo-500/10 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-300"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
              <Link
                href="/calculator"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-500/40 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:text-indigo-300"
              >
                <span>Estimate Financial ROI</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </aside>

        {/* Blueprint Body */}
        <div className="space-y-10 lg:col-span-9">
          {/* Overview */}
          <section
            id="overview"
            className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/50"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Executive Summary</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {solution.executiveSummary}
            </p>
          </section>

          {/* Root Causes */}
          <section
            id="root-causes"
            className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/50"
          >
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Primary Structural Root Causes
              </h2>
            </div>
            <ul className="mt-4 space-y-3">
              {solution.rootCauses.map((cause) => (
                <li
                  key={cause}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                  <span>{cause}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 4-Phase Implementation Roadmap */}
          <section
            id="roadmap"
            className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/50"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              4-Phase Implementation Roadmap
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Sequenced delivery milestones designed to de-risk production cutovers.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {solution.roadmap.map((phase) => (
                <div
                  key={phase.phase}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#0B0F19]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-indigo-600 uppercase dark:text-indigo-400">
                      {phase.phase}
                    </span>
                    <span className="rounded-md bg-slate-200/70 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {phase.duration}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-slate-900 dark:text-white">
                    {phase.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {phase.objective}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-slate-200 pt-3 dark:border-slate-800">
                    {phase.deliverables.map((deliverable) => (
                      <li
                        key={deliverable}
                        className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Recommended Architecture & Tools */}
          <section
            id="architecture"
            className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/50"
          >
            <div className="flex items-center gap-2">
              <Cpu className="h-5 w-5 text-indigo-500" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Target Reference Architecture &amp; Toolchain
              </h2>
            </div>
            <div className="mt-4 rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4 font-mono text-xs leading-relaxed text-slate-800 dark:text-indigo-200">
              {solution.recommendedArchitecture}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {solution.recommendedTools.map((tool) => (
                <div
                  key={tool.name}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0B0F19]"
                >
                  <span className="text-[11px] font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                    {tool.category}
                  </span>
                  <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                    {tool.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{tool.role}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Pros / Cons Trade-off Table */}
          <section
            id="tradeoffs"
            className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/50"
          >
            <div className="flex items-center gap-2">
              <Scale className="h-5 w-5 text-indigo-500" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Architectural Trade-Off Analysis
              </h2>
            </div>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold tracking-wide text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400">
                    <th className="py-3 pr-4">Decision Dimension</th>
                    <th className="px-4 py-3 text-emerald-600 dark:text-emerald-400">Pros / Upside</th>
                    <th className="px-4 py-3 text-rose-600 dark:text-rose-400">Cons / Risk</th>
                    <th className="py-3 pl-4">Recommended Mitigation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {solution.tradeOffs.map((row) => (
                    <tr key={row.dimension} className="align-top">
                      <td className="py-4 pr-4 font-semibold text-slate-900 dark:text-white">
                        {row.dimension}
                      </td>
                      <td className="px-4 py-4 text-slate-600 dark:text-slate-300">{row.pros}</td>
                      <td className="px-4 py-4 text-slate-600 dark:text-slate-300">{row.cons}</td>
                      <td className="py-4 pl-4 text-slate-600 dark:text-slate-300">
                        {row.mitigation}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Expected ROI / KPIs */}
          <section
            id="kpis"
            className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/50"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Expected ROI &amp; Target KPIs
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {solution.expectedRoiKpis.map((kpi) => (
                <div
                  key={kpi.metric}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0B0F19]"
                >
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {kpi.metric}
                  </p>
                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <span className="font-mono text-sm text-slate-500 line-through">
                      {kpi.baseline}
                    </span>
                    <span className="font-mono text-lg font-bold text-slate-900 dark:text-white">
                      {kpi.target}
                    </span>
                  </div>
                  <span className="mt-2 inline-block rounded-md bg-emerald-500/10 px-2 py-0.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    {kpi.improvement}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Readiness Checklist */}
          <section
            id="readiness"
            className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/50"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Pre-Execution Readiness Gates
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Save this blueprint to your Action Plan to interactively check off these gates and
              attach internal owner notes.
            </p>
            <ul className="mt-4 space-y-2.5">
              {solution.readinessChecklist.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
              <ActionPlanButton solutionId={solution.id} />
            </div>
          </section>

          {/* Related Domain Blueprints */}
          {relatedSolutions.length > 0 && (
            <section className="rounded-2xl border border-slate-200 bg-slate-100/70 p-6 dark:border-slate-800 dark:bg-slate-900/30">
              <h2 className="text-sm font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-400">
                Related in {solution.domain}
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {relatedSolutions.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/solutions/${rel.slug}`}
                    className="group rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-indigo-500/40 dark:border-slate-800 dark:bg-[#0B0F19]"
                  >
                    <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400">
                      {rel.id}
                    </span>
                    <h3 className="mt-1 text-sm font-semibold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-300">
                      {rel.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
