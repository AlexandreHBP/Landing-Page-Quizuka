# Architecture Document - Landing Page Quizuka

## Overview

- **Feature**: Landing Page institucional do Quizuka
- **Scope**: Frontend (Single Page Application / Static Site)
- **Created**: 2025-12-29
- **Requirements file**: `./todo/feature-landing-quizuka.md`
- **Target URL**: https://quizuka.com.br/

---

## Executive Summary

Esta arquitetura define a estrutura tecnica para a primeira landing page do Quizuka, uma plataforma SaaS de quizzes educacionais. O foco principal e conversao de visitantes em usuarios atraves de teste gratis, atendendo tres personas: professores, empresas (RH) e usuarios finais.

---

## Stack Tecnologica Recomendada

### Framework Principal

| Tecnologia | Versao | Justificativa |
|------------|--------|---------------|
| **Next.js** | 14.x (App Router) | SSG/SSR para SEO, performance otimizada, React Server Components |
| **React** | 18.x | Biblioteca de UI padrao do mercado |
| **TypeScript** | 5.x | Type safety, melhor DX e manutencao |

### Estilizacao

| Tecnologia | Versao | Justificativa |
|------------|--------|---------------|
| **Tailwind CSS** | 3.x | Utility-first, rapido desenvolvimento, bundle otimizado |
| **tailwind-merge** | latest | Merge de classes sem conflitos |
| **clsx** | latest | Composicao condicional de classes |

### Animacoes e Interatividade

| Tecnologia | Versao | Justificativa |
|------------|--------|---------------|
| **Framer Motion** | 10.x | Animacoes fluidas e performaticas |
| **Intersection Observer** | nativo | Lazy loading e animacoes on-scroll |

### Icones e Assets

| Tecnologia | Versao | Justificativa |
|------------|--------|---------------|
| **Lucide React** | latest | Icones modernos, tree-shakeable |
| **next/image** | built-in | Otimizacao automatica de imagens |
| **next/font** | built-in | Fonts otimizados sem CLS |

### Ferramentas de Qualidade

| Tecnologia | Versao | Justificativa |
|------------|--------|---------------|
| **ESLint** | 8.x | Linting e padronizacao de codigo |
| **Prettier** | 3.x | Formatacao consistente |
| **Husky** | 8.x | Git hooks para pre-commit |

---

## Estrutura de Arquivos

