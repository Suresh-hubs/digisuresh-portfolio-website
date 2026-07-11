import { Star, Quote } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { Testimonial } from '@/types';

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="glass-card flex h-full flex-col p-6">
      <Quote className="size-8 text-primary/40" aria-hidden />
      <div className="mt-3 flex gap-0.5" aria-label={`${testimonial.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={i < testimonial.rating ? 'size-4 fill-accent text-accent' : 'size-4 text-white/20'}
          />
        ))}
      </div>

      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-white/90">
        “{testimonial.quote}”
      </blockquote>

      {testimonial.result && (
        <Badge variant="accent" className="mt-4 self-start">
          {testimonial.result}
        </Badge>
      )}

      <figcaption className="mt-5 flex items-center gap-3 border-t border-white/10 pt-5">
        <span className="flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 text-sm font-semibold text-white ring-1 ring-white/10">
          {testimonial.avatarInitials}
        </span>
        <span>
          <span className="block text-sm font-semibold text-white">{testimonial.name}</span>
          <span className="block text-xs text-muted-foreground">
            {testimonial.role}, {testimonial.company}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
