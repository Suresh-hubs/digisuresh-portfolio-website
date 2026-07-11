import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Clock, ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { Container } from '@/components/ui/container';
import { Badge } from '@/components/ui/badge';
import { Reveal } from '@/components/motion/reveal';
import { BlogExplorer } from '@/sections/blog/blog-explorer';
import { CTASection } from '@/components/cta-section';
import { JsonLd } from '@/components/json-ld';
import { buildMetadata, breadcrumbSchema } from '@/lib/metadata';
import { formatDate } from '@/lib/utils';
import { blogPosts, blogCategories, blogTags, featuredPost } from '@/data/blog';

export const metadata: Metadata = buildMetadata({
  title: 'Blog — AI Marketing Insights',
  description:
    'Practical, no-fluff articles on AI marketing, SEO, automation and lead generation to help you grow your business faster.',
  path: '/blog',
});

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Blog', href: '/blog' },
];

// Featured is highlighted separately; the rest feed the explorer.
const otherPosts = blogPosts.filter((p) => p.slug !== featuredPost.slug);
const popular = blogPosts.slice(0, 4);

export default function BlogPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        eyebrow="Blog"
        crumbs={crumbs}
        title={
          <>
            AI marketing <span className="text-gradient">insights & ideas</span>
          </>
        }
        description="Real, actionable strategies on using AI to grow your business — no hype, no jargon, just what works."
      />

      {/* Featured post */}
      <section className="pb-4">
        <Container>
          <Reveal>
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="glass-card glow-border group grid overflow-hidden lg:grid-cols-2"
            >
              <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
                <Image
                  src={featuredPost.cover}
                  alt={featuredPost.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent lg:bg-gradient-to-r" />
              </div>
              <div className="flex flex-col justify-center p-8 lg:p-12">
                <div className="flex items-center gap-3">
                  <Badge variant="accent">Featured</Badge>
                  <Badge variant="outline">{featuredPost.category}</Badge>
                </div>
                <h2 className="mt-5 font-heading text-2xl font-bold leading-tight text-white transition-colors group-hover:text-primary md:text-3xl">
                  {featuredPost.title}
                </h2>
                <p className="mt-4 text-muted-foreground">{featuredPost.excerpt}</p>
                <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
                  <time dateTime={featuredPost.date}>{formatDate(featuredPost.date)}</time>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3.5" /> {featuredPost.readingMinutes} min read
                  </span>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  Read article <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        </Container>
      </section>

      {/* Explorer */}
      <section className="section-padding pt-12">
        <Container>
          <BlogExplorer
            posts={otherPosts}
            categories={blogCategories}
            tags={blogTags}
            popular={popular}
          />
        </Container>
      </section>

      <CTASection />
    </>
  );
}
