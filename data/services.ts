import type { Service, FAQItem } from '@/types';

/**
 * Universal delivery process shared by all engagements. Each service can
 * override this, but the default reflects how Digital Suresh actually works.
 */
const defaultProcess = [
  {
    title: 'Discovery & Audit',
    description:
      'We start by understanding your business, market and current performance — mapping quick wins and long-term opportunities.',
  },
  {
    title: 'Strategy & Roadmap',
    description:
      'A prioritised, data-backed plan with clear KPIs, timelines and the AI systems we will put to work for you.',
  },
  {
    title: 'Build & Implement',
    description:
      'We build the campaigns, funnels and automations — combining AI tooling with proven marketing fundamentals.',
  },
  {
    title: 'Optimise & Scale',
    description:
      'Continuous testing, reporting and refinement so your results compound month over month.',
  },
];

const defaultFaq = (title: string): FAQItem[] => [
  {
    question: `How soon will I see results from ${title}?`,
    answer:
      'Most clients see early signals within the first 3–4 weeks, with compounding results over 90 days. The exact timeline depends on your starting point, market and budget — we set realistic milestones upfront.',
  },
  {
    question: 'Do you work with businesses outside Nepal?',
    answer:
      'Yes. I work with founders and marketing teams across Nepal and internationally, delivering fully remote engagements with clear communication and reporting.',
  },
  {
    question: 'How is pricing structured?',
    answer:
      'Every engagement is scoped to your goals. After a free consultation I share a transparent proposal — project-based or monthly retainer — with no hidden fees.',
  },
  {
    question: 'Will I own everything you build?',
    answer:
      'Absolutely. All assets, accounts, automations and documentation are yours. I build systems your team can run confidently long after our engagement ends.',
  },
];

type ServiceSeed = Pick<
  Service,
  'slug' | 'title' | 'shortDescription' | 'category' | 'icon'
> &
  Partial<Service> & {
    problems: string[];
    solutions: string[];
    benefits: string[];
  };

/** Fill in universal sections while preserving all tailored content. */
function buildService(seed: ServiceSeed): Service {
  return {
    description: seed.shortDescription,
    overview: seed.overview ?? seed.shortDescription,
    features:
      seed.features ??
      seed.solutions.slice(0, 4).map((s, i) => ({
        title: ['AI-Assisted', 'Data-Driven', 'Conversion-Focused', 'Fully Managed'][i] ?? 'Included',
        description: s,
      })),
    process: seed.process ?? defaultProcess,
    timeline: seed.timeline ?? '2–6 weeks to launch, ongoing optimisation thereafter',
    deliverables:
      seed.deliverables ?? [
        'Complete strategy document & roadmap',
        'Fully implemented campaigns / systems',
        'Performance dashboard & reporting',
        'Team training and handover documentation',
      ],
    pricingFrom: seed.pricingFrom ?? 'Custom quote after free consultation',
    faq: seed.faq ?? defaultFaq(seed.title),
    relatedSlugs: seed.relatedSlugs ?? [],
    featured: seed.featured ?? false,
    ...seed,
  };
}

