/**
 * PersonaCard component for displaying target audience personas
 * Shows persona icon, name, description, use cases, and benefits
 */

import { LucideIcon, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PersonaCardProps {
  icon: LucideIcon;
  name: string;
  description: string;
  useCases: string[];
  benefits: string[];
  className?: string;
}

export function PersonaCard({
  icon: Icon,
  name,
  description,
  useCases,
  benefits,
  className,
}: PersonaCardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl bg-white p-6 shadow-sm border border-neutral-100 transition-all duration-300 hover:shadow-lg hover:border-primary-100',
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center mb-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-100 text-primary-600">
          <Icon className="h-7 w-7" aria-hidden="true" />
        </div>
        <div className="ml-4">
          <h3 className="text-xl font-semibold text-neutral-900">{name}</h3>
          <p className="text-sm text-neutral-500">{description}</p>
        </div>
      </div>

      {/* Use cases */}
      <div className="mb-4">
        <h4 className="text-sm font-semibold text-neutral-700 mb-2">
          Casos de uso:
        </h4>
        <ul className="space-y-1">
          {useCases.map((useCase, index) => (
            <li
              key={index}
              className="flex items-center text-sm text-neutral-600"
            >
              <CheckCircle2
                className="h-4 w-4 text-accent-500 mr-2 flex-shrink-0"
                aria-hidden="true"
              />
              {useCase}
            </li>
          ))}
        </ul>
      </div>

      {/* Benefits */}
      <div>
        <h4 className="text-sm font-semibold text-neutral-700 mb-2">
          Beneficios:
        </h4>
        <ul className="space-y-1">
          {benefits.map((benefit, index) => (
            <li
              key={index}
              className="flex items-center text-sm text-neutral-600"
            >
              <CheckCircle2
                className="h-4 w-4 text-primary-500 mr-2 flex-shrink-0"
                aria-hidden="true"
              />
              {benefit}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
