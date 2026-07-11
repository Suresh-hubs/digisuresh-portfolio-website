'use client';

import { Facebook, Instagram, Youtube } from 'lucide-react';
import { motion } from 'framer-motion';
import { TikTokIcon } from '@/components/icon';
import { socials } from '@/lib/site';

const iconFor = {
  facebook: Facebook,
  instagram: Instagram,
  youtube: Youtube,
  tiktok: TikTokIcon,
} as const;

/** Vertical social rail pinned to the left edge — desktop only. */
export function FloatingSocial() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1, duration: 0.6 }}
      className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
      aria-label="Social media links"
    >
      <span className="mb-1 h-16 w-px bg-gradient-to-b from-transparent to-white/20" />
      {socials.map((social) => {
        const IconComp = iconFor[social.icon];
        return (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Follow on ${social.name} (opens in a new tab)`}
            className="group flex size-10 items-center justify-center rounded-full border border-white/10 bg-background/60 text-muted-foreground backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
          >
            <IconComp width={16} height={16} />
          </a>
        );
      })}
      <span className="mt-1 h-16 w-px bg-gradient-to-t from-transparent to-white/20" />
    </motion.div>
  );
}