const seeds: ServiceSeed[] = [
  {
    slug: 'ai-marketing-strategy',
    title: 'AI Marketing Strategy',
    shortDescription:
      'A complete, AI-powered marketing roadmap engineered to grow revenue predictably.',
    category: 'Strategy',
    icon: 'brain-circuit',
    featured: true,
    overview:
      'Most marketing fails because it is a collection of tactics with no system behind it. I build you an AI-first marketing strategy that connects positioning, channels, content and automation into one revenue engine — so every rupee you spend compounds.',
    problems: [
      'Marketing spend that feels like guesswork with no clear ROI',
      'Disconnected tactics — ads here, posts there, no system',
      'No idea which AI tools actually move the needle for your business',
    ],
    solutions: [
      'A unified AI marketing blueprint mapped to revenue goals',
      'Channel and budget prioritisation based on data, not trends',
      'A practical AI tooling stack matched to your team and market',
    ],
    benefits: [
      'Clarity on exactly where growth will come from',
      'Higher ROI from focused, compounding campaigns',
      'A repeatable system your team can execute',
      'A competitive edge from early, smart AI adoption',
    ],
    relatedSlugs: ['seo', 'ai-automation', 'lead-generation'],
  },
  {
    slug: 'seo',
    title: 'SEO',
    shortDescription:
      'Rank for the searches that bring buyers — technical, on-page and content SEO powered by AI.',
    category: 'Growth',
    icon: 'search',
    featured: true,
    problems: [
      'Invisible on Google for the terms your customers search',
      'Traffic that never converts into enquiries',
      'Technical issues quietly capping your rankings',
    ],
    solutions: [
      'AI-driven keyword and intent research that targets buyers',
      'Technical SEO fixes for speed, structure and crawlability',
      'Content built to rank and convert, not just fill pages',
    ],
    benefits: [
      'Consistent, compounding organic traffic',
      'Lower cost per lead than paid channels over time',
      'Authority that builds trust before the first call',
      'Rankings that are hard for competitors to displace',
    ],
    relatedSlugs: ['local-seo', 'content-marketing', 'ai-content-creation'],
  },
  {
    slug: 'local-seo',
    title: 'Local SEO',
    shortDescription:
      'Dominate “near me” searches and Google Maps so nearby customers find you first.',
    category: 'Growth',
    icon: 'map-pin',
    problems: [
      'Competitors outrank you on Google Maps and local searches',
      'An unoptimised Google Business Profile losing you calls',
      'Few reviews and inconsistent business listings',
    ],
    solutions: [
      'Google Business Profile optimisation and management',
      'Local citation building and NAP consistency',
      'Review generation systems that build trust and rankings',
    ],
    benefits: [
      'More calls, direction requests and walk-ins',
      'Top-3 visibility in the local map pack',
      'A steady flow of positive reviews',
      'Growth in your exact service area',
    ],
    relatedSlugs: ['seo', 'google-ads', 'website-design'],
  },
  {
    slug: 'ai-automation',
    title: 'AI Automation',
    shortDescription:
      'Put repetitive marketing and ops work on autopilot with reliable AI workflows.',
    category: 'Automation',
    icon: 'workflow',
    featured: true,
    problems: [
      'Hours lost every week to manual, repetitive tasks',
      'Leads going cold because follow-up is slow',
      'Team stretched thin on work AI could handle',
    ],
    solutions: [
      'Custom AI workflows for lead handling, content and reporting',
      'Automated follow-up sequences that never miss a lead',
      'Integrations that connect your existing tools end to end',
    ],
    benefits: [
      'Reclaim dozens of hours every month',
      'Faster response times and higher close rates',
      'Fewer errors and dropped tasks',
      'A business that scales without more headcount',
    ],
    relatedSlugs: ['marketing-automation', 'crm-automation', 'chatbot-development'],
  },
  {
    slug: 'marketing-automation',
    title: 'Marketing Automation',
    shortDescription:
      'Automated journeys that nurture, convert and retain customers around the clock.',
    category: 'Automation',
    icon: 'zap',
    problems: [
      'Leads that sign up then never hear from you again',
      'No system to nurture prospects toward a sale',
      'Manual email blasts with poor timing and results',
    ],
    solutions: [
      'Behaviour-based email and message automations',
      'Lead scoring so sales focuses on the hottest prospects',
      'Lifecycle journeys from first touch to loyal customer',
    ],
    benefits: [
      'More conversions from the leads you already have',
      'Consistent nurture without manual effort',
      'Higher customer lifetime value',
      'Clear visibility into what drives revenue',
    ],
    relatedSlugs: ['email-marketing', 'crm-automation', 'sales-funnel'],
  },
  {
    slug: 'ai-content-creation',
    title: 'AI Content Creation',
    shortDescription:
      'On-brand content at scale — blogs, social, video scripts and ads — powered by AI.',
    category: 'Content',
    icon: 'sparkles',
    featured: true,
    problems: [
      'Inconsistent posting because content takes too long',
      'Generic AI content that sounds like everyone else',
      'No content engine to feed your channels',
    ],
    solutions: [
      'A brand-trained AI content system with human editing',
      'Repurposing workflows that turn one idea into ten assets',
      'A content calendar aligned to your marketing goals',
    ],
    benefits: [
      'A reliable stream of quality content',
      'A consistent brand voice everywhere',
      'Dramatically lower cost per piece',
      'More reach without burning out your team',
    ],
    relatedSlugs: ['content-marketing', 'social-media-marketing', 'seo'],
  },
  {
    slug: 'content-marketing',
    title: 'Content Marketing',
    shortDescription:
      'Strategic content that attracts, educates and converts your ideal customers.',
    category: 'Content',
    icon: 'file-text',
    problems: [
      'Content that gets published but never gets results',
      'No strategy connecting content to sales',
      'Struggling to stand out as an authority',
    ],
    solutions: [
      'A content strategy mapped to your buyer journey',
      'Pillar content and distribution that builds authority',
      'Performance tracking tied to leads and revenue',
    ],
    benefits: [
      'Trust and authority in your market',
      'A compounding library of assets that keep working',
      'Warmer leads who already believe in you',
      'Lower reliance on paid ads over time',
    ],
    relatedSlugs: ['ai-content-creation', 'seo', 'personal-branding'],
  },
  {
    slug: 'google-ads',
    title: 'Google Ads',
    shortDescription:
      'High-intent search campaigns that turn clicks into qualified enquiries.',
    category: 'Growth',
    icon: 'target',
    problems: [
      'Ad budget burning with little to show for it',
      'Clicks that never become customers',
      'No clear tracking of what actually converts',
    ],
    solutions: [
      'Intent-focused campaign structure and keywords',
      'Conversion tracking and AI-driven bidding',
      'Landing pages built to turn clicks into leads',
    ],
    benefits: [
      'Qualified leads on demand',
      'Lower cost per acquisition',
      'Full transparency on ROI',
      'Scalable growth you can turn up or down',
    ],
    relatedSlugs: ['facebook-ads', 'landing-page-design', 'conversion-optimization'],
  },
  {
    slug: 'facebook-ads',
    title: 'Facebook & Instagram Ads',
    shortDescription:
      'Scroll-stopping Meta ad campaigns that build demand and drive sales.',
    category: 'Growth',
    icon: 'megaphone',
    problems: [
      'Boosted posts that waste money',
      'No creative that actually stops the scroll',
      'Audiences that never turn into buyers',
    ],
    solutions: [
      'Full-funnel Meta campaign strategy',
      'High-converting creative and copy testing',
      'Precise audience targeting and retargeting',
    ],
    benefits: [
      'Predictable, scalable customer acquisition',
      'Lower cost per result through testing',
      'Brand awareness that compounds',
      'Retargeting that recovers lost sales',
    ],
    relatedSlugs: ['google-ads', 'social-media-marketing', 'sales-funnel'],
  },
  {
    slug: 'social-media-marketing',
    title: 'Social Media Marketing',
    shortDescription:
      'Grow an engaged audience that trusts you and buys from you.',
    category: 'Content',
    icon: 'share-2',
    problems: [
      'Flat follower growth and low engagement',
      'Posting with no strategy or consistency',
      'Followers who never become customers',
    ],
    solutions: [
      'A platform-specific content and growth strategy',
      'Consistent, on-brand content production',
      'Community management and engagement systems',
    ],
    benefits: [
      'A growing, loyal audience',
      'Stronger brand recognition and trust',
      'A social presence that drives real business',
      'Content that fuels every other channel',
    ],
    relatedSlugs: ['ai-content-creation', 'personal-branding', 'facebook-ads'],
  },
  {
    slug: 'email-marketing',
    title: 'Email Marketing',
    shortDescription:
      'Own your audience and turn your list into your most profitable channel.',
    category: 'Automation',
    icon: 'mail',
    problems: [
      'A list you never email or profit from',
      'Low open and click rates',
      'No automated revenue from email',
    ],
    solutions: [
      'Broadcast and automation strategy that sells',
      'Segmentation and personalisation with AI',
      'Deliverability and list-health best practices',
    ],
    benefits: [
      'A channel you fully own and control',
      'Reliable, repeatable revenue',
      'Stronger relationships with your audience',
      'The highest ROI in digital marketing',
    ],
    relatedSlugs: ['marketing-automation', 'crm-automation', 'lead-generation'],
  },
  {
    slug: 'lead-generation',
    title: 'Lead Generation',
    shortDescription:
      'Predictable, qualified leads flowing into your business every week.',
    category: 'Growth',
    icon: 'users',
    featured: true,
    problems: [
      'Unpredictable, feast-or-famine enquiries',
      'Leads that are cheap but never qualified',
      'No system to consistently fill your pipeline',
    ],
    solutions: [
      'Multi-channel lead generation systems',
      'Lead magnets and offers that attract buyers',
      'Automated capture, qualification and follow-up',
    ],
    benefits: [
      'A full, predictable pipeline',
      'Better-quality leads that close',
      'Lower cost per qualified lead',
      'Growth you can plan around',
    ],
    relatedSlugs: ['sales-funnel', 'landing-page-design', 'google-ads'],
  },
  {
    slug: 'landing-page-design',
    title: 'Landing Page Design',
    shortDescription:
      'High-converting landing pages engineered to turn traffic into customers.',
    category: 'Web',
    icon: 'layout-template',
    problems: [
      'Traffic that lands and leaves without converting',
      'Pages that look fine but do not sell',
      'Slow, clunky pages hurting your campaigns',
    ],
    solutions: [
      'Conversion-first design and persuasive copy',
      'Fast, mobile-optimised builds',
      'A/B testing to keep lifting conversion rates',
    ],
    benefits: [
      'More leads and sales from the same traffic',
      'Lower ad costs from higher conversion',
      'A clear, focused path to action',
      'Pages that keep improving with data',
    ],
    relatedSlugs: ['conversion-optimization', 'google-ads', 'website-design'],
  },
  {
    slug: 'website-design',
    title: 'Website Design',
    shortDescription:
      'A premium, fast website that positions your brand and converts visitors.',
    category: 'Web',
    icon: 'monitor',
    problems: [
      'An outdated site that undersells your brand',
      'Slow load times driving visitors away',
      'A site that looks nice but generates no leads',
    ],
    solutions: [
      'Modern, premium design aligned to your brand',
      'Performance and SEO built in from the start',
      'Clear conversion paths on every page',
    ],
    benefits: [
      'A first impression that builds instant trust',
      'Faster load times and better rankings',
      'More enquiries from the same visitors',
      'A platform ready to scale with you',
    ],
    relatedSlugs: ['nextjs-development', 'wordpress-development', 'landing-page-design'],
  },
  {
    slug: 'nextjs-development',
    title: 'Next.js Development',
    shortDescription:
      'Blazing-fast, modern web apps and sites built with Next.js and React.',
    category: 'Web',
    icon: 'code-2',
    problems: [
      'A slow site hurting SEO and conversions',
      'A platform that cannot scale with your growth',
      'No modern foundation for future features',
    ],
    solutions: [
      'Server-rendered, SEO-friendly Next.js builds',
      'Clean, maintainable, scalable architecture',
      'API-ready foundations for future integrations',
    ],
    benefits: [
      'Top-tier speed and Core Web Vitals',
      'Excellent SEO out of the box',
      'A future-proof, scalable codebase',
      'A premium experience for every visitor',
    ],
    relatedSlugs: ['website-design', 'wordpress-development', 'analytics-dashboard'],
  },
  {
    slug: 'wordpress-development',
    title: 'WordPress Development',
    shortDescription:
      'Flexible, easy-to-manage WordPress sites your team can update with confidence.',
    category: 'Web',
    icon: 'globe',
    problems: [
      'A bloated, slow WordPress site',
      'Difficult content updates and maintenance',
      'Security and performance headaches',
    ],
    solutions: [
      'Clean, performance-optimised WordPress builds',
      'Easy-to-manage page builders and structure',
      'Security, backups and maintenance best practices',
    ],
    benefits: [
      'A site your team can update easily',
      'Better speed and reliability',
      'Lower long-term maintenance cost',
      'Flexibility to grow and adapt',
    ],
    relatedSlugs: ['website-design', 'seo', 'nextjs-development'],
  },
  {
    slug: 'conversion-optimization',
    title: 'Conversion Optimization',
    shortDescription:
      'Turn more of your existing traffic into leads and sales — no extra ad spend.',
    category: 'Growth',
    icon: 'trending-up',
    problems: [
      'Plenty of traffic but too few conversions',
      'Guessing at what to change on your site',
      'Leaving revenue on the table every day',
    ],
    solutions: [
      'Conversion audits and data-driven hypotheses',
      'Structured A/B and multivariate testing',
      'Continuous optimisation of key funnels',
    ],
    benefits: [
      'More revenue from the same traffic',
      'Higher ROI on all your marketing',
      'Decisions backed by data, not opinion',
      'Compounding gains over time',
    ],
    relatedSlugs: ['landing-page-design', 'analytics-dashboard', 'sales-funnel'],
  },
  {
    slug: 'sales-funnel',
    title: 'Sales Funnel',
    shortDescription:
      'End-to-end funnels that guide strangers to become paying customers.',
    category: 'Growth',
    icon: 'filter',
    problems: [
      'A leaky path from interest to purchase',
      'No clear journey for prospects to follow',
      'Traffic that never converts into sales',
    ],
    solutions: [
      'Full-funnel mapping from awareness to sale',
      'Optimised offers, pages and follow-up',
      'Automated nurture at every stage',
    ],
    benefits: [
      'A predictable path to revenue',
      'Higher conversion at every step',
      'More sales without more traffic',
      'A system you can scale with confidence',
    ],
    relatedSlugs: ['lead-generation', 'marketing-automation', 'landing-page-design'],
  },
  {
    slug: 'crm-automation',
    title: 'CRM Automation',
    shortDescription:
      'A CRM that works for you — organised pipelines and automated follow-up.',
    category: 'Automation',
    icon: 'database',
    problems: [
      'Leads and deals slipping through the cracks',
      'A CRM nobody actually uses',
      'Manual admin eating your sales time',
    ],
    solutions: [
      'CRM setup, pipelines and automation',
      'Automated follow-up and task creation',
      'Reporting that shows what drives revenue',
    ],
    benefits: [
      'No lead ever forgotten again',
      'More time selling, less time on admin',
      'Clear visibility into your pipeline',
      'Higher close rates from timely follow-up',
    ],
    relatedSlugs: ['marketing-automation', 'ai-automation', 'analytics-dashboard'],
  },
  {
    slug: 'analytics-dashboard',
    title: 'Analytics Dashboard',
    shortDescription:
      'One clear dashboard that turns scattered data into confident decisions.',
    category: 'Advisory',
    icon: 'bar-chart-3',
    problems: [
      'Data scattered across a dozen tools',
      'No clear view of what is actually working',
      'Decisions made on gut feel, not numbers',
    ],
    solutions: [
      'Unified dashboards for your key metrics',
      'Automated reporting and alerts',
      'Clear KPIs tied to business goals',
    ],
    benefits: [
      'One source of truth for your marketing',
      'Faster, better-informed decisions',
      'Early warning when something needs attention',
      'More accountability and clarity',
    ],
    relatedSlugs: ['conversion-optimization', 'crm-automation', 'ai-marketing-strategy'],
  },
  {
    slug: 'chatbot-development',
    title: 'Chatbot Development',
    shortDescription:
      'AI chatbots that answer questions, qualify leads and book calls 24/7.',
    category: 'Automation',
    icon: 'bot',
    problems: [
      'Missed enquiries outside business hours',
      'Slow responses losing you customers',
      'Support team overwhelmed by repeat questions',
    ],
    solutions: [
      'AI chatbots trained on your business',
      'Lead qualification and booking automation',
      'Seamless handoff to your team when needed',
    ],
    benefits: [
      'Instant responses at any hour',
      'More qualified leads captured',
      'Lower support workload',
      'A better experience for your customers',
    ],
    relatedSlugs: ['ai-automation', 'lead-generation', 'crm-automation'],
  },
  {
    slug: 'personal-branding',
    title: 'Personal Branding',
    shortDescription:
      'Become the recognised, trusted authority in your field.',
    category: 'Advisory',
    icon: 'user-round',
    problems: [
      'Being the best-kept secret in your industry',
      'No clear, compelling personal brand',
      'Opportunities going to louder competitors',
    ],
    solutions: [
      'Positioning and messaging that sets you apart',
      'A content system that builds authority',
      'A consistent presence across key platforms',
    ],
    benefits: [
      'Recognition as a go-to expert',
      'Inbound opportunities and inbound leads',
      'Premium pricing power',
      'Trust that shortens every sales cycle',
    ],
    relatedSlugs: ['content-marketing', 'social-media-marketing', 'consulting'],
  },
  {
    slug: 'training',
    title: 'AI Marketing Training',
    shortDescription:
      'Upskill yourself or your team to use AI marketing tools with confidence.',
    category: 'Advisory',
    icon: 'graduation-cap',
    problems: [
      'A team unsure how to use AI effectively',
      'Falling behind faster-moving competitors',
      'Wasted time on the wrong AI tools',
    ],
    solutions: [
      'Practical, hands-on AI marketing training',
      'Custom playbooks for your business',
      'Ongoing support as tools evolve',
    ],
    benefits: [
      'A confident, capable, modern team',
      'Faster execution with AI',
      'A lasting competitive advantage',
      'More output without more headcount',
    ],
    relatedSlugs: ['consulting', 'ai-automation', 'ai-marketing-strategy'],
  },
  {
    slug: 'consulting',
    title: 'AI Marketing Consulting',
    shortDescription:
      'Direct access to expert guidance to make the right growth decisions.',
    category: 'Advisory',
    icon: 'lightbulb',
    problems: [
      'Too many options and no clear direction',
      'Costly mistakes from trial and error',
      'No trusted expert to pressure-test decisions',
    ],
    solutions: [
      'Strategic consulting sessions and roadmaps',
      'Objective, experienced guidance on demand',
      'Accountability to keep you on track',
    ],
    benefits: [
      'Confident, informed decisions',
      'Fewer expensive mistakes',
      'Faster progress toward your goals',
      'A trusted partner in your growth',
    ],
    relatedSlugs: ['ai-marketing-strategy', 'training', 'analytics-dashboard'],
  },
];

export const services: Service[] = seeds.map(buildService);

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getRelatedServices(slug: string): Service[] {
  const service = getServiceBySlug(slug);
  if (!service) return [];
  return service.relatedSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is Service => Boolean(s));
}

export const featuredServices = services.filter((s) => s.featured);
export const serviceCategories = Array.from(new Set(services.map((s) => s.category)));
