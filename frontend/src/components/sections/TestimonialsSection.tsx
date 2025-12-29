/**
 * TestimonialsSection component - displays customer testimonials
 * Shows social proof through customer quotes and ratings
 */

import { Container } from '@/components/layout/Container';
import { TestimonialCard } from '@/components/ui/TestimonialCard';
import { testimonialsData } from '@/data/testimonials';
import { Star } from 'lucide-react';

export function TestimonialsSection() {
  return (
    <section id="depoimentos" className="section-padding bg-white">
      <Container>
        {/* Section header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="section-title">O que nossos clientes dizem</h2>
          <p className="section-subtitle">
            Milhares de educadores e empresas ja confiam no Quizuka para suas
            avaliacoes e treinamentos
          </p>

          {/* Rating summary */}
          <div className="mt-6 inline-flex items-center gap-2 bg-neutral-50 px-4 py-2 rounded-full">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className="h-5 w-5 fill-yellow-400 text-yellow-400"
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="text-neutral-700 font-medium">4.9/5</span>
            <span className="text-neutral-500">de mais de 150 avaliacoes</span>
          </div>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonialsData.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </Container>
    </section>
  );
}
