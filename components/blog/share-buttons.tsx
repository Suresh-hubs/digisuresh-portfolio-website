'use client';

import * as React from 'react';
import { Facebook, Linkedin, Twitter, Link2, Check } from 'lucide-react';
import { siteConfig } from '@/lib/site';
import { useToast } from '@/components/ui/toast';

export function ShareButtons({ slug, title }: { slug: string; title: string }) {
  const [copied, setCopied] = React.useState(false);
  const { toast } = useToast();
  const url = `${siteConfig.url}/blog/${slug}`;

  const shares = [
    {
      name: 'Twitter',
      icon: Twitter,
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
    },
    {
      name: 'Facebook',
      icon: Facebook,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast({ title: 'Link copied!', description: 'Share it anywhere you like.', variant: 'success' });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: 'Could not copy link', variant: 'error' });
    }
  };

  return (
    <div className="flex items-center gap-2">
      <span className="mr-1 text-sm text-muted-foreground">Share:</span>
      {shares.map((share) => (
        <a
          key={share.name}
          href={share.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${share.name}`}
          className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-muted-foreground transition-all hover:border-primary/50 hover:text-primary"
        >
          <share.icon className="size-4" />
        </a>
      ))}
      <button
        type="button"
        onClick={copy}
        aria-label="Copy link"
        className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-muted-foreground transition-all hover:border-primary/50 hover:text-primary"
      >
        {copied ? <Check className="size-4 text-accent" /> : <Link2 className="size-4" />}
      </button>
    </div>
  );
}
