import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/section-heading';
import { Icon } from '@/components/icon';
import { StaggerGroup, StaggerItem } from '@/components/motion/reveal';
import { whyChooseMe } from '@/data/content';

export function WhyChooseMe() {
  return (
    <section className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="Why Choose Me"
          title={
            <>
              A rare mix of <span className="text-gradient">AI expertise</span> and marketing that
              works
            </>
          }
          description="Most agencies sell tactics. I build systems. Here's what makes working with Digital Suresh different."
        />

        <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {whyChooseMe.map((item) => (
            <StaggerItem key={item.title}>
              <div className="glass-card group h-full p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 text-primary ring-1 ring-white/10 transition-transform group-hover:scale-110">
                  <Icon name={item.icon} className="size-6" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