```
quizuka-landing/
├── public/
│   ├── images/
│   │   ├── hero/
│   │   │   └── hero-illustration.svg
│   │   ├── features/
│   │   │   ├── easy-to-use.svg
│   │   │   ├── customization.svg
│   │   │   ├── analytics.svg
│   │   │   └── pricing.svg
│   │   ├── personas/
│   │   │   ├── teacher.svg
│   │   │   ├── hr-manager.svg
│   │   │   └── user.svg
│   │   ├── testimonials/
│   │   │   └── [avatars]
│   │   └── logo/
│   │       ├── quizuka-logo.svg
│   │       ├── quizuka-logo-white.svg
│   │       └── favicon.ico
│   ├── fonts/
│   │   └── [custom fonts if needed]
│   └── robots.txt
│
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout com metadata
│   │   ├── page.tsx                # Landing page principal
│   │   ├── globals.css             # Estilos globais + Tailwind
│   │   └── not-found.tsx           # Pagina 404
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx          # Navegacao principal
│   │   │   ├── Footer.tsx          # Rodape
│   │   │   └── Container.tsx       # Container responsivo
│   │   │
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx     # RF01 - Banner principal
│   │   │   ├── BenefitsSection.tsx # RF02 - Diferenciais
│   │   │   ├── HowItWorksSection.tsx # RF03 - Como funciona
│   │   │   ├── AudienceSection.tsx # RF04 - Publico-alvo
│   │   │   ├── TestimonialsSection.tsx # RF05 - Depoimentos
│   │   │   ├── PricingSection.tsx  # RF06 - Planos/Precos
│   │   │   ├── FAQSection.tsx      # RF07 - Perguntas frequentes
│   │   │   └── CTASection.tsx      # RF08 - CTA final
│   │   │
│   │   ├── ui/
│   │   │   ├── Button.tsx          # Botao reutilizavel
│   │   │   ├── Card.tsx            # Card generico
│   │   │   ├── Badge.tsx           # Badge/tag
│   │   │   ├── Accordion.tsx       # Accordion para FAQ
│   │   │   ├── PricingCard.tsx     # Card de plano
│   │   │   ├── TestimonialCard.tsx # Card de depoimento
│   │   │   ├── FeatureCard.tsx     # Card de feature
│   │   │   └── StepCard.tsx        # Card de passo (how it works)
│   │   │
│   │   └── shared/
│   │       ├── Logo.tsx            # Logo component
│   │       ├── SocialLinks.tsx     # Links redes sociais
│   │       ├── ScrollToTop.tsx     # Botao voltar ao topo
│   │       └── AnimatedSection.tsx # Wrapper para animacoes
│   │
│   ├── lib/
│   │   ├── utils.ts                # Funcoes utilitarias (cn, etc)
│   │   └── constants.ts            # Constantes da aplicacao
│   │
│   ├── data/
│   │   ├── benefits.ts             # Dados dos diferenciais
│   │   ├── steps.ts                # Dados do "como funciona"
│   │   ├── personas.ts             # Dados das personas
│   │   ├── pricing.ts              # Dados dos planos
│   │   ├── testimonials.ts         # Dados dos depoimentos
│   │   ├── faq.ts                  # Dados do FAQ
│   │   └── navigation.ts           # Links de navegacao
│   │
│   ├── hooks/
│   │   ├── useScrollPosition.ts    # Hook para posicao de scroll
│   │   ├── useIntersectionObserver.ts # Hook para visibilidade
│   │   └── useMediaQuery.ts        # Hook para responsividade
│   │
│   └── types/
│       └── index.ts                # Tipos TypeScript
│
├── .eslintrc.json
├── .prettierrc
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## Arquitetura de Componentes

### Hierarquia de Componentes

```
app/page.tsx (Landing Page)
├── Header
│   ├── Logo
│   ├── Navigation Links
│   └── Button (CTA)
│
├── HeroSection
│   ├── Container
│   ├── Headline (h1)
│   ├── Subheadline (p)
│   ├── Button (CTA principal)
│   └── HeroImage/Illustration
│
├── BenefitsSection
│   ├── Container
│   ├── SectionTitle
│   └── FeatureCard[] (4x)
│       ├── Icon
│       ├── Title
│       └── Description
│
├── HowItWorksSection
│   ├── Container
│   ├── SectionTitle
│   └── StepCard[] (3-4x)
│       ├── StepNumber
│       ├── Icon/Illustration
│       ├── Title
│       └── Description
│
├── AudienceSection
│   ├── Container
│   ├── SectionTitle
│   └── PersonaCard[] (3x)
│       ├── Icon/Avatar
│       ├── PersonaName
│       ├── UseCases
│       └── Benefits
│
├── PricingSection
│   ├── Container
│   ├── SectionTitle
│   ├── PricingToggle (mensal/anual)
│   └── PricingCard[] (3x)
│       ├── PlanName
│       ├── Price
│       ├── FeatureList
│       ├── Badge (popular/recommended)
│       └── Button (CTA)
│
├── TestimonialsSection
│   ├── Container
│   ├── SectionTitle
│   └── TestimonialCard[] (2-3x)
│       ├── Avatar
│       ├── Quote
│       ├── Name
│       └── Role/Company
│
├── FAQSection
│   ├── Container
│   ├── SectionTitle
│   └── Accordion[] (5-8x)
│       ├── Question
│       └── Answer
│
├── CTASection
│   ├── Container
│   ├── Headline
│   ├── Subheadline
│   └── Button (CTA)
│
└── Footer
    ├── Container
    ├── Logo
    ├── NavigationColumns
    ├── SocialLinks
    ├── ContactInfo
    └── LegalLinks
