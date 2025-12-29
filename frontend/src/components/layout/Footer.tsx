/**
 * Footer component with navigation, contact info, and legal links
 * Provides site-wide footer with multiple sections
 */

import Link from 'next/link';
import { Container } from './Container';
import { Logo } from '@/components/shared/Logo';
import { SocialLinks } from '@/components/shared/SocialLinks';
import { Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = {
  product: {
    title: 'Produto',
    links: [
      { label: 'Recursos', href: '#beneficios' },
      { label: 'Planos', href: '#planos' },
      { label: 'Integrações', href: '#' },
      { label: 'API', href: '#' },
    ],
  },
  resources: {
    title: 'Recursos',
    links: [
      { label: 'Blog', href: '#' },
      { label: 'Central de Ajuda', href: '#' },
      { label: 'Tutoriais', href: '#' },
      { label: 'Templates', href: '#' },
    ],
  },
  company: {
    title: 'Empresa',
    links: [
      { label: 'Sobre nos', href: '#' },
      { label: 'Carreiras', href: '#' },
      { label: 'Contato', href: '#' },
      { label: 'Parceiros', href: '#' },
    ],
  },
  legal: {
    title: 'Legal',
    links: [
      { label: 'Termos de Uso', href: '#' },
      { label: 'Politica de Privacidade', href: '#' },
      { label: 'Cookies', href: '#' },
      { label: 'LGPD', href: '#' },
    ],
  },
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-white">
      {/* Main footer content */}
      <Container>
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
            {/* Brand section */}
            <div className="lg:col-span-2">
              <Logo variant="white" className="mb-4" />
              <p className="text-neutral-400 mb-6 max-w-sm">
                A plataforma mais facil para criar, personalizar e analisar
                quizzes para educacao e treinamentos.
              </p>

              {/* Contact info */}
              <div className="space-y-3 mb-6">
                <a
                  href="mailto:contato@quizuka.com.br"
                  className="flex items-center text-neutral-400 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 mr-3" aria-hidden="true" />
                  contato@quizuka.com.br
                </a>
                <a
                  href="tel:+5511999999999"
                  className="flex items-center text-neutral-400 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 mr-3" aria-hidden="true" />
                  (11) 99999-9999
                </a>
                <div className="flex items-center text-neutral-400">
                  <MapPin className="h-4 w-4 mr-3" aria-hidden="true" />
                  Sao Paulo, SP - Brasil
                </div>
              </div>

              {/* Social links */}
              <SocialLinks variant="white" />
            </div>

            {/* Navigation links */}
            {Object.entries(footerLinks).map(([key, section]) => (
              <div key={key}>
                <h3 className="font-semibold text-white mb-4">{section.title}</h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-neutral-400 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="border-t border-neutral-800">
        <Container>
          <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-neutral-500 text-sm">
              {currentYear} Quizuka. Todos os direitos reservados.
            </p>
            <p className="text-neutral-500 text-sm">
              Feito com carinho no Brasil
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
