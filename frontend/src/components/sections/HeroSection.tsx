/**
 * HeroSection component - the main banner of the landing page
 * Contains headline, subheadline, CTA buttons, and hero illustration
 */

import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { Play, ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 via-white to-white pt-32 pb-16 lg:pt-40 lg:pb-24">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-hero lg:text-hero-lg text-neutral-900 mb-6 text-balance">
              Crie quizzes educacionais que{' '}
              <span className="text-primary-600">engajam</span>
            </h1>
            <p className="text-lg lg:text-xl text-neutral-600 mb-8 max-w-xl mx-auto lg:mx-0">
              A plataforma mais facil para criar, personalizar e analisar
              quizzes para educacao e treinamentos
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="accent" size="lg" className="group">
                Comecar teste gratis
                <ArrowRight
                  className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
              <Button variant="secondary" size="lg">
                <Play className="mr-2 h-5 w-5" aria-hidden="true" />
                Ver demonstracao
              </Button>
            </div>
            {/* Trust indicators */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 text-sm text-neutral-500">
              <div className="flex items-center">
                <svg
                  className="h-5 w-5 text-accent-500 mr-2"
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
                  className="h-5 w-5 text-accent-500 mr-2"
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
                  className="h-5 w-5 text-accent-500 mr-2"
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
                Cancele quando quiser
              </div>
            </div>
          </div>

          {/* Hero Illustration */}
          <div className="relative">
            <div className="relative z-10">
              {/* Placeholder illustration - quiz interface mockup */}
              <div className="bg-white rounded-2xl shadow-2xl border border-neutral-100 p-6 transform rotate-1 hover:rotate-0 transition-transform duration-500">
                {/* Quiz header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-primary-100 flex items-center justify-center">
                      <span className="text-primary-600 font-bold">Q</span>
                    </div>
                    <div>
                      <p className="font-semibold text-neutral-900">Quiz de Matematica</p>
                      <p className="text-sm text-neutral-500">10 perguntas</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary-600">85%</p>
                    <p className="text-xs text-neutral-500">Taxa de conclusao</p>
                  </div>
                </div>

                {/* Question preview */}
                <div className="bg-neutral-50 rounded-xl p-4 mb-4">
                  <p className="text-sm font-medium text-neutral-700 mb-3">
                    Qual e o resultado de 15 x 8?
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {['100', '120', '130', '115'].map((answer, i) => (
                      <div
                        key={answer}
                        className={`p-3 rounded-lg text-center text-sm font-medium transition-colors ${
                          i === 1
                            ? 'bg-accent-100 text-accent-700 border-2 border-accent-500'
                            : 'bg-white border border-neutral-200 text-neutral-600'
                        }`}
                      >
                        {answer}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Progress bar */}
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-neutral-100 rounded-full overflow-hidden">
                    <div className="h-full w-3/4 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full" />
                  </div>
                  <span className="text-sm text-neutral-500">7/10</span>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 bg-accent-500 text-white rounded-full px-4 py-2 shadow-lg text-sm font-medium animate-pulse">
                +1.250 respostas hoje
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-3 border border-neutral-100">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="h-8 w-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                      >
                        {String.fromCharCode(64 + i)}
                      </div>
                    ))}
                  </div>
                  <span className="text-sm text-neutral-600">+500 usuarios</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Background decorations */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-primary-100/30 to-transparent" />
      <div className="absolute bottom-0 left-0 -z-10 w-1/3 h-1/2 bg-gradient-to-t from-accent-100/20 to-transparent" />
    </section>
  );
}