```

---

## Design System

### Paleta de Cores (Sugestao)

```typescript
// tailwind.config.ts
const colors = {
  // Cor principal - transmite confianca e educacao
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',  // Principal
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
  },
  // Cor secundaria - energia e acao
  secondary: {
    50: '#fdf4ff',
    100: '#fae8ff',
    200: '#f5d0fe',
    300: '#f0abfc',
    400: '#e879f9',
    500: '#d946ef',  // Secundaria
    600: '#c026d3',
    700: '#a21caf',
    800: '#86198f',
    900: '#701a75',
  },
  // Cor de sucesso/CTA
  accent: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',  // Accent/CTA
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
  },
  // Neutros
  neutral: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#e5e5e5',
    300: '#d4d4d4',
    400: '#a3a3a3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
  },
}
```

### Tipografia

```typescript
// tailwind.config.ts
const fontFamily = {
  // Titulos - moderna e impactante
  heading: ['Inter', 'system-ui', 'sans-serif'],
  // Corpo - legivel e amigavel
  body: ['Inter', 'system-ui', 'sans-serif'],
}

const fontSize = {
  // Mobile-first sizes
  'hero': ['2.5rem', { lineHeight: '1.1', fontWeight: '800' }],    // 40px
  'h1': ['2rem', { lineHeight: '1.2', fontWeight: '700' }],        // 32px
  'h2': ['1.5rem', { lineHeight: '1.3', fontWeight: '600' }],      // 24px
  'h3': ['1.25rem', { lineHeight: '1.4', fontWeight: '600' }],     // 20px
  'body': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],      // 16px
  'small': ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }], // 14px

  // Desktop overrides via responsive classes
  'hero-lg': ['3.5rem', { lineHeight: '1.1', fontWeight: '800' }], // 56px
  'h1-lg': ['2.5rem', { lineHeight: '1.2', fontWeight: '700' }],   // 40px
  'h2-lg': ['2rem', { lineHeight: '1.3', fontWeight: '600' }],     // 32px
}
```

### Espacamento e Grid

```typescript
// Breakpoints padrao Tailwind
const screens = {
  'sm': '640px',   // Mobile landscape
  'md': '768px',   // Tablet
  'lg': '1024px',  // Desktop
  'xl': '1280px',  // Large desktop
  '2xl': '1536px', // Extra large
}

// Container max-widths
const container = {
  center: true,
  padding: {
    DEFAULT: '1rem',
    sm: '1.5rem',
    lg: '2rem',
  },
  screens: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1200px', // Max width para conteudo
  },
}

// Espacamento entre secoes
const sectionSpacing = {
  mobile: 'py-16',    // 64px
  desktop: 'lg:py-24', // 96px
}
```

---

## Implementacao dos Componentes

### Button Component

```typescript
// src/components/ui/Button.tsx
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  // Base styles
  'inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500',
        secondary: 'bg-white text-primary-600 border-2 border-primary-600 hover:bg-primary-50',
        accent: 'bg-accent-500 text-white hover:bg-accent-600 focus-visible:ring-accent-500',
        ghost: 'text-neutral-700 hover:bg-neutral-100',
      },
      size: {
        sm: 'h-9 px-4 text-sm',
        md: 'h-11 px-6 text-base',
        lg: 'h-14 px-8 text-lg',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  children: React.ReactNode;
}

export function Button({ className, variant, size, children, ...props }: ButtonProps) {
  return (
    <button className={cn(buttonVariants({ variant, size, className }))} {...props}>
      {children}
    </button>
  );
}
```

### Container Component

```typescript
// src/components/layout/Container.tsx
import { cn } from '@/lib/utils';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

export function Container({ children, className, as: Component = 'div' }: ContainerProps) {
  return (
    <Component
      className={cn(
        'mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8',
        className
      )}
    >
      {children}
    </Component>
  );
}
```

### Section Wrapper com Animacao

```typescript
// src/components/shared/AnimatedSection.tsx
'use client';

