/**
 * FeatureCard component for displaying benefits/features
 * Shows an icon, title, and description in a card format
 */

import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  className,
}: FeatureCardProps) {
  return (
    <div
      className={cn(
        'group rounded-2xl bg-white p-6 shadow-sm border border-neutral-100 transition-all duration-300 hover:shadow-lg hover:border-primary-100 hover:-translate-y-1',
        className
      )}
    >
      <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-primary-100 p-3 text-primary-600 transition-colors group-hover:bg-primary-600 group-hover:text-white">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mb-2 text-xl font-semibold text-neutral-900">{title}</h3>
      <p className="text-neutral-600 leading-relaxed">{description}</p>
    </div>
  );
}
