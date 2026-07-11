import type { Stat, ProcessStep, FAQItem } from '@/types';

/** Headline stats used across Home / About. */
export const stats: Stat[] = [
  { label: 'Revenue generated for clients', value: 5, prefix: '$', suffix: 'M+' },
  { label: 'Projects delivered', value: 120, suffix: '+' },
  { label: 'Average ROI on campaigns', value: 4, suffix: '×' },
  { label: 'Years of experience', value: 8, suffix: '+' },
];

/** "My Process" — how engagements run end to end. */
export const processSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    description:
      'Deep-dive into your business, market and goals. I audit what exists and uncover the biggest growth opportunities.',
    icon: 'search',
  },
  {
    step: '02',
    title: 'Strategise',
    description:
      'A prioritised, AI-powered roadmap with clear KPIs — so every action ladders up to revenue.',
    icon: 'brain-circuit',
  },
  {
    step: '03',
    title: 'Build',
    description:
      'I implement the campaigns, funnels and automations, combining AI tooling with proven marketing fundamentals.',
    icon: 'hammer',
  },
  {
    step: '04',
    title: 'Optimise',
    description:
      'Continuous testing and reporting so results compound. You always know what is working and why.',
    icon: 'trending-up',
  },
];

/** The "AI Marketing Framework" — the signature methodology. */
export const framework = {
  name: 'The A.I.G.R.O.W. Framework',
  subtitle: 'My signature methodology for AI-powered growth',
  pillars: [
    {
      letter: 'A',
      title: 'Audit',
      description: 'Map your current performance, gaps and quickest wins with data.',
    },
    {
      letter: 'I',
      title: 'Intelligence',
      description: 'Deploy AI research to understand your market, message and audience.',
    },
    {
      letter: 'G',
      title: 'Generate',
      description: 'Create content, campaigns and offers engineered to attract buyers.',
    },
    {
      letter: 'R',
      title: 'Reach',
      description: 'Distribute across the right channels to reach ideal customers.',
    },
    {
      letter: 'O',
      title: 'Optimise',
      description: 'Test, measure and refine every step to lift conversion.',
    },
    {
      letter: 'W',
      title: 'Win',
      description: 'Scale what works into a predictable, compounding growth engine.',
    },
  ],
};

export const whyChooseMe = [
  {
    title: 'AI-first, results-obsessed',
    description:
      'I pair genuine AI expertise with proven marketing fundamentals — technology in service of revenue, never hype.',
    icon: 'brain-circuit',
  },
  {
    title: 'Full-stack marketer',
    description:
      'Strategy, ads, SEO, automation and web development under one roof — no juggling five different agencies.',
    icon: 'layers',
  },
  {
    title: 'Transparent & data-driven',
    description:
      'Clear dashboards and honest reporting. You always know exactly what you are paying for and what it returns.',
    icon: 'bar-chart-3',
  },
  {
    title: 'Systems you own',
    description:
      'I build assets and automations your team keeps and controls — not a black box that traps you.',
    icon: 'shield-check',
  },
  {
    title: 'Local insight, global standards',
    description:
      'Nepal-based with a world-class toolkit, serving clients locally and internationally with equal rigour.',
    icon: 'globe',
  },
  {
    title: 'A real partner',
    description:
      'Direct access to me — no account managers or hand-offs. Your growth is my reputation.',
    icon: 'handshake',
  },
];

export const industries = [
  { name: 'E-commerce & Retail', icon: 'shopping-bag' },
  { name: 'Travel & Tourism', icon: 'plane' },
  { name: 'Professional Services', icon: 'briefcase' },
  { name: 'SaaS & Technology', icon: 'cpu' },
  { name: 'Health & Wellness', icon: 'heart-pulse' },
  { name: 'Education & Coaching', icon: 'graduation-cap' },
  { name: 'Real Estate', icon: 'building-2' },
  { name: 'Hospitality & Food', icon: 'utensils' },
  { name: 'Finance & Fintech', icon: 'landmark' },
  { name: 'Manufacturing', icon: 'factory' },
  { name: 'Non-profit', icon: 'hand-heart' },
  { name: 'Personal Brands', icon: 'user-round' },
];

export const technologies = [
  'ChatGPT',
  'Claude',
  'Midjourney',
  'Google Analytics 4',
  'Google Ads',
  'Meta Ads',
  'HubSpot',
  'Zapier',
  'Make',
  'n8n',
  'Next.js',
  'WordPress',
  'Semrush',
  'Ahrefs',
  'Mailchimp',
  'Klaviyo',
  'Notion',
  'Figma',
  'Google Tag Manager',
  'Search Console',
];

