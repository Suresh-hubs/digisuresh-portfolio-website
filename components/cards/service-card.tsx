import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Icon } from '@/components/icon';
import { Button } from '@/components/ui/button';
import type { Service } from '@/types';

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="glass-card glow-border group flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-glow">
      <div className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 text-primary ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-110">
        <Icon name={service.icon} className="size-6" />
      </div>

      <h3 className="mt-5 font-heading text-lg font-semibold text-white">{service.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.shortDescription}</p>

      <ul className="mt-4 space-y-2">
        {service.benefits.slice(0, 3).map((benefit) => (
          <li key={benefit} className="flex items-start gap-2 text-sm text-white/80">
            <Check className="mt-0.5 size-4 shrink-0 text-accent" />
            {benefit}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center gap-2 pt-2">
        <Button asChild variant="outline" size="sm" className="flex-1">
          <Link href={`/services/${service.slug}`}>
            Learn More <ArrowRight className="size-3.5" />
          </Link>
        </Button>
        <Button asChild size="sm" className="flex-1">
          <Link href="/contact#book">Book Now</Link>
        </Button>
      </div>
    </article>
  );
}
