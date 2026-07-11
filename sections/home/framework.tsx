import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/section-heading';
import { StaggerGroup, StaggerItem } from '@/components/motion/reveal';
import { framework } from '@/data/content';

export function Framework() {
  return (
    <section className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="AI Marketing Framework"
          title={
            <>
              {framework.name.split('.').map((part, i) =>
                i === 0 ? (
                  <span key={i} className="text-gradient">
                    {part}
                  </span>
                ) : (
                  <span key={i}>{part}</span>
                ),
              )}
            </>
          }
          description={framework.subtitle}
        />

        <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {framework.pillars.map((pillar) => (
            <StaggerItem key={pillar.letter}>
              <div className="glass-card glow-border group flex h-full items-start gap-5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 font-heading text-2xl font-bold text-gradient ring-1 ring-white/10">
                  {pillar.letter}
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-white">{pillar.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
