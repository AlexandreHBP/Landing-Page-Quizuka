/**
 * CTASection component - final call-to-action before footer
 * Encourages visitors to start their free trial
 */

import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Sparkles } from 'lucide-react';

export function CTASection() {
  return (
    <section className="section-padding bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <Container>
        <div className="relative z-10 text-center max-w-3xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Comece agora mesmo
          </div>

          {/* Headline */}
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-6">
            Pronto para criar quizzes que{' '}
            <span className="text-accent-300">transformam</span> o aprendizado?
          </h2>

          {/* Subheadline */}
          <p className="text-lg lg:text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Junte-se a milhares de educadores e empresas que ja usam o Quizuka
            para engajar e avaliar seus alunos e colaboradores.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="accent"
              size="lg"
              className="group bg-white text-primary-700 hover:bg-neutral-100"
            >
              Comecar teste gratis
              <ArrowRight
                className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white/30 text-white hover:bg-white/10 hover:border-white/50"
            >
              Agendar demonstracao
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 text-primary-200 text-sm">
            <div className="flex items-center">
              <svg
                className="h-5 w-5 text-accent-400 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              14 dias gratis
            </div>
            <div className="flex items-center">
              <svg
                className="h-5 w-5 text-accent-400 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              Sem cartao de credito
            </div>
            <div className="flex items-center">
              <svg
                className="h-5 w-5 text-accent-400 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              Suporte em portugues
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
