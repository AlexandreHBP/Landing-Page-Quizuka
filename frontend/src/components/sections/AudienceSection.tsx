/**
 * AudienceSection component - shows target audience personas
 * Displays cards for each user profile with use cases and benefits
 */

import { Container } from '@/components/layout/Container';
import { PersonaCard } from '@/components/ui/PersonaCard';
import { personasData } from '@/data/personas';

export function AudienceSection() {
  return (
    <section id="para-quem" className="section-padding bg-white">
      <Container>
        {/* Section header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="section-title">Para quem e o Quizuka?</h2>
          <p className="section-subtitle">
            Nossa plataforma atende diferentes perfis de usuarios, cada um com
            necessidades especificas
          </p>
        </div>

        {/* Personas grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {personasData.map((persona) => (
            <PersonaCard
              key={persona.id}
              icon={persona.icon}
              name={persona.name}
              description={persona.description}
              useCases={persona.useCases}
              benefits={persona.benefits}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
