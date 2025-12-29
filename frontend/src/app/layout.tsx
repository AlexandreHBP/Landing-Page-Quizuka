/**
 * Root layout for the Quizuka landing page
 * Contains global metadata, fonts, and page structure wrapper
 */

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
  description:
    'A plataforma mais facil para criar, personalizar e analisar quizzes para educacao e treinamentos. Comece seu teste gratis hoje!',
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
    description:
      'A plataforma mais facil para criar, personalizar e analisar quizzes para educacao e treinamentos.',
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
    description:
      'A plataforma mais facil para criar, personalizar e analisar quizzes para educacao e treinamentos.',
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
      <body className={`${inter.className} font-body antialiased`}>
        {children}
      </body>
    </html>
  );
}
