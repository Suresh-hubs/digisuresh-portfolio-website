import type { BlogPost } from '@/types';

/**
 * Blog content lives here as structured blocks so it can later be swapped for
 * a headless CMS without changing any rendering code. Covers use Unsplash.
 */
export const blogPosts: BlogPost[] = [
  {
    slug: 'ai-marketing-guide-for-nepali-businesses',
    title: 'The 2026 AI Marketing Playbook for Nepali Businesses',
    excerpt:
      'AI is no longer optional. Here is a practical, no-hype guide to using AI marketing to win more customers in Nepal and beyond — even with a small budget.',
    category: 'AI Marketing',
    tags: ['AI', 'Strategy', 'Nepal', 'Small Business'],
    author: 'Suresh Bishwakarma',
    date: '2026-06-18',
    readingMinutes: 9,
    cover:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1600&q=80',
    featured: true,
    content: [
      {
        type: 'paragraph',
        text: 'Artificial intelligence has quietly become the biggest advantage a small business can have. You no longer need a large team or a huge budget to compete — you need the right systems. In this playbook I will show you exactly how to use AI marketing to attract more customers, save time and grow revenue, with real, practical steps you can start this week.',
      },
      { type: 'heading', id: 'why-now', text: 'Why AI marketing matters right now' },
      {
        type: 'paragraph',
        text: 'The businesses winning today are not the ones with the biggest budgets — they are the ones moving fastest with the smartest systems. AI lets a single founder produce the marketing output of an entire team: research, content, ads and follow-up, all accelerated.',
      },
      {
        type: 'list',
        items: [
          'Produce a month of content in an afternoon — without sounding robotic.',
          'Understand your customers deeply using AI-powered research.',
          'Automate follow-up so no lead ever slips through the cracks.',
          'Make better decisions faster with clear, unified data.',
        ],
      },
      { type: 'heading', id: 'foundation', text: 'Step 1: Build the foundation before the tools' },
      {
        type: 'paragraph',
        text: 'AI amplifies whatever you give it. If your positioning is unclear, AI will just produce unclear marketing faster. Before touching any tool, get crystal clear on who you serve, the problem you solve and why you are different. This single step separates results from noise.',
      },
      {
        type: 'quote',
        text: 'AI does not replace strategy. It multiplies whatever strategy you already have — good or bad.',
        cite: 'Suresh Bishwakarma',
      },
      { type: 'heading', id: 'content-engine', text: 'Step 2: Set up your AI content engine' },
      {
        type: 'paragraph',
        text: 'Consistency beats perfection. The goal is a repeatable system where one strong idea becomes a blog post, five social posts, an email and a short video script. Train your AI tools on your brand voice, keep a human editor in the loop, and publish on a schedule your audience can rely on.',
      },
      { type: 'heading', id: 'automation', text: 'Step 3: Automate the follow-up' },
      {
        type: 'paragraph',
        text: 'Most sales are lost not because the product is wrong, but because follow-up is slow or forgotten. Automated email and message sequences ensure every lead is nurtured instantly and consistently — turning interest into revenue while you sleep.',
      },
      { type: 'heading', id: 'measure', text: 'Step 4: Measure what actually matters' },
      {
        type: 'paragraph',
        text: 'Vanity metrics feel good but pay nothing. Track leads, cost per lead, conversion rate and revenue. A single simple dashboard beats ten disconnected tools. When you can see what works, you can confidently do more of it.',
      },
      { type: 'heading', id: 'conclusion', text: 'Your next step' },
      {
        type: 'paragraph',
        text: 'You do not need to do everything at once. Pick one area — content, ads or automation — and build a system around it. Then expand. If you would like a tailored roadmap for your business, book a free consultation and we will map it out together.',
      },
    ],
  },
  {
    slug: 'seo-that-still-works-in-the-age-of-ai',
    title: 'SEO That Still Works in the Age of AI Search',
    excerpt:
      'AI-generated answers are changing search — but SEO is far from dead. Here is how to rank and get found when the rules are being rewritten.',
    category: 'SEO',
    tags: ['SEO', 'AI', 'Content', 'Google'],
    author: 'Suresh Bishwakarma',
    date: '2026-05-27',
    readingMinutes: 7,
    cover:
      'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?auto=format&fit=crop&w=1600&q=80',
    content: [
      {
        type: 'paragraph',
        text: 'Every few months someone declares SEO dead. Every time, they are wrong. What changes is how SEO works — and right now, AI search is the biggest shift in a decade. The good news: the fundamentals still win, and businesses that adapt early get an outsized advantage.',
      },
      { type: 'heading', id: 'intent', text: 'Optimise for intent, not just keywords' },
      {
        type: 'paragraph',
        text: 'AI search engines are extremely good at understanding what a person actually wants. That means stuffing keywords is more useless than ever. Instead, deeply answer the real question behind the search — thoroughly, clearly and better than anyone else.',
      },
      { type: 'heading', id: 'authority', text: 'Build genuine authority (E-E-A-T)' },
      {
        type: 'list',
        items: [
          'Show real experience and first-hand expertise in your content.',
          'Add author information, credentials and real examples.',
          'Earn mentions and links from trusted sources in your field.',
          'Keep information accurate, current and genuinely helpful.',
        ],
      },
      { type: 'heading', id: 'technical', text: 'Nail the technical basics' },
      {
        type: 'paragraph',
        text: 'Fast load times, clean structure, mobile-first design and proper schema markup help both traditional and AI search understand and trust your site. These are not optional extras — they are the price of entry.',
      },
      {
        type: 'quote',
        text: 'The best SEO strategy in the age of AI is simple: be the most genuinely useful result for a real human being.',
        cite: 'Suresh Bishwakarma',
      },
      { type: 'heading', id: 'takeaway', text: 'The takeaway' },
      {
        type: 'paragraph',
        text: 'SEO is not about gaming an algorithm — it never really was. It is about being the obvious best answer. Do that consistently, back it with solid technical foundations, and you will keep getting found no matter how search evolves.',
      },
    ],
  },
  {
    slug: 'marketing-automation-mistakes-to-avoid',
    title: '7 Marketing Automation Mistakes That Cost You Sales',
    excerpt:
      'Automation should make you money, not annoy your audience. Avoid these seven common mistakes that quietly kill conversions.',
    category: 'Automation',
    tags: ['Automation', 'Email', 'Conversion'],
    author: 'Suresh Bishwakarma',
    date: '2026-04-15',
    readingMinutes: 6,
    cover:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80',
    content: [
      {
        type: 'paragraph',
        text: 'Marketing automation is one of the highest-ROI investments a business can make — when it is done well. Done badly, it feels spammy, breaks trust and loses sales. Here are the seven mistakes I see most often, and how to fix them.',
      },
      { type: 'heading', id: 'mistake-1', text: '1. Automating before you have a strategy' },
      {
        type: 'paragraph',
        text: 'Automation amplifies your process. If your customer journey is unclear, automating it just makes the confusion faster. Map the journey first, then automate it.',
      },
      { type: 'heading', id: 'mistake-2', text: '2. Sounding like a robot' },
      {
        type: 'paragraph',
        text: 'Automated does not mean impersonal. Write like a human, use the customer’s name and context, and make every message genuinely relevant.',
      },
      { type: 'heading', id: 'more', text: '3–7. The mistakes that quietly add up' },
      {
        type: 'list',
        items: [
          'Sending everyone the same messages instead of segmenting.',
          'No clear goal or call to action in each sequence.',
          'Ignoring deliverability until emails land in spam.',
          'Never testing subject lines, timing or offers.',
          'Setting it and forgetting it instead of optimising over time.',
        ],
      },
      {
        type: 'quote',
        text: 'Good automation feels like great service. Bad automation feels like being processed.',
        cite: 'Suresh Bishwakarma',
      },
      { type: 'heading', id: 'fix', text: 'How to get it right' },
      {
        type: 'paragraph',
        text: 'Start with the customer, not the tool. Map their journey, write like a human, segment your audience and test relentlessly. Do that and automation becomes your most reliable, profitable salesperson.',
      },
    ],
  },
  {
    slug: 'how-to-generate-leads-with-a-small-budget',
    title: 'How to Generate Quality Leads on a Small Budget',
    excerpt:
      'You do not need a big budget to fill your pipeline. Here is a lean, AI-assisted lead generation system that works for small businesses.',
    category: 'Lead Generation',
    tags: ['Leads', 'Small Business', 'Strategy'],
    author: 'Suresh Bishwakarma',
    date: '2026-03-08',
    readingMinutes: 8,
    cover:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80',
    content: [
      {
        type: 'paragraph',
        text: 'Big budgets are nice, but they are not required to generate quality leads. What you need is focus, a compelling offer and a system that consistently turns attention into enquiries. Here is how to build one without breaking the bank.',
      },
      { type: 'heading', id: 'offer', text: 'Start with an irresistible offer' },
      {
        type: 'paragraph',
        text: 'The strongest lever in lead generation is your offer, not your budget. A genuinely valuable lead magnet — a guide, checklist, audit or free consultation — will out-convert any amount of clever targeting.',
      },
      { type: 'heading', id: 'channels', text: 'Pick one or two channels and go deep' },
      {
        type: 'list',
        items: [
          'Choose channels where your customers already spend time.',
          'Master one before adding another — depth beats spread.',
          'Use AI to produce consistent content without a big team.',
          'Reinvest what works; cut what does not.',
        ],
      },
      { type: 'heading', id: 'capture', text: 'Capture and follow up automatically' },
      {
        type: 'paragraph',
        text: 'A lead you fail to follow up with is money left on the table. Use a simple landing page to capture details and an automated sequence to nurture every lead instantly — so your small budget goes further.',
      },
      {
        type: 'quote',
        text: 'Lead generation on a budget is not about spending less. It is about wasting nothing.',
        cite: 'Suresh Bishwakarma',
      },
      { type: 'heading', id: 'next', text: 'Put it into action' },
      {
        type: 'paragraph',
        text: 'Build one strong offer, choose one channel, and set up automated follow-up. That simple system, run consistently, will out-perform businesses spending ten times as much with no strategy. Want help building yours? Let’s talk.',
      },
    ],
  },
  {
    slug: 'personal-branding-for-founders',
    title: 'Personal Branding for Founders: Become the Obvious Choice',
    excerpt:
      'People buy from people they trust. Here is how founders can build a personal brand that attracts clients, talent and opportunities.',
    category: 'Personal Branding',
    tags: ['Branding', 'Founders', 'Content'],
    author: 'Suresh Bishwakarma',
    date: '2026-02-11',
    readingMinutes: 6,
    cover:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1600&q=80',
    content: [
      {
        type: 'paragraph',
        text: 'In a world of endless options, trust is the ultimate shortcut. A strong personal brand makes you the obvious choice before a prospect ever speaks to you. And you do not need to be an influencer — you need to be consistently visible and genuinely helpful.',
      },
      { type: 'heading', id: 'clarity', text: 'Get clear on what you stand for' },
      {
        type: 'paragraph',
        text: 'Your brand is what people say about you when you are not in the room. Decide the one thing you want to be known for, then reinforce it in everything you share.',
      },
      { type: 'heading', id: 'show-up', text: 'Show up consistently' },
      {
        type: 'list',
        items: [
          'Share what you know — teach, do not just promote.',
          'Pick one platform and post consistently.',
          'Tell real stories from your work and journey.',
          'Engage genuinely with your audience and peers.',
        ],
      },
      {
        type: 'quote',
        text: 'Your reputation compounds. Every helpful post is a deposit that pays off for years.',
        cite: 'Suresh Bishwakarma',
      },
      { type: 'heading', id: 'result', text: 'The payoff' },
      {
        type: 'paragraph',
        text: 'When you build a real personal brand, opportunities start coming to you — clients, partnerships and talent. It is the highest-leverage marketing a founder can do, and AI makes it easier than ever to stay consistent.',
      },
    ],
  },
  {
    slug: 'chatbots-that-convert',
    title: 'Building AI Chatbots That Actually Convert',
    excerpt:
      'Most chatbots frustrate customers. Here is how to build an AI chatbot that qualifies leads, books calls and delights your audience 24/7.',
    category: 'Automation',
    tags: ['AI', 'Chatbots', 'Automation', 'Leads'],
    author: 'Suresh Bishwakarma',
    date: '2026-01-20',
    readingMinutes: 5,
    cover:
      'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=1600&q=80',
    content: [
      {
        type: 'paragraph',
        text: 'A well-built AI chatbot is like having your best salesperson available 24/7. A badly built one is like a locked door with a broken doorbell. The difference comes down to purpose, training and a clean handoff to humans.',
      },
      { type: 'heading', id: 'purpose', text: 'Give it one clear job' },
      {
        type: 'paragraph',
        text: 'The best chatbots do a few things exceptionally well: answer common questions, qualify leads and book calls. Resist the urge to make it do everything — focus creates a better experience.',
      },
      { type: 'heading', id: 'train', text: 'Train it on your business' },
      {
        type: 'list',
        items: [
          'Feed it your real FAQs, services and tone of voice.',
          'Give it clear rules for when to hand off to a human.',
          'Test it with real customer questions before launch.',
          'Review conversations and keep improving it.',
        ],
      },
      {
        type: 'quote',
        text: 'A great chatbot does not pretend to be human — it just makes getting help effortless.',
        cite: 'Suresh Bishwakarma',
      },
      { type: 'heading', id: 'wrap', text: 'The bottom line' },
      {
        type: 'paragraph',
        text: 'Give your chatbot a clear purpose, train it well and always offer an easy path to a human. Do that and it becomes a tireless team member that captures leads and books calls around the clock.',
      },
    ],
  },
];

export const blogCategories = Array.from(new Set(blogPosts.map((p) => p.category)));
export const blogTags = Array.from(new Set(blogPosts.flatMap((p) => p.tags))).sort();

export function getPostBySlug(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const post = getPostBySlug(slug);
  if (!post) return [];
  return blogPosts
    .filter((p) => p.slug !== slug)
    .sort((a, b) => {
      const aShared = a.tags.filter((t) => post.tags.includes(t)).length + (a.category === post.category ? 2 : 0);
      const bShared = b.tags.filter((t) => post.tags.includes(t)).length + (b.category === post.category ? 2 : 0);
      return bShared - aShared;
    })
    .slice(0, limit);
}

export const featuredPost = blogPosts.find((p) => p.featured) ?? blogPosts[0];
