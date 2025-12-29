/**
 * PricingCard component for displaying pricing plans
 * Shows plan name, price, features, and CTA button
 */

import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './Button';
import { Badge } from './Badge';
import type { PricingPlan } from '@/types';

interface PricingCardProps {
  plan: PricingPlan;
  billingPeriod: 'monthly' | 'yearly';
  className?: string;
}

export function PricingCard({
  plan,
  billingPeriod,
  className,
}: PricingCardProps) {
  const price =
    billingPeriod === 'monthly' ? plan.price.monthly : plan.price.yearly;
  const monthlyPrice =
    billingPeriod === 'yearly'
      ? Math.round(plan.price.yearly / 12)
      : plan.price.monthly;

  return (
    <div
      className={cn(
        'relative rounded-2xl bg-white p-8 shadow-sm border-2 transition-all duration-300',
        plan.highlighted
          ? 'border-primary-500 shadow-lg scale-105'
          : 'border-neutral-100 hover:border-primary-200 hover:shadow-md',
        className
      )}
    >
      {/* Popular badge */}
      {plan.highlighted && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <Badge variant="primary">Mais popular</Badge>
        </div>
      )}

      {/* Plan info */}
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-neutral-900 mb-2">
          {plan.name}
        </h3>
        <p className="text-neutral-500 text-sm">{plan.description}</p>
      </div>

      {/* Price */}
      <div className="text-center mb-6">
        {price === 0 ? (
          <div className="flex items-baseline justify-center">
            <span className="text-4xl font-bold text-neutral-900">Gratis</span>
          </div>
        ) : (
          <>
            <div className="flex items-baseline justify-center">
              <span className="text-lg text-neutral-500">R$</span>
              <span className="text-4xl font-bold text-neutral-900 mx-1">
                {monthlyPrice}
              </span>
              <span className="text-neutral-500">/mes</span>
            </div>
            {billingPeriod === 'yearly' && (
              <p className="text-sm text-accent-600 mt-1">
                R$ {price}/ano (2 meses gratis)
              </p>
            )}
          </>
        )}
      </div>

      {/* Features */}
      <ul className="space-y-3 mb-8">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <Check
              className="h-5 w-5 text-accent-500 flex-shrink-0 mr-3 mt-0.5"
              aria-hidden="true"
            />
            <span className="text-neutral-600">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA Button */}
      <Button
        variant={plan.highlighted ? 'accent' : 'secondary'}
        size="lg"
        className="w-full"
      >
        {plan.cta}
      </Button>
    </div>
  );
}
