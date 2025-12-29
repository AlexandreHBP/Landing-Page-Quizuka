/**
 * 404 Not Found page
 * Displayed when a user navigates to a non-existent page
 */

import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-primary-50 to-white">
      <Container>
        <div className="text-center">
          {/* 404 number */}
          <div className="mb-8">
            <span className="text-9xl font-bold text-primary-600/20">404</span>
          </div>

          {/* Message */}
          <h1 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
            Pagina nao encontrada
          </h1>
          <p className="text-lg text-neutral-600 mb-8 max-w-md mx-auto">
            Ops! A pagina que voce esta procurando nao existe ou foi movida.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200 h-14 px-8 text-lg bg-primary-600 text-white hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500"
            >
              <Home className="mr-2 h-5 w-5" aria-hidden="true" />
              Voltar ao inicio
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200 h-14 px-8 text-lg border-2 border-neutral-300 text-neutral-700 hover:border-neutral-400 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            >
              <ArrowLeft className="mr-2 h-5 w-5" aria-hidden="true" />
              Voltar
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
