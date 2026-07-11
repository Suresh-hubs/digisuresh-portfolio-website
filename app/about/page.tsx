import type { Metadata } from 'next';
import Image from 'next/image';
import { Target, Eye, Award, BadgeCheck, Quote } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/section-heading';
import { Icon } from '@/components/icon';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/motion/reveal';
import { CTASection } from '@/components/cta-section';
import { JsonLd } from '@/components/json-ld';
import { buildMetadata, breadcrumbSchema } from '@/lib/metadata';
import { siteConfig } from '@/lib/site';
import {
  timeline,
  skills,
  certifications,
  coreValues,
  achievements,
  technologies,
} from '@/data/content';

export const metadata: Metadata = buildMetadata({
  title: `About ${siteConfig.owner}`,
  description:
    'Meet Suresh Bishwakarma — founder of Digital Suresh and Nepal’s leading AI Marketing Expert. Discover the mission, journey and philosophy behind the work.',
  path: '/about',
});

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        eyebrow="About Me"
        crumbs={crumbs}
        title={
          <>
            Meet the marketer behind <span className="text-gradient">Digital Suresh</span>
          </>
        }
        description="I help ambitious brands grow with AI-powered marketing that's grounded in strategy, honesty and measurable results."
      />

      {/* Biography */}
      <section className="pb-8">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <Reveal direction="right" className="lg:col-span-5">
              <div className="glass-card glow-border overflow-hidden rounded-[2rem] p-2">
                <Image
                  src="/suresh.png"
                  alt="Suresh Bishwakarma, AI Marketing Expert & Consultant"
                  width={600}
                  height={720}
                  className="aspect-[5/6] w-full rounded-[1.6rem] object-cover object-top"
                />
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-4">
                {achievements.map((item) => (
                  <div key={item.label} className="glass-card p-4 text-center">
                    <dd className="font-heading text-2xl font-bold text-gradient-primary">
                      {item.value}
                    </dd>
                    <dt className="mt-1 text-xs text-muted-foreground">{item.label}</dt>
                  </div>
                ))}
              </dl>
            </Reveal>

            <div className="lg:col-span-7">
              <Reveal>
                <h2 className="text-headline font-bold">
                  Hi, I&apos;m <span className="text-gradient">Suresh Bishwakarma</span>
                </h2>
              </Reveal>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                <Reveal delay={0.05}>
                  <p>
                    For over eight years I&apos;ve lived and breathed digital marketing — from ranking
                    local businesses on Google to running high-performance ad campaigns and building
                    automated growth systems. Somewhere along the way, I realised the biggest shift of
                    my career was arriving: artificial intelligence.
                  </p>
                </Reveal>
                <Reveal delay={0.1}>
                  <p>
                    Instead of fearing it, I went all-in. Today I combine genuine AI expertise with
                    proven marketing fundamentals to help businesses do more with less — more leads,
                    more revenue and more time back, without bloated teams or wasted spend.
                  </p>
                </Reveal>
                <Reveal delay={0.15}>
                  <p>
                    Based in Tilottama, Nepal, I work with founders and marketing teams locally and
                    across the world. My promise is simple: honest advice, real systems you own, and
                    marketing judged by one thing — the results it delivers.
                  </p>
                </Reveal>
              </div>

              <Reveal delay={0.2}>
                <figure className="glass-card mt-8 border-l-2 border-primary p-6">
                  <Quote className="size-6 text-primary/50" />
                  <blockquote className="mt-2 font-heading text-lg font-medium text-white">
                    &ldquo;Marketing isn&apos;t about being everywhere. It&apos;s about building a
                    system that turns attention into revenue — and AI makes that system faster,
                    smarter and more affordable than ever.&rdquo;
                  </blockquote>
                  <figcaption className="mt-3 text-sm text-muted-foreground">
                    — Suresh Bishwakarma, {siteConfig.role}
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                icon: Target,
                label: 'My Mission',
                text: 'To make world-class, AI-powered marketing accessible to ambitious businesses — helping them grow revenue predictably without the guesswork, waste or overwhelm.',
              },
              {
                icon: Eye,
                label: 'My Vision',
                text: 'A future where every business, big or small, can compete and win using intelligent marketing systems — and where Nepal is recognised on the global AI marketing map.',
              },
            ].map((item, i) => (
              <Reveal key={item.label} delay={i * 0.1}>
                <div className="glass-card glow-border h-full p-8">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 text-primary ring-1 ring-white/10">
                    <item.icon className="size-6" />
                  </span>
                  <h3 className="mt-5 font-heading text-2xl font-bold text-white">{item.label}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Journey / Timeline */}
      <section className="section-padding pt-0">
        <Container>
          <SectionHeading
            eyebrow="My Journey"
            title={
              <>
                From freelancer to <span className="text-gradient">AI marketing expert</span>
              </>
            }
            description="Every step of the way has been about one thing: getting better results for the businesses I serve."
          />
          <div className="relative mx-auto mt-14 max-w-2xl">
            <div className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-primary/60 via-white/15 to-transparent" />
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <Reveal key={item.year} delay={i * 0.05}>
                  <div className="relative pl-10">
                    <span className="absolute left-0 top-2 z-10 size-4 rounded-full border-2 border-primary bg-background ring-4 ring-background" />
                    <div className="glass-card p-5">
                      <span className="font-heading text-sm font-bold text-primary">{item.year}</span>
                      <h3 className="mt-1 font-heading text-lg font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Skills */}
      <section className="section-padding pt-0">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Expertise"
                title={
                  <>
                    Skills &amp; <span className="text-gradient">capabilities</span>
                  </>
                }
                description="A full-stack marketing skill set, sharpened over years and supercharged with AI."
              />
              <div className="mt-8 space-y-5">
                {skills.map((skill, i) => (
                  <Reveal key={skill.name} delay={i * 0.04}>
                    <div>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="font-medium text-white">{skill.name}</span>
                        <span className="text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div>
              {/* Core Values */}
              <SectionHeading
                align="left"
                eyebrow="Core Values"
                title={
                  <>
                    What I <span className="text-gradient">stand for</span>
                  </>
                }
                description="The principles that guide every engagement and every decision."
              />
              <StaggerGroup className="mt-8 grid gap-4 sm:grid-cols-2">
                {coreValues.map((value) => (
                  <StaggerItem key={value.title}>
                    <div className="glass-card h-full p-5">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                        <Icon name={value.icon} className="size-5" />
                      </span>
                      <h3 className="mt-3 font-heading font-semibold text-white">{value.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {value.description}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </Container>
      </section>

      {/* Certifications + Tools */}
      <section className="section-padding pt-0">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="glass-card h-full p-8">
                <div className="flex items-center gap-3">
                  <Award className="size-6 text-primary" />
                  <h3 className="font-heading text-xl font-bold text-white">Certifications</h3>
                </div>
                <ul className="mt-6 space-y-3">
                  {certifications.map((cert) => (
                    <li key={cert} className="flex items-center gap-3 text-sm text-white/85">
                      <BadgeCheck className="size-5 shrink-0 text-accent" />
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="glass-card h-full p-8">
                <div className="flex items-center gap-3">
                  <Icon name="layers" className="size-6 text-primary" />
                  <h3 className="font-heading text-xl font-bold text-white">Tools I Work With</h3>
                </div>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {technologies.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-white/85"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <CTASection
        title={
          <>
            Let&apos;s build your <span className="text-gradient">growth engine</span>
          </>
        }
      />
    </>
  );
}
