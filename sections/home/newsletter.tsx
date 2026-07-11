import { Mail } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/motion/reveal';
import { NewsletterForm } from '@/components/newsletter-form';

export function NewsletterSection() {
  return (
    <section className="section-padding">
      <Container>
        <Reveal>
          <div className="glass-card relative overflow-hidden px-6 py-14 md:px-14">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-secondary/20 blur-[100px]" />
            <div className="relative grid items-center gap-8 lg:grid-cols-2">
              <div>
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20">
                  <Mail className="size-6" />
                </span>
                <h2 className="mt-5 font-heading text-2xl font-bold text-white md:text-3xl">
                  The AI Marketing Edge — free every week
                </h2>
                <p className="mt-3 text-muted-foreground">
                  Join founders and marketers getting practical AI marketing tactics, tools and
                  case studies. No spam, unsubscribe anytime.
                </p>
              </div>
              <div className="lg:pl-8">
                <NewsletterForm />
                <p className="mt-3 text-xs text-muted-foreground">
                  Join 2,000+ subscribers. We respect your inbox.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
