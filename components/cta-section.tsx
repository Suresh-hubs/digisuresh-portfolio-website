import Link from 'next/link';
import { CalendarCheck, ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/motion/reveal';
import { siteConfig } from '@/lib/site';

interface CTASectionProps {
  title?: React.ReactNode;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
}

export function CTASection({
  title = (
    <>
      Ready to grow with <span className="text-gradient">AI-powered marketing?</span>
    </>
  ),
  description = "Book a free, no-pressure consultation. We'll map out exactly how AI can drive more leads and revenue for your business.",
  primaryLabel = 'Book a Free Consultation',
  primaryHref = siteConfig.bookingUrl,
}: CTASectionProps) {
  return (
    <section className="section-padding">
      <Container>
        <Reveal>
          <div className="glass-card glow-border relative overflow-hidden px-6 py-16 text-center md:px-16 md:py-20">
            {/* Ambient glow */}
            <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
            <div className="pointer-events-none absolute inset-0 bg-grid bg-grid-fade opacity-40" />

            <div className="relative">
              <h2 className="mx-auto max-w-3xl text-headline font-bold text-balance">{title}</h2>
              <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground md:text-lg">
                {description}
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href={primaryHref}>
                    <CalendarCheck className="size-4" />
                    {primaryLabel}
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/services">
                    Explore Services <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
