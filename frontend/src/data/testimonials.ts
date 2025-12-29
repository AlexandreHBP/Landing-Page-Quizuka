/**
 * Testimonials data for social proof section
 * Contains customer testimonials with quotes and author info
 */

import type { Testimonial } from '@/types';

export const testimonialsData: Testimonial[] = [
  {
    id: '1',
    quote:
      'O Quizuka revolucionou a forma como avalio meus alunos. A correcao automatica me economiza horas toda semana, e os relatorios me ajudam a identificar onde cada aluno precisa de mais atencao.',
    name: 'Prof. Eduardo Santos',
    role: 'Professor de Matematica',
    company: 'Colegio Sao Paulo',
  },
  {
    id: '2',
    quote:
      'Implementamos o Quizuka para nossos treinamentos corporativos e os resultados foram incriveis. O engajamento da equipe aumentou 40% e conseguimos medir a eficacia dos treinamentos de forma objetiva.',
    name: 'Mariana Costa',
    role: 'Gerente de T&D',
    company: 'TechCorp Brasil',
  },
  {
    id: '3',
    quote:
      'Uso o Quizuka para criar conteudo interativo nas minhas redes sociais. Meus seguidores adoram participar dos quizzes e o engajamento das minhas postagens triplicou!',
    name: 'Carlos Oliveira',
    role: 'Criador de Conteudo',
    company: '@carlosteach',
  },
];
