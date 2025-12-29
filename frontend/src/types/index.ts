/**
 * Type definitions for the Quizuka landing page
 * Contains interfaces for data structures used throughout the application
 */

import { LucideIcon } from 'lucide-react';

export interface Benefit {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Step {
  number: number;
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Persona {
  id: string;
  icon: LucideIcon;
  name: string;
  description: string;
  useCases: string[];
  benefits: string[];
}

export interface PricingPlan {
  name: string;
  description: string;
  price: {
    monthly: number;
    yearly: number;
  };
  features: string[];
  highlighted?: boolean;
  cta: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: LucideIcon;
}
