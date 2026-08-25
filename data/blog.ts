import type { BlogPost } from '@/types';

/**
 * Blog content lives here as structured blocks so it can later be swapped for
 * a headless CMS without changing any rendering code. Covers use Unsplash.
 */
export const blogPosts: BlogPost[] = [
  {
    slug: 'ai-marketing-tools-2026',
    title: '7 AI Marketing Tools Worth Your Time in 2026',
    excerpt:
      'There are thousands of AI tools and most are noise. Here are the seven I actually use to research, create, advertise and automate — and how they fit together.',
    category: 'AI Marketing',
    tags: ['AI', 'Tools', 'Productivity', 'Automation'],
    author: 'Suresh Bishwakarma',
    date: '2026-07-15',
    readingMinutes: 8,
    cover:
      'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1600&q=80',
    content: [
      {
        type: 'paragraph',
        text: 'Every week a new AI tool promises to change your marketing forever. Most will be forgotten in a month. What actually matters is not collecting tools — it is building a small, reliable stack that does real work for your business. Here are the seven I rely on, and exactly what each one is for.',
      },
      { type: 'heading', id: 'how-to-choose', text: 'How to choose an AI tool (before you buy anything)' },
      {
        type: 'paragraph',
        text: 'A tool is only worth it if it saves you time or makes you money. Before adding anything to your stack, ask three questions: what specific task does this replace, how much time does it save each week, and will my team actually use it? If you cannot answer clearly, skip it. A focused stack beats a drawer full of subscriptions you never open.',
      },
      { type: 'heading', id: 'the-tools', text: 'The seven tools I actually use' },
      {
        type: 'list',
        items: [
          'A conversational AI (ChatGPT or Claude) — the workhorse for research, writing and brainstorming.',
          'An AI image tool (Midjourney) — for on-brand visuals and ad creative in minutes.',
          'An automation platform (Make or n8n) — to connect your apps and run tasks on autopilot.',
          'An SEO suite (Semrush or Ahrefs) — for keyword research and tracking what actually ranks.',
          'An email platform with AI (Klaviyo or Mailchimp) — for segmentation and automated journeys.',
          'An analytics layer (GA4 plus a simple dashboard) — to see what drives real revenue.',
          'A CRM (HubSpot) — so no lead is ever forgotten and follow-up runs itself.',
        ],
      },
      { type: 'heading', id: 'workflow', text: 'Tools are useless without a workflow' },
      {
        type: 'paragraph',
        text: 'The magic is not in any single tool — it is in how they connect. One strong idea becomes a researched blog post, five social posts, an email and an ad, then flows into your CRM and follow-up sequence automatically. The tools are the instruments; the workflow is the music. Build the workflow first, then plug tools into it.',
      },
      {
        type: 'quote',
        text: 'The goal is never to use more AI tools. It is to build one system that quietly does the work of a whole team.',
        cite: 'Suresh Bishwakarma',
      },
      { type: 'heading', id: 'start-small', text: 'Start with one, not seven' },
      {
        type: 'paragraph',
        text: 'Do not try to adopt everything at once — that is the fastest way to overwhelm and quit. Pick the single tool that solves your biggest bottleneck this month, master it, then add the next. Momentum beats perfection. If you would like help designing a stack around your specific business, book a free consultation and we will map it out together.',
      },
    ],
  },
  {
    slug: 'local-seo-guide-nepal',
    title: 'The Complete Local SEO Guide for Nepali Businesses',
    excerpt:
      'If customers near you cannot find you on Google, you are losing sales every day. Here is a practical, step-by-step local SEO guide built for businesses in Nepal.',
    category: 'SEO',
    tags: ['SEO', 'Local SEO', 'Nepal', 'Small Business'],
    author: 'Suresh Bishwakarma',
    date: '2026-07-08',
    readingMinutes: 7,
    cover:
      'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=1600&q=80',
    content: [
      {
        type: 'paragraph',
        text: 'When someone in your city searches for what you sell, do they find you or your competitor? For most local businesses, local SEO is the single highest-return marketing investment there is — and most are barely doing it. This guide walks through exactly how to show up when nearby customers are ready to buy.',
      },
      { type: 'heading', id: 'why-local-seo', text: 'Why local SEO matters more than you think' },
      {
        type: 'paragraph',
        text: 'People who search "near me" or for a service in their city are ready to act — they are not browsing, they are buying. Ranking in the local map pack puts your business in front of them at the exact moment of intent. For a shop, clinic, restaurant or service business in Nepal, that visibility turns directly into calls, visits and sales.',
      },
      { type: 'heading', id: 'google-business-profile', text: 'Step 1: Perfect your Google Business Profile' },
      {
        type: 'list',
        items: [
          'Claim and fully complete your profile — every field, accurately.',
          'Choose the most specific business category that fits what you do.',
          'Add real photos of your business, products and team.',
          'Keep your name, address and phone number identical everywhere online.',
          'Post updates and offers regularly to signal that you are active.',
        ],
      },
      { type: 'heading', id: 'reviews', text: 'Step 2: Build a steady flow of reviews' },
      {
        type: 'paragraph',
        text: 'Reviews are one of the strongest local ranking signals — and the strongest trust signal for customers. Make asking for reviews a simple, consistent habit: a friendly message after a purchase, a QR code at your counter, a link in your invoices. Always reply to reviews, positive and negative, politely and promptly. It shows Google and future customers that you care.',
      },
      {
        type: 'quote',
        text: 'Local SEO is not about tricking Google. It is about clearly telling Google what you do, where you do it, and proving that customers trust you.',
        cite: 'Suresh Bishwakarma',
      },
      { type: 'heading', id: 'get-started', text: 'Step 3: Consistency wins the long game' },
      {
        type: 'paragraph',
        text: 'Local SEO is not a one-time task — it is a habit that compounds. Keep your profile fresh, keep earning reviews, keep your listings consistent, and add helpful local content over time. Do this steadily and you will quietly overtake competitors who set it up once and forgot it. Want a done-for-you local SEO plan for your business? Let us talk.',
      },
    ],
  },
  {
    slug: 'why-your-website-isnt-converting',
    title: 'Why Your Website Is Not Converting (And How to Fix It)',
    excerpt:
      'Traffic without conversions is just expensive vanity. Here are the most common reasons visitors leave without buying — and the practical fixes that turn them into customers.',
    category: 'Conversion',
    tags: ['Conversion', 'Web', 'CRO', 'Landing Pages'],
    author: 'Suresh Bishwakarma',
    date: '2026-07-01',
    readingMinutes: 7,
    cover:
      'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1600&q=80',
    content: [
      {
        type: 'paragraph',
        text: 'Getting people to your website is only half the battle. If they arrive and leave without taking action, all that traffic — and the money you spent to get it — is wasted. The good news: most conversion problems come down to a handful of fixable issues. Here is what to look for and how to fix it.',
      },
      { type: 'heading', id: 'why-not-converting', text: 'The usual suspects' },
      {
        type: 'list',
        items: [
          'It is not clear what you do or who you help within five seconds.',
          'There is no obvious next step — or too many competing ones.',
          'The page is slow, especially on mobile.',
          'It talks about you, not about the customer and their problem.',
          'There is nothing to build trust — no proof, reviews or results.',
        ],
      },
      { type: 'heading', id: 'clarity', text: 'Fix 1: Lead with clarity, not cleverness' },
      {
        type: 'paragraph',
        text: 'A confused visitor never buys. Within seconds, your page should answer three questions: what do you offer, who is it for, and what should I do next. Swap clever slogans for a clear promise, and give every page one primary call to action. Clarity almost always beats creativity when it comes to conversion.',
      },
      { type: 'heading', id: 'friction', text: 'Fix 2: Remove friction and add trust' },
      {
        type: 'paragraph',
        text: 'Every extra step, slow load and unnecessary form field costs you customers. Speed up your pages, shorten your forms, and make the path to action obvious. Then earn belief with proof — testimonials, real results, recognisable logos and clear guarantees. People buy when the reward feels certain and the effort feels small.',
      },
      {
        type: 'quote',
        text: 'You do not need more traffic as much as you need to waste less of the traffic you already have.',
        cite: 'Suresh Bishwakarma',
      },
      { type: 'heading', id: 'test', text: 'Fix 3: Test, do not guess' },
      {
        type: 'paragraph',
        text: 'Your opinion about your website matters far less than your visitors behaviour. Use analytics to see where people drop off, form a simple hypothesis, and test one change at a time. Small, consistent improvements to your headline, offer and call to action compound into a dramatically more profitable website. If yours is not converting the way it should, book a free consultation and I will help you find the leaks.',
      },
    ],
  },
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
