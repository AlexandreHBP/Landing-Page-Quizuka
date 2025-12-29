/**
 * StepCard component for "How It Works" section
 * Displays numbered steps with icon, title, and description
 */

import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StepCardProps {
  number: number;
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
  isLast?: boolean;
}

export function StepCard({
  number,
  icon: Icon,
  title,
  description,
  className,
  isLast = false,
}: StepCardProps) {
  return (
    <div className={cn('relative flex flex-col items-center text-center', className)}>
      {/* Connector line - hidden on last item and mobile */}
      {!isLast && (
        <div className="absolute top-12 left-1/2 hidden h-0.5 w-full bg-gradient-to-r from-primary-200 to-primary-100 lg:block" />
      )}

      {/* Step number badge */}
      <div className="relative z-10 mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg">
        <span className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-accent-500 text-sm font-bold text-white shadow">
          {number}
        </span>
        <Icon className="h-10 w-10" aria-hidden="true" />
      </div>

      {/* Content */}
      <h3 className="mb-2 text-xl font-semibold text-neutral-900">{title}</h3>
      <p className="text-neutral-600 leading-relaxed max-w-xs">{description}</p>
    </div>
  );
}