import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function AnimatedSection({ children, className, delay = 0 }: AnimatedSectionProps) {
  const { ref, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <motion.section
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 30 }}
      animate={isIntersecting ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.section>
  );
}
```

### Hero Section

```typescript
// src/components/sections/HeroSection.tsx
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import Image from 'next/image';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 to-white pt-24 pb-16 lg:pt-32 lg:pb-24">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-hero lg:text-hero-lg text-neutral-900 mb-6">
              Crie quizzes educacionais que{' '}
              <span className="text-primary-600">engajam</span>
            </h1>
            <p className="text-lg lg:text-xl text-neutral-600 mb-8 max-w-xl mx-auto lg:mx-0">
              A plataforma mais facil para criar, personalizar e analisar
              quizzes para educacao e treinamentos
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="accent" size="lg">
                Comecar teste gratis
              </Button>
              <Button variant="secondary" size="lg">
                Ver demonstracao
              </Button>
            </div>
            {/* Trust indicators */}
            <p className="mt-6 text-sm text-neutral-500">
              Sem cartao de credito - 14 dias gratis
            </p>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <Image
              src="/images/hero/hero-illustration.svg"
              alt="Quizuka - Plataforma de quizzes educacionais"
              width={600}
              height={500}
              priority
              className="w-full h-auto"
            />
          </div>
        </div>
      </Container>

      {/* Background decoration */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-primary-100/50 to-transparent" />
    </section>
  );
}
```

### FAQ Section com Accordion

```typescript
// src/components/sections/FAQSection.tsx
'use client';

