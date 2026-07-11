import * as React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'outline' | 'accent';
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide',
        variant === 'default' && 'border border-primary/25 bg-primary/10 text-primary',
        variant === 'accent' && 'border border-accent/25 bg-accent/10 text-accent',
        variant === 'outline' && 'border border-white/15 bg-white/[0.03] text-muted-foreground',
        className,
      )}
      {...props}
    />
  );
}
