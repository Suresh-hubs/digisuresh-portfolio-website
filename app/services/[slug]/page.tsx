import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, X, ArrowRight, Sparkles, Clock, Package, CalendarCheck, Tag } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Icon } from '@/components/icon';
import { SectionHeading } from '@/components/section-heading';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/motion/reveal';
import { ServiceCard } from '@/components/cards/service-card';
import { FAQSection } from '@/components/faq-section';
import { CTASection } from '@/components/cta-section';
import { JsonLd } from '@/components/json-ld';
import { buildMetadata, breadcrumbSchema, faqSchema } from '@/lib/metadata';
import { services, getServiceBySlug, getRelatedServices } from '@/data/services';

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildMetadata({
    title: `${service.title} Services`,
    description: service.shortDescription,
    path: `/services/${service.slug}`,
    keywords: [service.title, `${service.title} Nepal`],
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = getRelatedServices(slug);
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: service.title, href: `/services/${service.slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={faqSchema(service.faq)} />

      <PageHero
        eyebrow={service.category}
        crumbs={crumbs}
        title={service.title}
        description={service.shortDescription}
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/contact#book">
              <CalendarCheck className="size-4" />
              Book a Consultation
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/services">
              All Services <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </PageHero>

      {/* Overview */}
      <section className="section-padding pt-8">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <div className="glass-card p-8">
                <Badge className="mb-4">
                  <Sparkles className="size-3.5" /> Overview
                </Badge>
                <p className="text-lg leading-relaxed text-white/90">{service.overview}</p>
              </div>
            </Reveal>

            {/* Quick facts */}
            <Reveal delay={0.08} className="lg:col-span-4">
              <div className="glass-card glow-border h-full p-8">
                <h3 className="font-heading text-lg font-semibold text-white">At a glance</h3>
                <ul className="mt-5 space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 size-5 shrink-0 text-primary" />
                    <span>
                      <span className="block font-medium text-white">Timeline</span>
                      <span className="text-muted-foreground">{service.timeline}</span>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Tag className="mt-0.5 size-5 shrink-0 text-primary" />
                    <span>
                      <span className="block font-medium text-white">Investment</span>
                      <span className="text-muted-foreground">{service.pricingFrom}</span>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Icon name={service.icon} className="mt-0.5 size-5 shrink-0 text-primary" />
                    <span>
                      <span className="block font-medium text-white">Category</span>
                      <span className="text-muted-foreground">{service.category}</span>
                    </span>
                  </li>
                </ul>
                <Button asChild className="mt-7 w-full">
                  <Link href="/contact#book">Get a Free Quote</Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Problems & Solutions */}
      <section className="section-padding pt-0">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="glass-card h-full p-8">
                <h3 className="font-heading text-xl font-bold text-white">The problems you face</h3>
                <ul className="mt-6 space-y-4">
                  {service.problems.map((problem) => (
                    <li key={problem} className="flex items-start gap-3 text-white/85">
                      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-400">
                        <X className="size-4" />
                      </span>
                      {problem}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="glass-card glow-border h-full p-8">
                <h3 className="font-heading text-xl font-bold text-white">How I solve them</h3>
                <ul className="mt-6 space-y-4">
                  {service.solutions.map((solution) => (
                    <li key={solution} className="flex items-start gap-3 text-white/85">
                      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                        <Check className="size-4" />
                      </span>
                      {solution}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <section className="section-padding pt-0">
        <Container>
          <SectionHeading
            eyebrow="Benefits"
            title={
              <>
                What you <span className="text-gradient">gain</span>
              </>
            }
          />
          <StaggerGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.benefits.map((benefit) => (
              <StaggerItem key={benefit}>
                <div className="glass-card h-full p-6">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                    <Check className="size-5" />
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-white/85">{benefit}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Features */}
      <section className="section-padding pt-0">
        <Container>
          <SectionHeading
            eyebrow="Features"
            title={
              <>
                What&apos;s <span className="text-gradient">included</span>
              </>
            }
          />
          <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-2">
            {service.features.map((feature) => (
              <StaggerItem key={feature.title}>
                <div className="glass-card flex h-full items-start gap-4 p-6">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 text-primary ring-1 ring-white/10">
                    <Sparkles className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-heading font-semibold text-white">{feature.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Process & Timeline */}
      <section className="section-padding pt-0">
        <Container>
          <SectionHeading
            eyebrow="The Process"
            title={
              <>
                How we&apos;ll <span className="text-gradient">work together</span>
              </>
            }
            description={`Typical timeline: ${service.timeline}.`}
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08}>
                <div className="glass-card relative h-full p-6">
                  <span className="font-heading text-4xl font-bold text-white/10">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Deliverables & Pricing */}
      <section className="section-padding pt-0">
        <Container>
          <div className="grid gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="glass-card h-full p-8">
                <div className="flex items-center gap-3">
                  <Package className="size-6 text-primary" />
                  <h3 className="font-heading text-xl font-bold text-white">What you&apos;ll receive</h3>
                </div>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-white/85">
                      <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="glass-card glow-border relative flex h-full flex-col overflow-hidden p-8">
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
                <Badge variant="accent" className="self-start">
                  Investment
                </Badge>
                <p className="mt-4 font-heading text-3xl font-bold text-white">
                  Tailored to your goals
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{service.pricingFrom}</p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  Every business is different, so I don&apos;t do one-size-fits-all packages. Book a
                  free consultation and I&apos;ll put together a transparent, no-obligation proposal
                  matched to your goals and budget.
                </p>
                <Button asChild size="lg" className="mt-6">
                  <Link href="/contact#book">
                    <CalendarCheck className="size-4" />
                    Get Your Custom Quote
                  </Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <FAQSection items={service.faq} />

      {/* Related services */}
      {related.length > 0 && (
        <section className="section-padding pt-0">
          <Container>
            <SectionHeading
              eyebrow="Related Services"
              title={
                <>
                  You might also <span className="text-gradient">need</span>
                </>
              }
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ServiceCard key={item.slug} service={item} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTASection
        title={
          <>
            Ready to get started with{' '}
            <span className="text-gradient">{service.title}?</span>
          </>
        }
      />
    </>
  );
}
