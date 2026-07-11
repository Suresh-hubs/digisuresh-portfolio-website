import type { CaseStudy } from '@/types';

export const caseStudies: CaseStudy[] = [
  {
    slug: 'himalayan-handicrafts-ai-growth',
    client: 'Himalayan Handicrafts',
    industry: 'E-commerce & Retail',
    title: 'Tripling qualified leads with an AI-first marketing engine',
    summary:
      'A heritage handicrafts brand was relying on word of mouth. We built an AI content engine, restructured their SEO and automated lead follow-up — turning a quiet website into a consistent sales channel.',
    metrics: [
      { label: 'Qualified leads', value: '+212%' },
      { label: 'Organic traffic', value: '+180%' },
      { label: 'Time to first response', value: '−90%' },
    ],
    tags: ['AI Marketing Strategy', 'SEO', 'Automation'],
  },
  {
    slug: 'pokhara-adventures-paid-ads',
    client: 'Pokhara Adventures',
    industry: 'Travel & Tourism',
    title: 'Cutting cost per lead by 58% while doubling bookings',
    summary:
      'This adventure tourism operator was overspending on ads with little tracking. We rebuilt their full-funnel Google and Meta campaigns with proper conversion tracking and AI bidding.',
    metrics: [
      { label: 'Cost per lead', value: '−58%' },
      { label: 'Bookings', value: '+104%' },
      { label: 'Return on ad spend', value: '4.7×' },
    ],
    tags: ['Google Ads', 'Facebook Ads', 'Conversion Optimization'],
  },
  {
    slug: 'everest-consultancy-automation',
    client: 'Everest Consultancy',
    industry: 'Professional Services',
    title: 'Saving 30+ hours a week with AI automation',
    summary:
      'A growing consultancy was drowning in manual admin. We designed AI workflows for lead intake, proposal follow-up and reporting — freeing the team to focus on billable work.',
    metrics: [
      { label: 'Hours saved / week', value: '30+' },
      { label: 'Lead response time', value: 'Instant' },
      { label: 'Proposal close rate', value: '+35%' },
    ],
    tags: ['AI Automation', 'CRM Automation', 'Marketing Automation'],
  },
  {
    slug: 'novasaas-conversion-optimization',
    client: 'NovaSaaS',
    industry: 'SaaS & Technology',
    title: 'Lifting trial-to-paid conversion by 40%',
    summary:
      'An early-stage SaaS had traffic but weak conversion. Through landing page redesign, onboarding email automation and rigorous A/B testing, we turned more trials into paying customers.',
    metrics: [
      { label: 'Conversion rate', value: '+40%' },
      { label: 'Activation rate', value: '+27%' },
      { label: 'Churn', value: '−18%' },
    ],
    tags: ['Conversion Optimization', 'Email Marketing', 'Landing Page Design'],
  },
];

export function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
