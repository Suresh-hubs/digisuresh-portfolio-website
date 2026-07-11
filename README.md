# Digital Suresh — Portfolio Website

A premium, production-ready portfolio & lead-generation website for **Digital Suresh**
(Suresh Bishwakarma) — AI Marketing Expert & Consultant based in Tilottama, Nepal.

Built to build authority, generate consultation bookings and position Digital Suresh as
Nepal's leading AI marketing expert.

## ✨ Highlights

- **Dark, luxury, AI-inspired UI** — glassmorphism, gradient accents, animated ambient background
- **Fully responsive** — mobile → ultra-wide
- **13-section homepage**, About, filterable Services (24 services), Blog, Contact
- **24 individual service pages** + **6 blog articles** — statically generated
- **SEO complete** — metadata, Open Graph, Twitter cards, JSON-LD (Organization, Breadcrumb, FAQ, Article), sitemap, robots
- **Accessible** — semantic HTML, skip link, ARIA, keyboard-friendly, reduced-motion support
- **Backend-ready** — contact form, newsletter and CMS integration points stubbed

## 🧱 Tech Stack

| Area        | Choice                                              |
| ----------- | --------------------------------------------------- |
| Framework   | Next.js 15 (App Router, Server Components)           |
| Language    | TypeScript (strict)                                 |
| Styling     | Tailwind CSS 3 + custom design tokens               |
| UI          | Radix primitives (shadcn-style) + custom components |
| Animation   | Framer Motion                                       |
| Icons       | Lucide React                                        |
| Forms       | React Hook Form + Zod                               |
| Fonts       | Space Grotesk (headings) + Inter (body)             |

## 🚀 Getting Started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint       # eslint
npm run format     # prettier
```

## 📁 Project Structure

```
app/                 App Router pages, layout, sitemap, robots
  about/             About page
  services/          Services listing + [slug] detail pages
  blog/              Blog listing + [slug] article pages
  contact/           Contact page
components/           Reusable UI + feature components
  ui/                Primitives (button, badge, input, accordion, toast…)
  cards/             Service / blog / testimonial / case-study cards
  motion/            Reveal, stagger and animated-counter helpers
  layout/            Header, footer, floating social, scroll progress
  blog/              Post content, table of contents, share buttons
sections/            Page section compositions (home, services, blog, contact)
data/                Content: services, blog, testimonials, case studies…
lib/                 site config, metadata/SEO helpers, utils
types/               Shared TypeScript types
public/              Static assets (favicon, portrait placeholder)
```

## 🖼️ Replacing the portrait

The hero and About page use `/public/suresh-portrait.svg` as a placeholder.
Drop a real photo at `public/suresh.jpg` and update the `src` in:

- `sections/home/hero.tsx`
- `app/about/page.tsx`

(Two professional photos were provided with the brief — export one to `public/suresh.jpg`.)

## 🔌 Backend integration points

All data is currently local and typed, making a CMS/API swap trivial:

- **Contact form** — `sections/contact/contact-form.tsx` → POST to `/api/contact`
- **Newsletter** — `components/newsletter-form.tsx` → POST to `/api/newsletter`
- **Blog** — `data/blog.ts` uses structured blocks; swap for a headless CMS fetch
- **Booking** — wire `siteConfig.bookingUrl` to Cal.com / Calendly
- See `.env.example` for environment variables

## 📈 Performance

Statically pre-rendered (SSG) across all 40 routes, optimized fonts and images,
package-import optimization for `lucide-react` and `framer-motion`.

---

© Digital Suresh. Built with Next.js.
