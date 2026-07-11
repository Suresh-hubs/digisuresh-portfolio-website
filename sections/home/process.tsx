import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/section-heading';
import { Icon } from '@/components/icon';
import { Reveal } from '@/components/motion/reveal';
import { processSteps } from '@/data/content';

export function Process() {
  return (
    <section className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="My Process"
          title={
            <>
              A clear path from <span className="text-gradient">idea to impact</span>
            </>
          }
          description="No black boxes. A simple, proven four-step process that keeps every engagement focused on results."
        />

        <div className="relative mt-16">
          {/* Connecting line */}
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block" />

          <div className="grid gap-8 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.1}>
                <div className="relative text-center lg:text-left">
                  <div className="mx-auto flex size-16 items-center justify-center rounded-2xl border border-white/10 bg-surface text-primary shadow-glow lg:mx-0">
                    <Icon name={step.icon} className="size-7" />
                  </div>
                  <span className="mt-5 block font-heading text-sm font-bold tracking-widest text-primary">
                    STEP {step.step}
                  </span>
                  <h3 className="mt-1 font-heading text-xl font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
