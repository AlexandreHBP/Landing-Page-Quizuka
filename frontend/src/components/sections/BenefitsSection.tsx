/**
 * BenefitsSection component - displays the 4 main differentiators
 * Shows feature cards with icons, titles, and descriptions
 */

import { Container } from '@/components/layout/Container';
import { FeatureCard } from '@/components/ui/FeatureCard';
import { benefitsData } from '@/data/benefits';

export function BenefitsSection() {
  return (
    <section id="beneficios" className="section-padding bg-white">
      <Container>
        {/* Section header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="section-title">
            Por que escolher o Quizuka?
          </h2>
          <p className="section-subtitle">
            Descubra os diferenciais que fazem do Quizuka a melhor escolha para
            suas avaliacoes e treinamentos
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {benefitsData.map((benefit, index) => (
            <FeatureCard
              key={index}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
