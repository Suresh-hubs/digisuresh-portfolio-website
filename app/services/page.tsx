import type { Metadata } from 'next';
import { PageHero } from '@/components/page-hero';
import { Container } from '@/components/ui/container';
import { ServicesGrid } from '@/sections/services/services-grid';
import { Process } from '@/sections/home/process';
import { CTASection } from '@/components/cta-section';
import { FAQSection } from '@/components/faq-section';
import { JsonLd } from '@/components/json-ld';
import { buildMetadata, breadcrumbSchema } from '@/lib/metadata';
import { services, serviceCategories } from '@/data/services';
import { homeFaq } from '@/data/content';

export const metadata: Metadata = buildMetadata({
  title: 'AI Marketing Services',
  description:
    'Explore 24 AI-powered marketing services — from strategy, SEO and automation to ads, web development and consulting. Built to grow your revenue.',
  path: '/services',
});

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        eyebrow="Services"
        crumbs={crumbs}
        title={
          <>
            End-to-end <span className="text-gradient">AI marketing services</span>
          </>
        }
        description="Whatever your growth challenge, there's a system for it. Explore the full range of services — each designed to turn attention into measurable revenue."
      />

      <section className="pb-12">
        <Container>
          <ServicesGrid services={services} categories={serviceCategories} />
        </Container>
      </section>

      <Process />
      <FAQSection items={homeFaq} />
      <CTASection />
    </>
  );
}
