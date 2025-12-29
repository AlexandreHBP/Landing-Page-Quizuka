/**
 * Pricing plans data for the Quizuka landing page
 * Contains the three main subscription tiers
 */

import type { PricingPlan } from '@/types';

export const pricingData: PricingPlan[] = [
  {
    name: 'Starter',
    description: 'Perfeito para comecar',
    price: { monthly: 0, yearly: 0 },
    features: [
      'Ate 3 quizzes ativos',
      'Ate 50 respostas/mes',
      'Relatorios basicos',
      'Suporte por email',
      'Templates gratuitos',
    ],
    cta: 'Comecar gratis',
  },
  {
    name: 'Professional',
    description: 'Para educadores e pequenas empresas',
    price: { monthly: 49, yearly: 470 },
    features: [
      'Quizzes ilimitados',
      'Ate 500 respostas/mes',
      'Personalizacao completa',
      'Relatorios avancados',
      'Exportacao de dados',
      'Suporte prioritario',
      'Remocao da marca Quizuka',
    ],
    highlighted: true,
    cta: 'Comecar teste gratis',
  },
  {
    name: 'Enterprise',
    description: 'Para grandes organizacoes',
    price: { monthly: 199, yearly: 1910 },
    features: [
      'Tudo do Professional',
      'Respostas ilimitadas',
      'API de integracao',
      'SSO/SAML',
      'SLA garantido',
      'Gerente de conta dedicado',
      'Treinamento personalizado',
    ],
    cta: 'Falar com vendas',
  },
];