import { useState } from 'react';
import { Container } from '@/components/layout/Container';
import { Accordion } from '@/components/ui/Accordion';
import { faqData } from '@/data/faq';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 lg:py-24 bg-neutral-50">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-h1 lg:text-h1-lg text-neutral-900 mb-4">
            Perguntas Frequentes
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Tire suas duvidas sobre o Quizuka
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {faqData.map((item, index) => (
            <Accordion
              key={index}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
```

---

## Data Files

### Benefits Data

```typescript
// src/data/benefits.ts
import { Zap, Palette, BarChart3, DollarSign } from 'lucide-react';

export const benefitsData = [
  {
    icon: Zap,
    title: 'Facil de usar',
    description: 'Crie quizzes em minutos, sem conhecimento tecnico. Interface intuitiva para todos.',
  },
  {
    icon: Palette,
    title: 'Totalmente personalizavel',
    description: 'Sua marca, suas cores, seu estilo. Personalize cada detalhe dos seus quizzes.',
  },
  {
    icon: BarChart3,
    title: 'Analytics poderoso',
    description: 'Relatorios detalhados de performance. Entenda o desempenho de cada participante.',
  },
  {
    icon: DollarSign,
    title: 'Preco justo',
    description: 'Planos acessiveis para todos os tamanhos. Do professor autonomo a grande empresa.',
  },
];
```

### Pricing Data

```typescript
// src/data/pricing.ts
export interface PricingPlan {
  name: string;
  description: string;
  price: {
    monthly: number;
    yearly: number;
  };
  features: string[];
  highlighted?: boolean;
  cta: string;
}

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
    ],
    cta: 'Falar com vendas',
  },
];
```

### FAQ Data

```typescript
// src/data/faq.ts
export const faqData = [
  {
    question: 'O que e o Quizuka?',
    answer: 'O Quizuka e uma plataforma SaaS que permite criar, personalizar e analisar quizzes educacionais de forma simples e intuitiva. Ideal para professores, empresas e qualquer pessoa que queira engajar seu publico com conteudo interativo.',
  },
  {
    question: 'Preciso de conhecimento tecnico para usar?',
    answer: 'Nao! O Quizuka foi desenvolvido para ser extremamente facil de usar. Qualquer pessoa consegue criar um quiz profissional em poucos minutos, sem necessidade de conhecimento em programacao ou design.',
  },
  {
    question: 'Como funciona o teste gratis?',
    answer: 'Voce pode comecar a usar o Quizuka gratuitamente por 14 dias, com acesso a todas as funcionalidades do plano Professional. Nao pedimos cartao de credito. Ao final do periodo, voce escolhe o plano que melhor atende suas necessidades.',
  },
  {
    question: 'Posso personalizar os quizzes com minha marca?',
    answer: 'Sim! Nos planos pagos voce pode personalizar cores, adicionar seu logo, escolher fontes e criar uma experiencia totalmente alinhada com sua identidade visual.',
  },
  {
    question: 'Os dados dos participantes sao seguros?',
    answer: 'Absolutamente. Seguimos rigorosos padroes de seguranca e estamos em conformidade com a LGPD. Seus dados e os dados dos seus participantes sao criptografados e protegidos.',
  },
  {
    question: 'Posso cancelar a qualquer momento?',
    answer: 'Sim, voce pode cancelar sua assinatura a qualquer momento, sem multas ou taxas. Seus quizzes e dados permanecem acessiveis ate o final do periodo pago.',
  },
  {
    question: 'Vocês oferecem suporte em portugues?',
    answer: 'Sim! Todo nosso suporte e em portugues. Estamos disponiveis por email, chat e, para clientes Enterprise, oferecemos suporte telefonico.',
  },
  {
    question: 'Posso integrar com outras ferramentas?',
    answer: 'Sim, no plano Enterprise oferecemos API completa para integracao com LMS, sistemas de RH, CRM e outras ferramentas. Tambem temos integracoes prontas com as principais plataformas do mercado.',
  },
];
```

---

## SEO e Metadata

### Layout com Metadata

```typescript
// src/app/layout.tsx
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://quizuka.com.br'),
  title: {
    default: 'Quizuka - Crie Quizzes Educacionais que Engajam',
    template: '%s | Quizuka',
  },
  description: 'A plataforma mais facil para criar, personalizar e analisar quizzes para educacao e treinamentos. Comece seu teste gratis hoje!',
  keywords: [
    'quiz',
    'quizzes',
    'educacao',
    'treinamento',
    'avaliacao',
    'questionario',
    'gamificacao',
    'engajamento',
    'plataforma educacional',
    'quiz online',
  ],
  authors: [{ name: 'Quizuka' }],
  creator: 'Quizuka',
  publisher: 'Quizuka',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://quizuka.com.br',
    siteName: 'Quizuka',
    title: 'Quizuka - Crie Quizzes Educacionais que Engajam',
    description: 'A plataforma mais facil para criar, personalizar e analisar quizzes para educacao e treinamentos.',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Quizuka - Plataforma de Quizzes Educacionais',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Quizuka - Crie Quizzes Educacionais que Engajam',
    description: 'A plataforma mais facil para criar, personalizar e analisar quizzes para educacao e treinamentos.',
    images: ['/images/og-image.png'],
  },
  alternates: {
    canonical: 'https://quizuka.com.br',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0ea5e9',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="font-body antialiased">
        {children}
      </body>
    </html>
  );
}
```

### Structured Data (JSON-LD)

```typescript
// src/components/shared/StructuredData.tsx
export function StructuredData() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Quizuka',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'BRL',
      description: 'Teste gratis por 14 dias',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '150',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqData.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
```

---

## Performance Optimization

### Next.js Config

```javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Otimizacao de imagens
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },

  // Compressao
  compress: true,

  // Headers de cache
  async headers() {
    return [
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/fonts/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },

  // Producao otimizada
  poweredByHeader: false,
  reactStrictMode: true,
};

module.exports = nextConfig;
```

### Estrategias de Performance

| Estrategia | Implementacao | Impacto |
|------------|---------------|---------|
| **Static Generation** | Usar `generateStaticParams` para pre-render | LCP < 1.5s |
| **Image Optimization** | `next/image` com AVIF/WebP | Reducao de 50-70% |
| **Font Optimization** | `next/font` com display swap | Elimina FOUT |
| **Code Splitting** | Dynamic imports para secoes abaixo da dobra | Reducao de bundle |
| **Lazy Loading** | Intersection Observer para imagens/animacoes | Reducao de TBT |
| **Preload Critical** | Preload de fonte e hero image | LCP otimizado |

### Lazy Loading Implementation

```typescript
// src/app/page.tsx
import dynamic from 'next/dynamic';
import { HeroSection } from '@/components/sections/HeroSection';
import { BenefitsSection } from '@/components/sections/BenefitsSection';

