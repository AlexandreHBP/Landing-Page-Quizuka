/**
 * HowItWorksSection component - explains the process in simple steps
 * Shows numbered steps with icons and descriptions
 */

import { Container } from '@/components/layout/Container';
import { StepCard } from '@/components/ui/StepCard';
import { stepsData } from '@/data/steps';

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="section-padding bg-neutral-50">
      <Container>
        {/* Section header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="section-title">Como funciona</h2>
          <p className="section-subtitle">
            Criar e aplicar quizzes nunca foi tao simples. Veja como funciona em
            4 passos
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {stepsData.map((step, index) => (
            <StepCard
              key={step.number}
              number={step.number}
              icon={step.icon}
              title={step.title}
              description={step.description}
              isLast={index === stepsData.length - 1}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
