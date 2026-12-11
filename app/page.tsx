import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Compass,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { DomainIcon, getDomainAccentClasses } from '@/components/DomainIcon';
import {
  FEATURED_CASE_STUDY,
  HERO_BENCHMARKS,
  IT_DOMAINS,
  IT_SOLUTIONS,
} from '@/data/itSolutions';

export default function HomePage() {
  const domainCounts = IT_DOMAINS.reduce<Record<string, number>>((acc, domain) => {
    acc[domain.name] = IT_SOLUTIONS.filter((s) => s.domain === domain.name).length;
    return acc;
  }, {});

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white dark:border-slate-800/80 dark:bg-[#0B0F19]">
        <div className="bg-enterprise-grid pointer-events-none absolute inset-0 opacity-70" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-500/20"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>2026 Enterprise Architecture &amp; IT Economics Benchmark</span>
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              Eliminate infrastructure drag.{' '}
              <span className="bg-gradient-to-r from-indigo-500 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">
                Quantify every IT decision.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              CoreGrid equips CTOs, CIOs, and Platform Engineering leaders with peer-reviewed
              remediation blueprints, weighted bottleneck diagnostics, and board-ready ROI models
              across six mission-critical enterprise IT domains.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/solutions"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all hover:bg-indigo-500"
              >
                <span>Explore Solution Library</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/diagnostic"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition-colors hover:border-indigo-500/50 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-indigo-400/50 dark:hover:bg-slate-800"
              >
                <ShieldAlert className="h-4 w-4 text-emerald-500" />
                <span>Run IT Diagnostic</span>
              </Link>
            </div>
          </div>

          {/* Live Industry Impact Metrics */}
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_BENCHMARKS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-slate-200 bg-slate-50/90 p-5 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/60"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {metric.label}
                  </span>
                  <Activity className="h-4 w-4 text-emerald-500" />
                </div>
                <p className="mt-2 font-mono text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {metric.context}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Core IT Domains Overview Grid */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
              Research Taxonomy
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Six Core Enterprise IT Domains
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Select a domain to inspect root causes, 4-phase transformation roadmaps, architectural
              trade-offs, and verified tooling stacks.
            </p>
          </div>
          <Link
            href="/solutions"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
          >
            <span>View all {IT_SOLUTIONS.length} blueprints</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {IT_DOMAINS.map((domain) => (
            <Link
              key={domain.name}
              href={`/solutions?domain=${encodeURIComponent(domain.name)}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-indigo-500/40 hover:shadow-lg hover:shadow-indigo-500/5 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-indigo-500/50"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${getDomainAccentClasses(domain.accentColor)}`}
                  >
                    <DomainIcon iconKey={domain.iconKey} className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-300">
                    {domainCounts[domain.name] ?? 0} Blueprints
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-300">
                  {domain.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {domain.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {domain.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800/80">
                <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  {domain.benchmarkStat}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 group-hover:text-indigo-600 dark:text-slate-300 dark:group-hover:text-indigo-300">
                  Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Case Study Spotlight */}
      <section className="border-y border-slate-200 bg-white py-20 dark:border-slate-800/80 dark:bg-[#0D1322]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
                <TrendingUp className="h-3.5 w-3.5" />
                Featured Case Study Spotlight
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {FEATURED_CASE_STUDY.title}
              </h2>
              <p className="mt-2 text-xs font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">
                {FEATURED_CASE_STUDY.clientProfile}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {FEATURED_CASE_STUDY.summary}
              </p>
            </div>
            <Link
              href="/calculator"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-2.5 text-sm font-semibold text-indigo-700 transition-colors hover:bg-indigo-500/20 dark:text-indigo-300"
            >
              <BarChart3 className="h-4 w-4" />
              <span>Model Your ROI</span>
            </Link>
          </div>

          {/* KPI Strip */}
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {FEATURED_CASE_STUDY.kpis.map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/70"
              >
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {kpi.label}
                </span>
                <p className="mt-2 font-mono text-2xl font-bold text-slate-900 dark:text-white">
                  {kpi.value}
                </p>
                <span className="mt-1 inline-block rounded-md bg-emerald-500/10 px-2 py-0.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  {kpi.delta}
                </span>
              </div>
            ))}
          </div>

          {/* Before / After Architectural Transformation */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold tracking-wide text-rose-700 uppercase dark:text-rose-300">
                  Before Transformation
                </h3>
                <span className="rounded-full bg-rose-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-rose-700 dark:text-rose-300">
                  Legacy Baseline
                </span>
              </div>
              <ul className="mt-4 space-y-3">
                {FEATURED_CASE_STUDY.before.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold tracking-wide text-emerald-700 uppercase dark:text-emerald-300">
                  After CoreGrid Architecture
                </h3>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                  24-Week Target State
                </span>
              </div>
              <ul className="mt-4 space-y-3">
                {FEATURED_CASE_STUDY.after.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Workflow Strip */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-100 via-white to-indigo-50/60 p-8 sm:p-12 dark:border-slate-800 dark:from-slate-900 dark:via-[#0F1629] dark:to-indigo-950/40">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-indigo-600 uppercase dark:text-indigo-400">
                <Compass className="h-3.5 w-3.5" />
                Decision Workflow
              </span>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                Turn architectural risk into a board-ready execution brief
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Assess maturity across six weighted criteria, quantify cost-of-inaction savings, and
                compile a printable Executive Action Plan with readiness checklists tailored to your
                engineering organization.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <Link
                href="/diagnostic"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
              >
                <span>Start 6-Step Diagnostic</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/action-plan"
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                Open Action Plan
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