// Lazy load secoes abaixo da dobra
const HowItWorksSection = dynamic(
  () => import('@/components/sections/HowItWorksSection').then(mod => mod.HowItWorksSection),
  { loading: () => <SectionSkeleton /> }
);

const AudienceSection = dynamic(
  () => import('@/components/sections/AudienceSection').then(mod => mod.AudienceSection),
  { loading: () => <SectionSkeleton /> }
);

const PricingSection = dynamic(
  () => import('@/components/sections/PricingSection').then(mod => mod.PricingSection),
  { loading: () => <SectionSkeleton /> }
);

const TestimonialsSection = dynamic(
  () => import('@/components/sections/TestimonialsSection').then(mod => mod.TestimonialsSection),
  { loading: () => <SectionSkeleton /> }
);

const FAQSection = dynamic(
  () => import('@/components/sections/FAQSection').then(mod => mod.FAQSection),
  { loading: () => <SectionSkeleton /> }
);

export default function LandingPage() {
  return (
    <>
      <Header />
      <main>
        {/* Critical - carrega imediatamente */}
        <HeroSection />
        <BenefitsSection />

        {/* Below the fold - lazy loaded */}
        <HowItWorksSection />
        <AudienceSection />
        <PricingSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
```

---

## Acessibilidade (A11y)

### Checklist de Implementacao

| Requisito | Implementacao |
|-----------|---------------|
| **Contraste** | Usar cores com ratio minimo 4.5:1 (AA) |
| **Focus visible** | Ring de focus em todos elementos interativos |
| **Keyboard nav** | Tab order logico, skip links |
| **ARIA labels** | Labels em botoes com icones, landmarks |
| **Alt text** | Todas imagens com alt descritivo |
| **Headings** | Hierarquia correta (h1 > h2 > h3) |
| **Font size** | Minimo 16px, rem units |
| **Motion** | Respeitar `prefers-reduced-motion` |

### Reduced Motion

```css
/* globals.css */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Skip Link

```typescript
// src/components/layout/Header.tsx
export function Header() {
  return (
    <header>
      {/* Skip link para acessibilidade */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary-600 text-white px-4 py-2 rounded-lg z-50"
      >
        Pular para o conteudo principal
      </a>
      {/* ... resto do header */}
    </header>
  );
}
```

---

## Data Flow

```
[Visitante acessa quizuka.com.br]
          │
          ▼
[Next.js serve pagina estatica (SSG)]
          │
          ▼
[Browser renderiza Hero Section]
          │
          ├──► [Usuario ve CTA "Comecar teste gratis"]
          │           │
          │           ▼
          │    [Click no CTA]
          │           │
          │           ▼
          │    [Redirect para /signup ou app.quizuka.com.br]
          │
          ▼
[Scroll down - Intersection Observer]
          │
          ▼
[Lazy load secoes conforme scroll]
          │
          ├──► [Animacoes Framer Motion]
          │
          ├──► [FAQ Accordion interativo]
          │
          └──► [Pricing toggle mensal/anual]
```

---

## Implementation Checklist

### Setup Inicial
- [ ] Criar projeto Next.js 14 com App Router
- [ ] Configurar TypeScript
- [ ] Instalar e configurar Tailwind CSS
- [ ] Configurar ESLint e Prettier
- [ ] Criar estrutura de pastas
- [ ] Configurar fonts (Inter via next/font)

### Componentes Base
- [ ] Criar Container component
- [ ] Criar Button component com variantes
- [ ] Criar Card component
- [ ] Criar Accordion component
- [ ] Criar AnimatedSection wrapper

### Layout
- [ ] Implementar Header com navegacao
- [ ] Implementar Footer completo
- [ ] Criar Logo component

### Secoes (por ordem de prioridade)
- [ ] RF01 - HeroSection (Must Have)
- [ ] RF02 - BenefitsSection (Must Have)
- [ ] RF06 - PricingSection (Must Have)
- [ ] RF08 - CTASection (Must Have)
- [ ] RF09 - Footer (Must Have)
- [ ] RF03 - HowItWorksSection (Should Have)
- [ ] RF04 - AudienceSection (Should Have)
- [ ] RF07 - FAQSection (Should Have)
- [ ] RF05 - TestimonialsSection (Could Have)

### Data Files
- [ ] Criar benefits.ts
- [ ] Criar steps.ts (how it works)
- [ ] Criar personas.ts
- [ ] Criar pricing.ts
- [ ] Criar faq.ts
- [ ] Criar navigation.ts

### SEO e Performance
- [ ] Configurar metadata no layout
- [ ] Adicionar Open Graph tags
- [ ] Implementar JSON-LD structured data
- [ ] Criar sitemap.xml
- [ ] Criar robots.txt
- [ ] Otimizar imagens (WebP/AVIF)
- [ ] Implementar lazy loading
- [ ] Testar Core Web Vitals

### Acessibilidade
- [ ] Adicionar skip link
- [ ] Verificar contraste de cores
- [ ] Testar navegacao por teclado
- [ ] Adicionar ARIA labels
- [ ] Verificar hierarquia de headings

### Assets
- [ ] Criar/obter hero illustration
- [ ] Criar/obter icones de features
- [ ] Criar/obter ilustracoes de personas
- [ ] Criar favicon e app icons
- [ ] Criar og-image.png (1200x630)

### Testes e Deploy
- [ ] Testar em multiplos browsers
- [ ] Testar responsividade (mobile, tablet, desktop)
- [ ] Validar performance (Lighthouse > 90)
- [ ] Configurar deploy (Vercel recomendado)
- [ ] Configurar dominio quizuka.com.br

---

## Notes for Developer

### Decisoes Arquiteturais Importantes

1. **Next.js 14 com App Router**: Escolhido por oferecer SSG nativo, otimo para landing pages estaticas com SEO otimizado. O App Router permite Server Components que reduzem o JavaScript enviado ao cliente.

2. **Tailwind CSS**: Utility-first permite desenvolvimento rapido e bundle CSS otimizado (apenas classes usadas). Facilita consistencia visual e responsividade.

3. **Framer Motion para animacoes**: Performatico, declarativo e com suporte a `prefers-reduced-motion`. Ideal para micro-interacoes que aumentam percepcao de qualidade.

4. **Separacao data/components**: Dados em arquivos separados facilitam manutencao e futura integracao com CMS headless se necessario.

5. **Lazy loading agressivo**: Secoes abaixo da dobra carregam sob demanda, priorizando LCP do hero section.

### Consideracoes de Conversao

- **CTA sempre visivel**: Botao de teste gratis no header (sticky) e em multiplas secoes
- **Reducao de friccao**: "Sem cartao de credito" como trust signal
- **Social proof**: Preparar estrutura para depoimentos mesmo sem dados iniciais
- **Urgencia sutil**: Usar linguagem que incentive acao sem ser agressivo

### Edge Cases

- **Sem depoimentos iniciais**: Secao TestimonialsSection pode ser ocultada via flag
- **Precos a definir**: Estrutura permite facil ajuste de valores
- **Mobile-first**: Toda implementacao deve comecar pelo mobile

### Performance Targets

| Metrica | Target | Prioridade |
|---------|--------|------------|
| LCP | < 2.5s | Alta |
| FID | < 100ms | Media |
| CLS | < 0.1 | Alta |
| Lighthouse Score | > 90 | Alta |

---

## Dependencies (package.json)

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "framer-motion": "^10.16.0",
    "lucide-react": "^0.294.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0",
    "class-variance-authority": "^0.7.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "typescript": "^5.0.0",
    "tailwindcss": "^3.3.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0",
    "eslint": "^8.0.0",
    "eslint-config-next": "^14.0.0",
    "prettier": "^3.0.0",
    "prettier-plugin-tailwindcss": "^0.5.0"
  }
}
```

---

*Documento de arquitetura criado em 2025-12-29 para guiar a implementacao da landing page do Quizuka.*
