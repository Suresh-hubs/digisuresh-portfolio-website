import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/section-heading';
import { Reveal } from '@/components/motion/reveal';
import { technologies } from '@/data/content';

export function Technologies() {
  return (
    <section className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="Tech Stack"
          title={
            <>
              The <span className="text-gradient">tools</span> behind the results
            </>
          }
          description="A modern, best-in-class stack of AI and marketing tools — chosen for what they deliver, not for hype."
        />

        <Reveal className="mt-12">
          <div className="flex flex-wrap justify-center gap-3">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="glass rounded-full px-4 py-2 text-sm font-medium text-white/85 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
              >
                {tech}
              </span>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
