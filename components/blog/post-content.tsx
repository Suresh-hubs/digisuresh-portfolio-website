import { Check } from 'lucide-react';
import type { BlogBlock } from '@/types';

/** Renders structured blog blocks into styled article content. */
export function PostContent({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'heading':
            return (
              <h2
                key={i}
                id={block.id}
                className="scroll-mt-28 pt-4 font-heading text-2xl font-bold text-white"
              >
                {block.text}
              </h2>
            );
          case 'paragraph':
            return (
              <p key={i} className="text-base leading-relaxed text-muted-foreground md:text-lg">
                {block.text}
              </p>
            );
          case 'list':
            return (
              <ul key={i} className="space-y-3">
                {block.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-muted-foreground">
                    <Check className="mt-1 size-4 shrink-0 text-accent" />
                    <span className="md:text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            );
          case 'quote':
            return (
              <figure
                key={i}
                className="glass-card border-l-2 border-primary p-6 md:p-8"
              >
                <blockquote className="font-heading text-xl font-medium text-white md:text-2xl">
                  “{block.text}”
                </blockquote>
                {block.cite && (
                  <figcaption className="mt-3 text-sm text-muted-foreground">— {block.cite}</figcaption>
                )}
              </figure>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
