import type { Metadata } from 'next';
import { SolutionsDirectoryClient } from '@/components/SolutionsDirectoryClient';

export const metadata: Metadata = {
  title: 'IT Challenges & Solutions Directory | CoreGrid',
  description:
    'Browse enterprise IT remediation blueprints filtered by domain, severity level, company tier, and tooling stack.',
};

interface SolutionsPageProps {
  searchParams: Promise<{ domain?: string }>;
}

export default async function SolutionsPage({ searchParams }: SolutionsPageProps) {
  const params = await searchParams;
  return <SolutionsDirectoryClient initialDomain={params.domain} />;
}
