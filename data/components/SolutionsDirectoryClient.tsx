'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Clock,
  Filter,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import { ActionPlanButton } from '@/components/ActionPlanButton';
import { IT_DOMAINS, IT_SOLUTIONS } from '@/data/itSolutions';
import { getSeverityBadgeClasses } from '@/lib/formatters';
import type { CompanySize, ITDomain, SeverityLevel } from '@/lib/types';

interface SolutionsDirectoryClientProps {
  initialDomain?: string;
}

const SEVERITIES: SeverityLevel[] = ['Critical', 'High', 'Moderate'];
const COMPANY_SIZES: CompanySize[] = ['Startup', 'Mid-Market', 'Enterprise'];

function isValidDomain(value: string | undefined): value is ITDomain {
  return IT_DOMAINS.some((d) => d.name === value);
}

export function SolutionsDirectoryClient({ initialDomain }: SolutionsDirectoryClientProps) {
  const [selectedDomain, setSelectedDomain] = useState<'All' | ITDomain>(
    isValidDomain(initialDomain) ? initialDomain : 'All',
  );
  const [selectedSeverity, setSelectedSeverity] = useState<'All' | SeverityLevel>('All');
  const [selectedSize, setSelectedSize] = useState<'All' | CompanySize>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSolutions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return IT_SOLUTIONS.filter((solution) => {
      if (selectedDomain !== 'All' && solution.domain !== selectedDomain) {
        return false;
      }
      if (selectedSeverity !== 'All' && solution.severity !== selectedSeverity) {
        return false;
      }
      if (selectedSize !== 'All' && !solution.companySizes.includes(selectedSize)) {
        return false;
      }
      if (query.length > 0) {
        const searchableText = [
          solution.id,
          solution.title,
          solution.domain,
          solution.executiveSummary,
          solution.recommendedArchitecture,
          ...solution.rootCauses,
          ...solution.recommendedTools.map((t) => `${t.name} ${t.category}`),
        ]
          .join(' ')
          .toLowerCase();
        if (!searchableText.includes(query)) {
          return false;
        }
      }
      return true;
    });
  }, [searchQuery, selectedDomain, selectedSeverity, selectedSize]);

  const hasActiveFilters =
    selectedDomain !== 'All' ||
    selectedSeverity !== 'All' ||
    selectedSize !== 'All' ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    setSelectedDomain('All');
    setSelectedSeverity('All');
    setSelectedSize('All');
    setSearchQuery('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-8 md:flex-row md:items-end dark:border-slate-800">
        <div>
          <span className="font-mono text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
            Enterprise Blueprint Library
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            IT Challenges &amp; Solutions Directory
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Filter {IT_SOLUTIONS.length} production-tested remediation playbooks by domain,
            operational severity, organization tier, or architecture stack.
          </p>
        </div>

        <Link
          href="/diagnostic"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-2.5 text-sm font-semibold text-indigo-700 transition-colors hover:bg-indigo-500/20 dark:text-indigo-300"
        >
          <Sparkles className="h-4 w-4" />
          <span>Need tailored priorities? Run Diagnostic</span>
        </Link>
      </div>

      {/* Filter Control Bar */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {/* Search Input */}
          <div className="lg:col-span-5">
            <label
              htmlFor="solution-search"
              className="mb-1.5 block text-xs font-semibold text-slate-600 uppercase dark:text-slate-400"
            >
              Keyword or Tool Search
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="solution-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Kubernetes, Zero-Trust, CDC, RAG, FinOps..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100 dark:focus:border-indigo-400"
              />
            </div>
          </div>

          {/* Domain Filter */}
          <div className="lg:col-span-3">
            <label
              htmlFor="domain-filter"
              className="mb-1.5 block text-xs font-semibold text-slate-600 uppercase dark:text-slate-400"
            >
              IT Domain
            </label>
            <select
              id="domain-filter"
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value as 'All' | ITDomain)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100"
            >
              <option value="All">All 6 Domains</option>
              {IT_DOMAINS.map((domain) => (
                <option key={domain.name} value={domain.name}>
                  {domain.name}
                </option>
              ))}
            </select>
          </div>

          {/* Severity Filter */}
          <div className="lg:col-span-2">
            <label
              htmlFor="severity-filter"
              className="mb-1.5 block text-xs font-semibold text-slate-600 uppercase dark:text-slate-400"
            >
              Severity
            </label>
            <select
              id="severity-filter"
              value={selectedSeverity}
              onChange={(e) => setSelectedSeverity(e.target.value as 'All' | SeverityLevel)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100"
            >
              <option value="All">All Levels</option>
              {SEVERITIES.map((severity) => (
                <option key={severity} value={severity}>
                  {severity}
                </option>
              ))}
            </select>
          </div>

          {/* Company Size Filter */}
          <div className="lg:col-span-2">
            <label
              htmlFor="size-filter"
              className="mb-1.5 block text-xs font-semibold text-slate-600 uppercase dark:text-slate-400"
            >
              Company Size
            </label>
            <select
              id="size-filter"
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value as 'All' | CompanySize)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100"
            >
              <option value="All">All Tiers</option>
              {COMPANY_SIZES.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Status Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <Filter className="h-3.5 w-3.5 text-indigo-500" />
            <span>
              Showing{' '}
              <strong className="font-mono text-slate-900 dark:text-white">
                {filteredSolutions.length}
              </strong>{' '}
              of {IT_SOLUTIONS.length} enterprise blueprints
            </span>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset all filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {filteredSolutions.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900/40">
          <p className="text-base font-semibold text-slate-900 dark:text-white">
            No blueprints match your current filter combination.
          </p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Try clearing one or more filters or broadening your search keyword.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filteredSolutions.map((solution) => (
            <article
              key={solution.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-indigo-500/40 hover:shadow-lg hover:shadow-indigo-500/5 dark:border-slate-800 dark:bg-slate-900/55 dark:hover:border-indigo-500/50"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {solution.id}
                    </span>
                    <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                      {solution.domain}
                    </span>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getSeverityBadgeClasses(solution.severity)}`}
                  >
                    {solution.severity} Severity
                  </span>
                </div>

                <Link href={`/solutions/${solution.slug}`} className="group block">
                  <h2 className="mt-4 text-xl font-bold tracking-tight text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-300">
                    {solution.title}
                  </h2>
                </Link>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {solution.executiveSummary}
                </p>

                {/* Metadata Chips */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    {solution.estimatedTimeline}
                  </span>
                  <span className="inline-flex items-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    {solution.estimatedSavingsRange}
                  </span>
                  {solution.companySizes.map((size) => (
                    <span
                      key={size}
                      className="rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400"
                    >
                      {size}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                <ActionPlanButton solutionId={solution.id} compact />
                <Link
                  href={`/solutions/${solution.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
                >
                  <span>Inspect Blueprint</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