/** Homepage FAQ. */
export const homeFaq: FAQItem[] = [
  {
    question: 'What exactly does an AI Marketing Expert do?',
    answer:
      'I use artificial intelligence to make your marketing faster, smarter and more profitable — from strategy and content to ads, SEO and automation. The goal is always the same: more qualified leads and more revenue, with less wasted effort.',
  },
  {
    question: 'Do you only work with businesses in Nepal?',
    answer:
      'No. I am based in Tilottama, Nepal and proudly serve Nepali businesses, but I work with clients internationally. Every engagement is remote-friendly with clear communication and reporting.',
  },
  {
    question: 'How much do your services cost?',
    answer:
      'It depends on your goals and scope. After a free consultation I provide a transparent proposal — project-based or a monthly retainer — with no hidden fees. Book a call and we will find the right fit.',
  },
  {
    question: 'How quickly will I see results?',
    answer:
      'You will typically see early signals within the first month, with results compounding over 90 days. Paid campaigns can move faster; SEO and authority-building take longer but last longer.',
  },
  {
    question: 'Is AI marketing safe and reliable for my brand?',
    answer:
      'Yes — when done right. I use AI to accelerate work while keeping a human in the loop for quality, accuracy and brand voice. You get the speed of AI with the judgment of an experienced marketer.',
  },
  {
    question: 'What happens after we finish a project?',
    answer:
      'You keep everything — the systems, accounts, automations and documentation. I also offer ongoing retainers and training so your team can confidently run and grow what we build.',
  },
];

export const coreValues = [
  {
    title: 'Results over vanity',
    description: 'Revenue and leads matter more than likes. Every decision is judged by impact.',
    icon: 'target',
  },
  {
    title: 'Radical transparency',
    description: 'Honest reporting, clear pricing and no jargon. You always know where you stand.',
    icon: 'eye',
  },
  {
    title: 'Ethical AI',
    description: 'AI used responsibly, with a human in the loop and your brand’s integrity protected.',
    icon: 'shield-check',
  },
  {
    title: 'Lifelong learning',
    description: 'This field moves fast. I stay on the frontier so your marketing never falls behind.',
    icon: 'graduation-cap',
  },
];

export const certifications = [
  'Google Ads Certified',
  'Google Analytics 4 Certified',
  'Meta Certified Digital Marketing Associate',
  'HubSpot Inbound Marketing',
  'HubSpot Marketing Software',
  'Semrush SEO Toolkit',
];

export const skills = [
  { name: 'AI Marketing Strategy', level: 98 },
  { name: 'SEO & Content', level: 95 },
  { name: 'Paid Advertising (Google & Meta)', level: 93 },
  { name: 'Marketing Automation', level: 96 },
  { name: 'Conversion Optimization', level: 92 },
  { name: 'Web Development (Next.js / WordPress)', level: 88 },
  { name: 'Data & Analytics', level: 90 },
  { name: 'AI Tools & Prompt Engineering', level: 97 },
];

export const timeline = [
  {
    year: '2016',
    title: 'Started in digital marketing',
    description: 'Began freelancing in SEO and social media for local Nepali businesses.',
  },
  {
    year: '2018',
    title: 'Specialised in paid growth',
    description: 'Managed Google and Meta ad campaigns, developing a data-first approach to acquisition.',
  },
  {
    year: '2020',
    title: 'Built marketing systems',
    description: 'Moved from one-off campaigns to full funnels, automation and CRM-driven growth.',
  },
  {
    year: '2022',
    title: 'Embraced the AI shift',
    description: 'Went all-in on AI tooling — content, research and automation — to multiply results.',
  },
  {
    year: '2024',
    title: 'Launched Digital Suresh',
    description: 'Founded the Digital Suresh consultancy to bring AI-powered marketing to ambitious brands.',
  },
  {
    year: 'Today',
    title: "Nepal's leading AI marketing expert",
    description: 'Helping businesses across Nepal and beyond grow with AI-first marketing systems.',
  },
];

export const achievements = [
  { value: '$5M+', label: 'Revenue generated for clients' },
  { value: '120+', label: 'Projects delivered' },
  { value: '50+', label: 'Happy clients worldwide' },
  { value: '8+', label: 'Years of experience' },
];
