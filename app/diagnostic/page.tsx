import type { Metadata } from 'next';
import { DiagnosticWizardClient } from '@/components/DiagnosticWizardClient';

export const metadata: Metadata = {
  title: 'IT Bottleneck Diagnostic | CoreGrid',
  description:
    'Interactive 6-step maturity assessment computing your weighted IT Health & Risk Score (0-100) and top remediation priorities.',
};

export default function DiagnosticPage() {
  return <DiagnosticWizardClient />;
}
