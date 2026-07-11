import type { LucideIcon } from 'lucide-react';

export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: string; // lucide icon name — resolved via components/icons
  category: 'Strategy' | 'Growth' | 'Content' | 'Automation' | 'Web' | 'Advisory';
  featured?: boolean;
  overview: string;
  problems: string[];
  solutions: string[];
  benefits: string[];
  features: { title: string; description: string }[];
  process: { title: string; description: string }[];
  timeline: string;
  deliverables: string[];
  pricingFrom: string;
  faq: FAQItem[];
  relatedSlugs: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  author: string;
  date: string;
  readingMinutes: number;
  cover: string;
  featured?: boolean;
  content: BlogBlock[];
}

export type BlogBlock =
  | { type: 'heading'; id: string; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; text: string; cite?: string };

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  avatarInitials: string;
  result?: string;
}

export interface CaseStudy {
  slug: string;
  client: string;
  industry: string;
  title: string;
  summary: string;
  metrics: { label: string; value: string }[];
  tags: string[];
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  icon: string;
}

export interface NavItem {
  title: string;
  href: string;
  icon?: LucideIcon;
}
