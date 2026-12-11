import {
  Brain,
  Cloud,
  GitBranch,
  Layers,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import type { DomainMetadata } from '@/lib/types';

interface DomainIconProps {
  iconKey: DomainMetadata['iconKey'];
  className?: string;
}

export function DomainIcon({ iconKey, className = 'h-5 w-5' }: DomainIconProps) {
  switch (iconKey) {
    case 'cloud':
      return <Cloud className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'brain':
      return <Brain className={className} />;
    case 'git-branch':
      return <GitBranch className={className} />;
    case 'workflow':
      return <Workflow className={className} />;
  }
}

export function getDomainAccentClasses(accent: DomainMetadata['accentColor']): string {
  switch (accent) {
    case 'indigo':
      return 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20';
    case 'emerald':
      return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20';
    case 'amber':
      return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20';
    case 'violet':
      return 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20';
    case 'sky':
      return 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20';
    case 'rose':
      return 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20';
  }
}
