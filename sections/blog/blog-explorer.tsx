'use client';

import * as React from 'react';
import Link from 'next/link';
import { Search, Tag as TagIcon, TrendingUp, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { BlogCard } from '@/components/cards/blog-card';
import { NewsletterForm } from '@/components/newsletter-form';
import { cn } from '@/lib/utils';
import type { BlogPost } from '@/types';

interface BlogExplorerProps {
  posts: BlogPost[];
  categories: string[];
  tags: string[];
  popular: BlogPost[];
}

const PAGE_SIZE = 6;

export function BlogExplorer({ posts, categories, tags, popular }: BlogExplorerProps) {
  const [query, setQuery] = React.useState('');
  const [category, setCategory] = React.useState('All');
  const [tag, setTag] = React.useState<string | null>(null);
  const [page, setPage] = React.useState(1);

  const filtered = React.useMemo(() => {
    return posts.filter((post) => {
      const matchesQuery =
        query.trim() === '' ||
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === 'All' || post.category === category;
      const matchesTag = !tag || post.tags.includes(tag);
      return matchesQuery && matchesCategory && matchesTag;
    });
  }, [posts, query, category, tag]);

  React.useEffect(() => setPage(1), [query, category, tag]);

  const visible = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = visible.length < filtered.length;
  const hasFilters = query || category !== 'All' || tag;

  const clearFilters = () => {
    setQuery('');
    setCategory('All');
    setTag(null);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      {/* Main column */}
      <div className="lg:col-span-8">
        {/* Category tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {['All', ...categories].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-medium transition-all',
                category === cat
                  ? 'border-primary/50 bg-primary/10 text-primary'
                  : 'border-white/10 bg-white/[0.03] text-muted-foreground hover:text-white',
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {hasFilters && (
          <div className="mb-6 flex items-center gap-3 text-sm text-muted-foreground">
            <span>
              {filtered.length} {filtered.length === 1 ? 'article' : 'articles'} found
            </span>
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 text-primary hover:underline"
            >
              <X className="size-3.5" /> Clear filters
            </button>
          </div>
        )}

        {visible.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2">
            {visible.map((post, i) => (
              <BlogCard key={post.slug} post={post} priority={i < 2} />
            ))}
          </div>
        ) : (
          <div className="glass-card p-12 text-center">
            <p className="text-muted-foreground">No articles match your search. Try another term.</p>
          </div>
        )}

        {hasMore && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setPage((p) => p + 1)}
              className="rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-white transition-colors hover:border-primary/50 hover:text-primary"
            >
              Load more articles
            </button>
          </div>
        )}
      </div>

      {/* Sidebar */}
      <aside className="space-y-8 lg:col-span-4">
        {/* Search */}
        <div className="glass-card p-6">
          <label htmlFor="blog-search" className="mb-3 block text-sm font-semibold text-white">
            Search articles
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="blog-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search…"
              className="pl-10"
            />
          </div>
        </div>

        {/* Popular */}
        <div className="glass-card p-6">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
            <TrendingUp className="size-4 text-primary" /> Popular articles
          </h3>
          <ul className="mt-4 space-y-4">
            {popular.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="group flex gap-3">
                  <span className="mt-1 text-sm font-medium text-white/90 transition-colors group-hover:text-primary">
                    {post.title}
                  </span>
                </Link>
                <span className="text-xs text-muted-foreground">{post.readingMinutes} min read</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tags */}
        <div className="glass-card p-6">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
            <TagIcon className="size-4 text-primary" /> Browse by tag
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTag(tag === t ? null : t)}
                className={cn(
                  'rounded-full border px-3 py-1.5 text-xs transition-all',
                  tag === t
                    ? 'border-primary/50 bg-primary/10 text-primary'
                    : 'border-white/10 bg-white/[0.03] text-muted-foreground hover:text-white',
                )}
              >
                #{t}
              </button>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="glass-card glow-border p-6">
          <h3 className="text-sm font-semibold text-white">Get the newsletter</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Weekly AI marketing tactics, straight to your inbox.
          </p>
          <div className="mt-4">
            <NewsletterForm variant="compact" />
          </div>
        </div>
      </aside>
    </div>
  );
}
