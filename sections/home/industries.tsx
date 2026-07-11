import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/section-heading';
import { Icon } from '@/components/icon';
import { StaggerGroup, StaggerItem } from '@/components/motion/reveal';
import { industries } from '@/data/content';

export function Industries() {
  return (
    <section className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="Industries"
          title={
            <>
              Industries I <span className="text-gradient">work with</span>
            </>
          }
          description="AI marketing principles apply everywhere — but I tailor the strategy to the realities of your industry."
        />

        <StaggerGroup className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {industries.map((industry) => (
            <StaggerItem key={industry.name}>
              <div className="glass-card group flex items-center gap-3 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-primary ring-1 ring-white/10 transition-colors group-hover:bg-primary/10">
                  <Icon name={industry.icon} className="size-5" />
                </span>
                <span className="text-sm font-medium text-white/90">{industry.name}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
