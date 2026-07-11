import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/section-heading';
import { CaseStudyCard } from '@/components/cards/case-study-card';
import { caseStudies } from '@/data/case-studies';

export function CaseStudies() {
  return (
    <section className="section-padding" id="case-studies">
      <Container>
        <SectionHeading
          eyebrow="Case Studies"
          title={
            <>
              Real businesses. <span className="text-gradient">Real results.</span>
            </>
          }
          description="A selection of engagements where AI-powered marketing translated directly into revenue and growth."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {caseStudies.map((study, i) => (
            <CaseStudyCard key={study.slug} study={study} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
