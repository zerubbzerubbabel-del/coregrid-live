import type { ActionPlanWorkspace, SavedActionItem } from '@/lib/types';

const STORAGE_KEY = 'coregrid_executive_action_plan_v1';
export const ACTION_PLAN_EVENT = 'coregrid-action-plan-updated';

export const DEFAULT_ACTION_PLAN: ActionPlanWorkspace = {
  organizationName: 'Enterprise Technology Steering Committee',
  briefTitle: 'FY2027 Infrastructure Modernization & Resilience Brief',
  executiveOwner: 'Office of the CTO / Enterprise Architecture',
  items: [],
};

export function loadActionPlan(): ActionPlanWorkspace {
  if (typeof window === 'undefined') {
    return DEFAULT_ACTION_PLAN;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_ACTION_PLAN;
    }
    const parsed = JSON.parse(raw) as Partial<ActionPlanWorkspace>;
    return {
      organizationName: parsed.organizationName ?? DEFAULT_ACTION_PLAN.organizationName,
      briefTitle: parsed.briefTitle ?? DEFAULT_ACTION_PLAN.briefTitle,
      executiveOwner: parsed.executiveOwner ?? DEFAULT_ACTION_PLAN.executiveOwner,
      items: Array.isArray(parsed.items) ? parsed.items : [],
    };
  } catch {
    return DEFAULT_ACTION_PLAN;
  }
}

export function saveActionPlan(workspace: ActionPlanWorkspace): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
    window.dispatchEvent(new CustomEvent(ACTION_PLAN_EVENT));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function isSolutionInActionPlan(solutionId: string): boolean {
  const plan = loadActionPlan();
  return plan.items.some((item) => item.solutionId === solutionId);
}

export function addSolutionToActionPlan(solutionId: string): ActionPlanWorkspace {
  const plan = loadActionPlan();
  if (plan.items.some((item) => item.solutionId === solutionId)) {
    return plan;
  }

  const nextItem: SavedActionItem = {
    solutionId,
    addedAt: new Date().toISOString(),
    notes: '',
    completedChecklistIndices: [],
  };

  const updated: ActionPlanWorkspace = {
    ...plan,
    items: [...plan.items, nextItem],
  };
  saveActionPlan(updated);
  return updated;
}

export function removeSolutionFromActionPlan(solutionId: string): ActionPlanWorkspace {
  const plan = loadActionPlan();
  const updated: ActionPlanWorkspace = {
    ...plan,
    items: plan.items.filter((item) => item.solutionId !== solutionId),
  };
  saveActionPlan(updated);
  return updated;
}

export function toggleSolutionInActionPlan(solutionId: string): {
  added: boolean;
  workspace: ActionPlanWorkspace;
} {
  const exists = isSolutionInActionPlan(solutionId);
  if (exists) {
    return {
      added: false,
      workspace: removeSolutionFromActionPlan(solutionId),
    };
  }
  return {
    added: true,
    workspace: addSolutionToActionPlan(solutionId),
  };
}

export function updateActionItemNotes(solutionId: string, notes: string): ActionPlanWorkspace {
  const plan = loadActionPlan();
  const updated: ActionPlanWorkspace = {
    ...plan,
    items: plan.items.map((item) =>
      item.solutionId === solutionId ? { ...item, notes } : item,
    ),
  };
  saveActionPlan(updated);
  return updated;
}

export function toggleActionChecklistItem(
  solutionId: string,
  checklistIndex: number,
): ActionPlanWorkspace {
  const plan = loadActionPlan();
  const updated: ActionPlanWorkspace = {
    ...plan,
    items: plan.items.map((item) => {
      if (item.solutionId !== solutionId) return item;
      const exists = item.completedChecklistIndices.includes(checklistIndex);
      const nextIndices = exists
        ? item.completedChecklistIndices.filter((idx) => idx !== checklistIndex)
        : [...item.completedChecklistIndices, checklistIndex];
      return { ...item, completedChecklistIndices: nextIndices };
    }),
  };
  saveActionPlan(updated);
  return updated;
}
