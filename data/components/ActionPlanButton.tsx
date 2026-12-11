'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bookmark, BookmarkCheck, Check } from 'lucide-react';
import {
  ACTION_PLAN_EVENT,
  isSolutionInActionPlan,
  toggleSolutionInActionPlan,
} from '@/lib/actionPlanStorage';

interface ActionPlanButtonProps {
  solutionId: string;
  compact?: boolean;
}

export function ActionPlanButton({ solutionId, compact = false }: ActionPlanButtonProps) {
  const [saved, setSaved] = useState(false);
  const [justToggled, setJustToggled] = useState(false);

  useEffect(() => {
    const sync = () => setSaved(isSolutionInActionPlan(solutionId));
    sync();
    window.addEventListener(ACTION_PLAN_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(ACTION_PLAN_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, [solutionId]);

  const handleToggle = () => {
    const result = toggleSolutionInActionPlan(solutionId);
    setSaved(result.added);
    setJustToggled(true);
    window.setTimeout(() => setJustToggled(false), 1800);
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={handleToggle}
        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
          saved
            ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300'
            : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-500/40 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500/50 dark:hover:text-indigo-300'
        }`}
      >
        {saved ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
        <span>{saved ? 'In Action Plan' : 'Save to Plan'}</span>
      </button>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={handleToggle}
        className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
          saved
            ? 'border border-emerald-500/40 bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/25 dark:text-emerald-300'
            : 'bg-indigo-600 text-white shadow-sm hover:bg-indigo-500'
        }`}
      >
        {justToggled && saved ? (
          <Check className="h-4 w-4" />
        ) : saved ? (
          <BookmarkCheck className="h-4 w-4" />
        ) : (
          <Bookmark className="h-4 w-4" />
        )}
        <span>{saved ? 'Saved in Executive Action Plan' : 'Add to Executive Action Plan'}</span>
      </button>

      {saved && (
        <Link
          href="/action-plan"
          className="text-xs font-semibold text-indigo-600 underline-offset-4 hover:underline dark:text-indigo-400"
        >
          Open Action Plan Workspace →
        </Link>
      )}
    </div>
  );
}
