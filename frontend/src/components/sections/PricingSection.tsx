/**
 * PricingSection component - displays pricing plans
 * Shows plan cards with toggle between monthly/yearly billing
 */

'use client';

import { useState } from 'react';
import { Container } from '@/components/layout/Container';
import { PricingCard } from '@/components/ui/PricingCard';
import { pricingData } from '@/data/pricing';
import { cn } from '@/lib/utils';

export function PricingSection() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>(
    'monthly'
  );

  return (
    <section id="planos" className="section-padding bg-neutral-50">
      <Container>
        {/* Section header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="section-title">Planos e precos</h2>
          <p className="section-subtitle">
            Escolha o plano ideal para suas necessidades. Comece gratis e faca
            upgrade quando precisar.
          </p>

          {/* Billing toggle */}
          <div className="mt-8 inline-flex items-center rounded-full bg-white p-1 shadow-sm border border-neutral-200">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={cn(
                'px-6 py-2 rounded-full text-sm font-medium transition-all',
                billingPeriod === 'monthly'
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'text-neutral-600 hover:text-neutral-900'
              )}
            >
              Mensal
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={cn(
                'px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2',
                billingPeriod === 'yearly'
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'text-neutral-600 hover:text-neutral-900'
              )}
            >
              Anual
              <span
                className={cn(
                  'text-xs px-2 py-0.5 rounded-full',
                  billingPeriod === 'yearly'
                    ? 'bg-accent-500 text-white'
                    : 'bg-accent-100 text-accent-700'
                )}
              >
                -20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start max-w-5xl mx-auto">
          {pricingData.map((plan, index) => (
            <PricingCard
              key={index}
              plan={plan}
              billingPeriod={billingPeriod}
            />
          ))}
        </div>

        {/* Additional info */}
        <p className="text-center text-neutral-500 text-sm mt-10">
          Todos os planos incluem suporte tecnico e atualizacoes gratuitas.
          <br />
          Precisa de um plano personalizado?{' '}
          <a href="#" className="text-primary-600 hover:underline">
            Fale conosco
          </a>
        </p>
      </Container>
    </section>
  );
}
