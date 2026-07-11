import Link from 'next/link';
import { cn } from '@/lib/utils';

/**
 * Text-based wordmark matching the Digital Suresh brand:
 * bold "digital" + coral dot, with letter-spaced "suresh" beneath.
 * Rendered as type so it stays crisp at any size and theme.
 */
export function Logo({ className, href = '/' }: { className?: string; href?: string }) {
  return (
    <Link
      href={href}
      aria-label="Digital Suresh — home"
      className={cn('group inline-flex flex-col leading-none', className)}
    >
      <span className="font-heading text-2xl font-extrabold tracking-tight text-white">
        digital
        <span className="text-[#FF5A5F]">.</span>
      </span>
      <span className="mt-0.5 text-[0.6rem] font-medium uppercase tracking-[0.42em] text-muted-foreground transition-colors group-hover:text-primary">
        suresh
      </span>
    </Link>
  );
}
