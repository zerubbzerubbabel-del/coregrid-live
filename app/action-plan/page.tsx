import type { Metadata } from 'next';
import { ActionPlanClient } from '@/components/ActionPlanClient';

export const metadata: Metadata = {
  title: 'Executive Action Plan & PDF Export | CoreGrid',
  description:
    'Persistent localStorage workspace to organize saved IT remediation blueprints, readiness checklists, and print-ready executive briefs.',
};

export default function ActionPlanPage() {
  return <ActionPlanClient />;
}
