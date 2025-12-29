/**
 * Navigation data for header and footer
 * Contains all navigation links used throughout the site
 */

import type { NavLink } from '@/types';

export const mainNavLinks: NavLink[] = [
  { label: 'Beneficios', href: '#beneficios' },
  { label: 'Como Funciona', href: '#como-funciona' },
  { label: 'Para Quem', href: '#para-quem' },
  { label: 'Planos', href: '#planos' },
  { label: 'FAQ', href: '#faq' },
];

export const footerNavLinks = {
  product: [
    { label: 'Recursos', href: '#beneficios' },
    { label: 'Planos', href: '#planos' },
    { label: 'Integracoes', href: '#' },
    { label: 'API', href: '#' },
  ],
  resources: [
    { label: 'Blog', href: '#' },
    { label: 'Central de Ajuda', href: '#' },
    { label: 'Tutoriais', href: '#' },
    { label: 'Templates', href: '#' },
  ],
  company: [
    { label: 'Sobre nos', href: '#' },
    { label: 'Carreiras', href: '#' },
    { label: 'Contato', href: '#' },
    { label: 'Parceiros', href: '#' },
  ],
  legal: [
    { label: 'Termos de Uso', href: '#' },
    { label: 'Politica de Privacidade', href: '#' },
    { label: 'Cookies', href: '#' },
    { label: 'LGPD', href: '#' },
  ],
};
