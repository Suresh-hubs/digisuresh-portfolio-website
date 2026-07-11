import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/section-heading';
import { BlogCard } from '@/components/cards/blog-card';
import { StaggerGroup, StaggerItem } from '@/components/motion/reveal';
import { blogPosts } from '@/data/blog';

const latest = blogPosts.slice(0, 3);

export function LatestBlogs() {
  return (
    <section className="section-padding">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Blog"
            title={
              <>
                Insights on <span className="text-gradient">AI marketing</span>
              </>
            }
            description="Practical, no-fluff articles on using AI to grow your business — written from real experience."
          />
          <Button asChild variant="outline" className="hidden shrink-0 md:inline-flex">
            <Link href="/blog">
              All articles <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latest.map((post) => (
            <StaggerItem key={post.slug}>
              <BlogCard post={post} />
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="mt-10 text-center md:hidden">
          <Button asChild variant="outline">
            <Link href="/blog">
              All articles <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
