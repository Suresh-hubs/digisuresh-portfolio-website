import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/section-heading';
import { ServiceCard } from '@/components/cards/service-card';
import { StaggerGroup, StaggerItem } from '@/components/motion/reveal';
import { services } from '@/data/services';

// Show a curated set on the homepage; full list lives on /services.
const homeServices = services.filter((s) =>
  [
    'ai-marketing-strategy',
    'seo',
    'ai-automation',
    'lead-generation',
    'ai-content-creation',
    'google-ads',
  ].includes(s.slug),
);

export function ServicesOverview() {
  return (
    <section className="section-padding" id="services">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title={
            <>
              AI marketing services that <span className="text-gradient">move the needle</span>
            </>
          }
          description="From strategy to execution, every service is engineered around one goal: more qualified leads and more revenue for your business."
        />

        <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {homeServices.map((service) => (
            <StaggerItem key={service.slug}>
              <ServiceCard service={service} />
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="mt-12 text-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/services">
              View all 24 services <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
