/**
 * Steps data for "How It Works" section
 * Describes the process of using Quizuka in simple steps
 */

import { PenLine, Share2, BarChart2, Trophy } from 'lucide-react';
import type { Step } from '@/types';

export const stepsData: Step[] = [
  {
    number: 1,
    icon: PenLine,
    title: 'Crie seu quiz',
    description:
      'Use nosso editor intuitivo para criar perguntas, adicionar imagens e definir respostas corretas.',
  },
  {
    number: 2,
    icon: Share2,
    title: 'Compartilhe',
    description:
      'Envie o link do quiz por email, WhatsApp, redes sociais ou incorpore em seu site.',
  },
  {
    number: 3,
    icon: BarChart2,
    title: 'Acompanhe resultados',
    description:
      'Veja em tempo real quem respondeu, as notas e os pontos de maior dificuldade.',
  },
  {
    number: 4,
    icon: Trophy,
    title: 'Melhore sempre',
    description:
      'Use os insights dos relatorios para aprimorar seus conteudos e aumentar o engajamento.',
  },
];
