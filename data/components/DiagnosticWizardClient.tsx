'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { ActionPlanButton } from '@/components/ActionPlanButton';
import {
  computeDiagnosticSummary,
  DIAGNOSTIC_QUESTIONS,
} from '@/data/diagnosticQuestions';
import { addSolutionToActionPlan } from '@/lib/actionPlanStorage';
import { getSeverityBadgeClasses } from '@/lib/formatters';

export function DiagnosticWizardClient() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [addedAllBanner, setAddedAllBanner] = useState(false);

  const activeQuestion = DIAGNOSTIC_QUESTIONS[currentStep];
  const selectedOptionId = activeQuestion ? answers[activeQuestion.id] : undefined;
  const answeredCount = DIAGNOSTIC_QUESTIONS.filter((q) => Boolean(answers[q.id])).length;
  const allAnswered = answeredCount === DIAGNOSTIC_QUESTIONS.length;

  const summary = useMemo(() => {
    if (!showResults) return null;
    return computeDiagnosticSummary(answers);
  }, [answers, showResults]);

  const handleSelectOption = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleNext = () => {
    if (currentStep < DIAGNOSTIC_QUESTIONS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else if (allAnswered) {
      setShowResults(true);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentStep(0);
    setShowResults(false);
    setAddedAllBanner(false);
  };

  const handleAddAllRecommended = () => {
    if (!summary) return;
    for (const sol of summary.recommendedSolutions) {
      addSolutionToActionPlan(sol.id);
    }
    setAddedAllBanner(true);
  };

  if (showResults && summary) {
    const scoreTone =
      summary.overallScore < 40
        ? 'text-rose-500 border-rose-500/30 bg-rose-500/10'
        : summary.overallScore < 65
          ? 'text-amber-500 border-amber-500/30 bg-amber-500/10'
          : summary.overallScore < 85
            ? 'text-indigo-500 border-indigo-500/30 bg-indigo-500/10'
            : 'text-emerald-500 border-emerald-500/30 bg-emerald-500/10';

    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6 dark:border-slate-800">
          <div>
            <span className="font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              Diagnostic Report Generated
            </span>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              IT Health &amp; Risk Assessment
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Retake Assessment</span>
            </button>
            <Link
              href="/calculator"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              <span>Quantify Savings in ROI Calculator</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Score Overview & Category Breakdown */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900/60">
            <div>
              <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Weighted Composite Score
              </span>
              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-mono text-6xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {summary.overallScore}
                </span>
                <span className="font-mono text-xl text-slate-400">/ 100</span>
              </div>

              <div
                className={`mt-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${scoreTone}`}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{summary.riskTier}</span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Scored across cloud unit economics, zero-trust posture, delivery pipelines,
                architectural decoupling, AI governance, and operational tooling resilience.
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 uppercase dark:text-amber-300">
                <AlertTriangle className="h-4 w-4" />
                <span>Top Vulnerability Focus Areas</span>
              </div>
              <ul className="mt-2.5 space-y-1.5 text-sm font-medium text-slate-800 dark:text-slate-200">
                {summary.topVulnerabilities.map((vuln, idx) => (
                  <li key={vuln} className="flex items-center gap-2">
                    <span className="font-mono text-xs text-amber-600 dark:text-amber-400">
                      0{idx + 1}.
                    </span>
                    <span>{vuln}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900/60">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Maturity Breakdown by Pillar
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Scores below 65 indicate material operational drag or elevated security exposure.
            </p>

            <div className="mt-6 space-y-5">
              {summary.categoryScores.map((cat) => {
                const barColor =
                  cat.score < 40
                    ? 'bg-rose-500'
                    : cat.score < 65
                      ? 'bg-amber-500'
                      : cat.score < 85
                        ? 'bg-indigo-500'
                        : 'bg-emerald-500';
                const statusBadge =
                  cat.status === 'Critical'
                    ? 'text-rose-600 dark:text-rose-400 bg-rose-500/10'
                    : cat.status === 'At Risk'
                      ? 'text-amber-600 dark:text-amber-300 bg-amber-500/10'
                      : cat.status === 'Stable'
                        ? 'text-indigo-600 dark:text-indigo-300 bg-indigo-500/10'
                        : 'text-emerald-600 dark:text-emerald-300 bg-emerald-500/10';

                return (
                  <div key={cat.category}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {cat.category}
                      </span>
                      <div className="flex items-center gap-2">
                        <span
                          className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${statusBadge}`}
                        >
                          {cat.status}
                        </span>
                        <span className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                          {cat.score}%
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                        style={{ width: `${cat.score}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recommended Top 3 Blueprints */}
        <div className="mt-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                Prioritized Remediation Queue
              </span>
              <h2 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                Top 3 Recommended Solutions for Your Stack
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleAddAllRecommended}
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
              >
                <BookmarkCheck className="h-4 w-4" />
                <span>
                  {addedAllBanner ? 'All 3 Saved to Action Plan' : 'Add All 3 to Action Plan'}
                </span>
              </button>
              {addedAllBanner && (
                <Link
                  href="/action-plan"
                  className="text-xs font-semibold text-indigo-600 underline-offset-4 hover:underline dark:text-indigo-400"
                >
                  Open Action Plan →
                </Link>
              )}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {summary.recommendedSolutions.map((sol, idx) => (
              <div
                key={sol.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                      Priority #0{idx + 1} • {sol.id}
                    </span>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${getSeverityBadgeClasses(sol.severity)}`}
                    >
                      {sol.severity}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                    {sol.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {sol.domain} • {sol.estimatedTimeline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {sol.executiveSummary}
                  </p>
                </div>

                <div className="mt-6 space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <div className="flex items-center justify-between gap-2">
                    <ActionPlanButton solutionId={sol.id} compact />
                    <Link
                      href={`/solutions/${sol.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
                    >
                      <span>View Roadmap</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <span className="font-mono text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
          6-Step Weighted Maturity Diagnostic
        </span>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Enterprise IT Bottleneck Assessment
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Answer six operational questions to compute your weighted IT Health &amp; Risk Score
          (0–100) and surface your highest-leverage remediation blueprints.
        </p>
      </div>

      {/* Step Indicator */}
      <div className="mt-8">
        <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
          <span>
            Step {currentStep + 1} of {DIAGNOSTIC_QUESTIONS.length}
          </span>
          <span className="font-mono">
            {answeredCount}/{DIAGNOSTIC_QUESTIONS.length} Answered
          </span>
        </div>
        <div className="mt-2 grid grid-cols-6 gap-2">
          {DIAGNOSTIC_QUESTIONS.map((q, idx) => {
            const isCurrent = idx === currentStep;
            const isDone = Boolean(answers[q.id]);
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentStep(idx)}
                aria-label={`Jump to question ${idx + 1}: ${q.stepLabel}`}
                className={`h-2 rounded-full transition-all ${
                  isCurrent
                    ? 'bg-indigo-600 dark:bg-indigo-400'
                    : isDone
                      ? 'bg-emerald-500'
                      : 'bg-slate-200 dark:bg-slate-800'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Active Question Card */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/60">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold text-indigo-600 uppercase dark:text-indigo-400">
            {activeQuestion.stepLabel}
          </span>
          <span className="rounded-md bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            Weight: {Math.round(activeQuestion.weight * 100)}%
          </span>
        </div>

        <h2 className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
          {activeQuestion.prompt}
        </h2>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          {activeQuestion.contextHint}
        </p>

        <div className="mt-6 space-y-3">
          {activeQuestion.options.map((option) => {
            const isSelected = selectedOptionId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => handleSelectOption(activeQuestion.id, option.id)}
                className={`w-full rounded-xl border p-4 text-left transition-all ${
                  isSelected
                    ? 'border-indigo-500 bg-indigo-500/10 ring-1 ring-indigo-500'
                    : 'border-slate-200 bg-slate-50/70 hover:border-indigo-400/50 hover:bg-slate-100/70 dark:border-slate-800 dark:bg-[#0B0F19] dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {option.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {option.description}
                    </p>
                  </div>
                  <div
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-600 text-white'
                        : 'border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {isSelected && <CheckCircle2 className="h-3.5 w-3.5" />}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Navigation Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-6 dark:border-slate-800">
          <button
            type="button"
            disabled={currentStep === 0}
            onClick={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            disabled={!selectedOptionId}
            onClick={handleNext}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>
              {currentStep === DIAGNOSTIC_QUESTIONS.length - 1
                ? 'Generate Risk Assessment'
                : 'Continue'}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
