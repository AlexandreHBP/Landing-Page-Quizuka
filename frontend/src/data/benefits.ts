/**
 * Benefits/Features data for the Quizuka landing page
 * Contains the 4 main differentiators of the platform
 */

import { Zap, Palette, BarChart3, DollarSign } from 'lucide-react';
import type { Benefit } from '@/types';

export const benefitsData: Benefit[] = [
  {
    icon: Zap,
    title: 'Facil de usar',
    description:
      'Crie quizzes em minutos, sem conhecimento tecnico. Interface intuitiva para todos os perfis de usuarios.',
  },
  {
    icon: Palette,
    title: 'Totalmente personalizavel',
    description:
      'Sua marca, suas cores, seu estilo. Personalize cada detalhe dos seus quizzes para combinar com sua identidade visual.',
  },
  {
    icon: BarChart3,
    title: 'Analytics poderoso',
    description:
      'Relatorios detalhados de performance. Entenda o desempenho de cada participante e identifique pontos de melhoria.',
  },
  {
    icon: DollarSign,
    title: 'Preco justo',
    description:
      'Planos acessiveis para todos os tamanhos. Do professor autonomo a grandes empresas, temos o plano ideal para voce.',
  },
];
