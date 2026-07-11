import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Reveal } from '@/components/motion/reveal';

const highlights = [
  '8+ years turning marketing into measurable revenue',
  'AI-first systems built on proven fundamentals',
  'Trusted by 50+ brands in Nepal and worldwide',
  'Full-stack: strategy, ads, SEO, automation & web',
];

export function AboutPreview() {
  return (
    <section className="section-padding">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal direction="right">
            <div className="relative">
              <div className="glass-card glow-border aspect-square overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 p-8">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <span className="font-heading text-6xl font-bold text-gradient">8+</span>
                    <p className="mt-2 text-lg text-white">Years of experience</p>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <span className="font-heading text-3xl font-bold text-white">120+</span>
                      <p className="text-sm text-muted-foreground">Projects delivered</p>
                    </div>
                    <div>
                      <span className="font-heading text-3xl font-bold text-white">$5M+</span>
                      <p className="text-sm text-muted-foreground">Revenue generated</p>
                    </div>
                    <div>
                      <span className="font-heading text-3xl font-bold text-white">50+</span>
                      <p className="text-sm text-muted-foreground">Happy clients</p>
                    </div>
                    <div>
                      <span className="font-heading text-3xl font-bold text-white">4.9★</span>
                      <p className="text-sm text-muted-foreground">Average rating</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <Badge>
                <span className="size-1.5 rounded-full bg-primary" />
                About Digital Suresh
              </Badge>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 text-headline font-bold text-balance">
                An AI marketing partner obsessed with{' '}
                <span className="text-gradient">your growth</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
                I&apos;m Suresh Bishwakarma, founder of Digital Suresh. I help businesses cut through
                the marketing noise and build AI-powered systems that generate leads, automate
                busywork and grow revenue — predictably. No hype, no vanity metrics: just strategy
                and execution that pays for itself.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-white/85">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8">
                <Button asChild variant="outline" size="lg">
                  <Link href="/about">
                    More about me <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
