import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Clock, Calendar, ArrowLeft } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Badge } from '@/components/ui/badge';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { Reveal } from '@/components/motion/reveal';
import { PostContent } from '@/components/blog/post-content';
import { TableOfContents } from '@/components/blog/table-of-contents';
import { ShareButtons } from '@/components/blog/share-buttons';
import { BlogCard } from '@/components/cards/blog-card';
import { NewsletterSection } from '@/sections/home/newsletter';
import { CTASection } from '@/components/cta-section';
import { JsonLd } from '@/components/json-ld';
import { buildMetadata, breadcrumbSchema, articleSchema } from '@/lib/metadata';
import { formatDate } from '@/lib/utils';
import { siteConfig } from '@/lib/site';
import { blogPosts, getPostBySlug, getRelatedPosts } from '@/data/blog';

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.cover,
    type: 'article',
    publishedTime: post.date,
    keywords: post.tags,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(slug);
  const toc = post.content
    .filter((b): b is Extract<typeof b, { type: 'heading' }> => b.type === 'heading')
    .map((b) => ({ id: b.id, text: b.text }));

  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: post.title, href: `/blog/${post.slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd
        data={articleSchema({
          title: post.title,
          description: post.excerpt,
          date: post.date,
          author: post.author,
          image: post.cover,
          path: `/blog/${post.slug}`,
        })}
      />

      <article>
        {/* Header */}
        <header className="pt-32 md:pt-40">
          <Container>
            <Breadcrumbs items={crumbs} className="mb-6" />
            <div className="mx-auto max-w-3xl">
              <Badge>{post.category}</Badge>
              <h1 className="mt-4 text-display font-bold leading-[1.08] text-balance">{post.title}</h1>
              <p className="mt-5 text-lg text-muted-foreground">{post.excerpt}</p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-white/10 py-5">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 text-sm font-semibold text-white ring-1 ring-white/10">
                    SB
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{post.author}</p>
                    <p className="text-xs text-muted-foreground">{siteConfig.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="size-4" /> {formatDate(post.date)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="size-4" /> {post.readingMinutes} min read
                  </span>
                </div>
              </div>
            </div>
          </Container>
        </header>

        {/* Cover */}
        <Container className="mt-10">
          <Reveal className="mx-auto max-w-5xl">
            <div className="glass-card overflow-hidden rounded-3xl p-2">
              <div className="relative aspect-[16/8] overflow-hidden rounded-2xl">
                <Image
                  src={post.cover}
                  alt={post.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </Container>

        {/* Body + TOC */}
        <Container className="mt-14">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <PostContent blocks={post.content} />

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-muted-foreground"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <ShareButtons slug={post.slug} title={post.title} />
              </div>

              <div className="mt-8">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                  <ArrowLeft className="size-4" /> Back to all articles
                </Link>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 space-y-6">
                <TableOfContents items={toc} />
              </div>
            </aside>
          </div>
        </Container>

        {/* Related */}
        {related.length > 0 && (
          <section className="section-padding">
            <Container>
              <h2 className="text-headline font-bold">
                Related <span className="text-gradient">articles</span>
              </h2>
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {related.map((item) => (
                  <BlogCard key={item.slug} post={item} />
                ))}
              </div>
            </Container>
          </section>
        )}
      </article>

      <NewsletterSection />
      <CTASection />
    </>
  );
}
