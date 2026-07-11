import { Container } from '@/components/ui/container';
import { Badge } from '@/components/ui/badge';
import { Breadcrumbs, type Crumb } from '@/components/breadcrumbs';
import { Reveal } from '@/components/motion/reveal';

interface PageHeroProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  crumbs?: Crumb[];
  children?: React.ReactNode;
}

/** Consistent hero used at the top of every inner page. */
export function PageHero({ eyebrow, title, description, crumbs, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-32 pb-12 md:pt-40 md:pb-16">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full bg-grid bg-grid-fade opacity-40" />
      <Container>
        {crumbs && <Breadcrumbs items={crumbs} className="mb-6" />}
        <div className="max-w-3xl">
          {eyebrow && (
            <Reveal>
              <Badge>
                <span className="size-1.5 rounded-full bg-primary" />
                {eyebrow}
              </Badge>
            </Reveal>
          )}
          <Reveal delay={0.05}>
            <h1 className="mt-4 text-display font-bold leading-[1.05] text-balance">{title}</h1>
          </Reveal>
          {description && (
            <Reveal delay={0.1}>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{description}</p>
            </Reveal>
          )}
          {children && <Reveal delay={0.15}>{children}</Reveal>}
        </div>
      </Container>
    </section>
  );
}
