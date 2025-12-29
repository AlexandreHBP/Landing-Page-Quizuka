/**
 * TestimonialCard component for displaying customer testimonials
 * Shows quote, customer name, role, and company
 */

import { Quote } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Testimonial } from '@/types';

interface TestimonialCardProps {
  testimonial: Testimonial;
  className?: string;
}

export function TestimonialCard({
  testimonial,
  className,
}: TestimonialCardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl bg-white p-6 shadow-sm border border-neutral-100',
        className
      )}
    >
      {/* Quote icon */}
      <Quote
        className="h-8 w-8 text-primary-200 mb-4"
        aria-hidden="true"
      />

      {/* Quote text */}
      <blockquote className="text-neutral-700 leading-relaxed mb-6">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      {/* Author info */}
      <div className="flex items-center">
        {/* Avatar placeholder */}
        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-semibold">
          {testimonial.name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .slice(0, 2)}
        </div>
        <div className="ml-4">
          <p className="font-semibold text-neutral-900">{testimonial.name}</p>
          <p className="text-sm text-neutral-500">
            {testimonial.role} - {testimonial.company}
          </p>
        </div>
      </div>
    </div>
  );
}
