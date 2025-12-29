/**
 * Personas data for target audience section
 * Describes the three main user profiles of Quizuka
 */

import { GraduationCap, Building2, Users } from 'lucide-react';
import type { Persona } from '@/types';

export const personasData: Persona[] = [
  {
    id: 'educators',
    icon: GraduationCap,
    name: 'Educadores',
    description: 'Professores, tutores e instituicoes de ensino',
    useCases: [
      'Avaliacoes e provas online',
      'Exercicios interativos',
      'Gamificacao do aprendizado',
      'Acompanhamento de alunos',
    ],
    benefits: [
      'Correcao automatica',
      'Economia de tempo',
      'Maior engajamento',
      'Relatorios detalhados',
    ],
  },
  {
    id: 'companies',
    icon: Building2,
    name: 'Empresas',
    description: 'RH, T&D e gestores de equipes',
    useCases: [
      'Treinamentos corporativos',
      'Avaliacoes de conhecimento',
      'Onboarding de funcionarios',
      'Certificacoes internas',
    ],
    benefits: [
      'Escala de treinamentos',
      'Metricas de aprendizado',
      'Reducao de custos',
      'Padronizacao de conteudo',
    ],
  },
  {
    id: 'users',
    icon: Users,
    name: 'Usuarios',
    description: 'Criadores de conteudo e entusiastas',
    useCases: [
      'Quizzes para redes sociais',
      'Enquetes e pesquisas',
      'Quizzes de conhecimento',
      'Entretenimento',
    ],
    benefits: [
      'Facil de usar',
      'Compartilhamento simples',
      'Plano gratuito disponivel',
      'Templates prontos',
    ],
  },
];
