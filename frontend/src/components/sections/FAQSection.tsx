/**
 * FAQSection component - displays frequently asked questions
 * Uses accordion pattern for expandable answers
 */

'use client';

import { useState } from 'react';
import { Container } from '@/components/layout/Container';
import { Accordion } from '@/components/ui/Accordion';
import { faqData } from '@/data/faq';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding bg-neutral-50">
      <Container>
        {/* Section header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="section-title">Perguntas frequentes</h2>
          <p className="section-subtitle">
            Tire suas duvidas sobre o Quizuka. Nao encontrou o que procura?{' '}
            <a href="#" className="text-primary-600 hover:underline">
              Entre em contato
            </a>
          </p>
        </div>

        {/* FAQ accordion */}
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-neutral-100 px-6 lg:px-8">
          {faqData.map((item, index) => (
            <Accordion
              key={index}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
