import type { Metadata } from 'next';
import { CalculatorClient } from '@/components/CalculatorClient';

export const metadata: Metadata = {
  title: 'IT ROI & Downtime Cost Calculator | CoreGrid',
  description:
    'Interactive financial modeling for engineering bottleneck cost-of-inaction ROI and enterprise incident downtime risk.',
};

export default function CalculatorPage() {
  return <CalculatorClient />;
}
