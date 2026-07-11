import { Facebook, Instagram, Youtube } from 'lucide-react';
import { TikTokIcon } from '@/components/icon';
import { socials } from '@/lib/site';
import { cn } from '@/lib/utils';

const iconFor = {
  facebook: Facebook,
  instagram: Instagram,
  youtube: Youtube,
  tiktok: TikTokIcon,
} as const;

interface SocialLinksProps {
  className?: string;
  itemClassName?: string;
  size?: number;
}

/** Renders all brand social links; every link opens in a new tab. */
export function SocialLinks({ className, itemClassName, size = 18 }: SocialLinksProps) {
  return (
    <ul className={cn('flex items-center gap-2', className)}>
      {socials.map((social) => {
        const IconComp = iconFor[social.icon];
        return (
          <li key={social.name}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow Digital Suresh on ${social.name} (opens in a new tab)`}
              className={cn(
                'group flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/10 hover:text-primary',
                itemClassName,
              )}
            >
              <IconComp width={size} height={size} className="transition-transform group-hover:scale-110" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
