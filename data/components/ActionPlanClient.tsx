'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookmarkX,
  CheckSquare,
  ExternalLink,
  FileDown,
  PlusCircle,
  Printer,
  ShieldAlert,
  Square,
  Trash2,
} from 'lucide-react';
import { IT_SOLUTIONS } from '@/data/itSolutions';
import {
  ACTION_PLAN_EVENT,
  addSolutionToActionPlan,
  loadActionPlan,
  removeSolutionFromActionPlan,
  saveActionPlan,
  toggleActionChecklistItem,
  updateActionItemNotes,
} from '@/lib/actionPlanStorage';
import { getSeverityBadgeClasses } from '@/lib/formatters';
import type { ActionPlanWorkspace, ITSolution } from '@/lib/types';

interface EnrichedPlanItem {
  solution: ITSolution;
  notes: string;
  addedAt: string;
  completedChecklistIndices: number[];
}

export function ActionPlanClient() {
  const [workspace, setWorkspace] = useState<ActionPlanWorkspace | null>(null);

  useEffect(() => {
    const sync = () => setWorkspace(loadActionPlan());
    sync();
    window.addEventListener(ACTION_PLAN_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(ACTION_PLAN_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const enrichedItems = useMemo<EnrichedPlanItem[]>(() => {
    if (!workspace) return [];
    const results: EnrichedPlanItem[] = [];
    for (const saved of workspace.items) {
      const solution = IT_SOLUTIONS.find((s) => s.id === saved.solutionId);
      if (solution) {
        results.push({
          solution,
          notes: saved.notes,
          addedAt: saved.addedAt,
          completedChecklistIndices: saved.completedChecklistIndices,
        });
      }
    }
    return results;
  }, [workspace]);

  const readinessStats = useMemo(() => {
    let totalGates = 0;
    let completedGates = 0;
    for (const item of enrichedItems) {
      totalGates += item.solution.readinessChecklist.length;
      completedGates += item.completedChecklistIndices.length;
    }
    const pct = totalGates > 0 ? Math.round((completedGates / totalGates) * 100) : 0;
    return { totalGates, completedGates, pct };
  }, [enrichedItems]);

  const handleMetadataChange = (
    field: 'organizationName' | 'briefTitle' | 'executiveOwner',
    value: string,
  ) => {
    if (!workspace) return;
    const next = { ...workspace, [field]: value };
    setWorkspace(next);
    saveActionPlan(next);
  };

  const handleLoadStarterPlan = () => {
    addSolutionToActionPlan('CG-FIN-01');
    addSolutionToActionPlan('CG-SEC-01');
    addSolutionToActionPlan('CG-DEV-02');
    setWorkspace(loadActionPlan());
  };

  const handleClearAll = () => {
    if (!workspace) return;
    const cleared: ActionPlanWorkspace = { ...workspace, items: [] };
    setWorkspace(cleared);
    saveActionPlan(cleared);
  };

  const handlePrint = () => {
    window.print();
  };

  if (!workspace) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-48 animate-pulse rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/60" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Print-Only Formal Header */}
      <div className="print-only mb-8 hidden border-b-2 border-slate-900 pb-4">
        <p className="font-mono text-xs font-bold tracking-widest uppercase">
          COREGRID EXECUTIVE ARCHITECTURE BRIEF
        </p>
        <h1 className="mt-1 text-2xl font-bold">{workspace.briefTitle}</h1>
        <div className="mt-2 flex flex-wrap gap-6 text-xs">
          <span>
            <strong>Organization:</strong> {workspace.organizationName}
          </span>
          <span>
            <strong>Owner:</strong> {workspace.executiveOwner}
          </span>
          <span>
            <strong>Readiness Progress:</strong> {readinessStats.completedGates}/
            {readinessStats.totalGates} gates ({readinessStats.pct}%)
          </span>
        </div>
      </div>

      {/* Screen Header */}
      <div className="no-print flex flex-col justify-between gap-4 border-b border-slate-200 pb-8 md:flex-row md:items-end dark:border-slate-800">
        <div>
          <span className="font-mono text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
            Persistent Local Workspace
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Executive Action Plan &amp; Brief Export
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Bookmark solutions, track pre-execution readiness gates, record owner notes, and print
            a clean Executive Brief PDF directly from your browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {enrichedItems.length > 0 && (
            <>
              <button
                type="button"
                onClick={handleClearAll}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-500/20 dark:text-rose-300"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear Plan</span>
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-500"
              >
                <Printer className="h-4 w-4" />
                <span>Print / Export Executive Brief</span>
              </button>
            </>
          )}
        </div>
      </div>

      {enrichedItems.length === 0 ? (
        <div className="no-print mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center sm:p-14 dark:border-slate-700 dark:bg-slate-900/40">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-500">
            <BookmarkX className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
            Your Executive Action Plan is currently empty
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600 dark:text-slate-400">
            Save architectural blueprints from the Solutions Directory or run the 6-step IT
            Bottleneck Diagnostic to populate prioritized remediation initiatives here.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              <span>Browse Solution Directory</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/diagnostic"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <ShieldAlert className="h-4 w-4 text-emerald-500" />
              <span>Run IT Diagnostic</span>
            </Link>
            <button
              type="button"
              onClick={handleLoadStarterPlan}
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300"
            >
              <PlusCircle className="h-4 w-4" />
              <span>Load Sample 3-Initiative Plan</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {/* Brief Configuration & Progress Summary */}
          <div className="no-print grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-6 lg:grid-cols-12 dark:border-slate-800 dark:bg-slate-900/60">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-9">
              <div>
                <label
                  htmlFor="brief-org"
                  className="block text-xs font-semibold text-slate-600 uppercase dark:text-slate-400"
                >
                  Organization / Committee
                </label>
                <input
                  id="brief-org"
                  type="text"
                  value={workspace.organizationName}
                  onChange={(e) => handleMetadataChange('organizationName', e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100"
                />
              </div>
              <div>
                <label
                  htmlFor="brief-title"
                  className="block text-xs font-semibold text-slate-600 uppercase dark:text-slate-400"
                >
                  Executive Brief Title
                </label>
                <input
                  id="brief-title"
                  type="text"
                  value={workspace.briefTitle}
                  onChange={(e) => handleMetadataChange('briefTitle', e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100"
                />
              </div>
              <div>
                <label
                  htmlFor="brief-owner"
                  className="block text-xs font-semibold text-slate-600 uppercase dark:text-slate-400"
                >
                  Executive Sponsor / Owner
                </label>
                <input
                  id="brief-owner"
                  type="text"
                  value={workspace.executiveOwner}
                  onChange={(e) => handleMetadataChange('executiveOwner', e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center rounded-xl border border-slate-200 bg-slate-50 p-4 lg:col-span-3 dark:border-slate-800 dark:bg-[#0B0F19]">
              <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                <span>Readiness Gates</span>
                <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  {readinessStats.completedGates}/{readinessStats.totalGates} ({readinessStats.pct}%)
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${readinessStats.pct}%` }}
                />
              </div>
              <p className="mt-2 flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                <FileDown className="h-3.5 w-3.5 text-indigo-500" />
                <span>Auto-saved to browser localStorage</span>
              </p>
            </div>
          </div>

          {/* Saved Solution Cards */}
          <div className="space-y-6">
            {enrichedItems.map((item, idx) => {
              const { solution } = item;
              return (
                <article
                  key={solution.id}
                  className="print-card rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5 dark:border-slate-800">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                          Initiative #{idx + 1} • {solution.id}
                        </span>
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {solution.domain}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getSeverityBadgeClasses(solution.severity)}`}
                        >
                          {solution.severity}
                        </span>
                      </div>

                      <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                        {solution.title}
                      </h2>
                      <p className="mt-1 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                        Timeline: {solution.estimatedTimeline} • Target Impact:{' '}
                        {solution.estimatedSavingsRange}
                      </p>
                    </div>

                    <div className="no-print flex items-center gap-2">
                      <Link
                        href={`/solutions/${solution.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-500/40 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-200"
                      >
                        <span>Full Blueprint</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeSolutionFromActionPlan(solution.id)}
                        aria-label={`Remove ${solution.title} from Action Plan`}
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-500/25 bg-rose-500/10 px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-500/20 dark:text-rose-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {solution.executiveSummary}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {/* Readiness Checklist */}
                    <div>
                      <h3 className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        Pre-Execution Readiness Gates
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {solution.readinessChecklist.map((gate, gateIndex) => {
                          const checked = item.completedChecklistIndices.includes(gateIndex);
                          return (
                            <li key={gate}>
                              <button
                                type="button"
                                onClick={() =>
                                  toggleActionChecklistItem(solution.id, gateIndex)
                                }
                                className="flex w-full items-start gap-2.5 rounded-lg border border-slate-100 bg-slate-50 p-2.5 text-left text-xs transition-colors hover:border-indigo-500/30 dark:border-slate-800 dark:bg-[#0B0F19]"
                              >
                                {checked ? (
                                  <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                                ) : (
                                  <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                                )}
                                <span
                                  className={
                                    checked
                                      ? 'text-slate-500 line-through dark:text-slate-400'
                                      : 'text-slate-700 dark:text-slate-200'
                                  }
                                >
                                  {gate}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    {/* Custom Implementation Notes */}
                    <div>
                      <label
                        htmlFor={`notes-${solution.id}`}
                        className="block text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400"
                      >
                        Internal Implementation &amp; Owner Notes
                      </label>
                      <textarea
                        id={`notes-${solution.id}`}
                        rows={5}
                        value={item.notes}
                        onChange={(e) => updateActionItemNotes(solution.id, e.target.value)}
                        placeholder="Add assigned VP/director owner, target quarter, procurement blockers, or architecture decisions..."
                        className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-[#0B0F19] dark:text-slate-100"
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
