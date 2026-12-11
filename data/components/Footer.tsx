import Link from 'next/link';
import { ArrowUpRight, Grid2x2, ShieldCheck } from 'lucide-react';
import { IT_DOMAINS } from '@/data/itSolutions';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800/80 dark:bg-[#080B13]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <Grid2x2 className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                  CoreGrid
                </span>
                <span className="block text-[11px] font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">
                  Enterprise IT Advisory
                </span>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Independent architectural research, financial risk modeling, and executable remediation
              blueprints for CIOs, VPs of Engineering, and Platform Leaders.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>SOC2, ISO-27001 &amp; FinOps Aligned</span>
            </div>
          </div>

          {/* Domains Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase dark:text-slate-200">
              IT Research Domains
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {IT_DOMAINS.map((domain) => (
                <li key={domain.name}>
                  <Link
                    href={`/solutions?domain=${encodeURIComponent(domain.name)}`}
                    className="text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                  >
                    {domain.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Decision Tools Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase dark:text-slate-200">
              Interactive Tools
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/solutions"
                  className="text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                >
                  Challenges &amp; Solutions Directory
                </Link>
              </li>
              <li>
                <Link
                  href="/diagnostic"
                  className="text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                >
                  IT Bottleneck Diagnostic
                </Link>
              </li>
              <li>
                <Link
                  href="/calculator"
                  className="text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                >
                  ROI &amp; Downtime Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/action-plan"
                  className="text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                >
                  Executive Action Plan Brief
                </Link>
              </li>
            </ul>
          </div>

          {/* Advisory Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase dark:text-slate-200">
              Governance
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/methodology"
                  className="text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                >
                  Scoring Methodology
                </Link>
              </li>
              <li>
                <Link
                  href="/methodology#inquiry"
                  className="inline-flex items-center gap-1 text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                >
                  <span>Request Briefing</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800/80 dark:text-slate-500">
          <p>© {new Date().getFullYear()} CoreGrid Enterprise Research &amp; Architecture. All rights reserved.</p>
          <p className="font-mono">Benchmark Dataset v2026.4 • Zero-Cookie Local Workspace</p>
        </div>
      </div>
    </footer>
  );
}
