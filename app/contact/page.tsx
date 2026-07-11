import type { Metadata } from 'next';
import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { Container } from '@/components/ui/container';
import { SocialLinks } from '@/components/social-links';
import { Reveal } from '@/components/motion/reveal';
import { ContactForm } from '@/sections/contact/contact-form';
import { FAQSection } from '@/components/faq-section';
import { JsonLd } from '@/components/json-ld';
import { buildMetadata, breadcrumbSchema } from '@/lib/metadata';
import { siteConfig, businessHours } from '@/lib/site';
import { homeFaq } from '@/data/content';

export const metadata: Metadata = buildMetadata({
  title: 'Contact & Book a Consultation',
  description:
    'Book a free AI marketing consultation with Digital Suresh. Get in touch by email, phone or the contact form — replies within 24 hours.',
  path: '/contact',
});

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Contact', href: '/contact' },
];

const details = [
  { icon: Mail, label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: Phone, label: 'Phone', value: siteConfig.phone, href: `tel:${siteConfig.phoneRaw}` },
  { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with me', href: siteConfig.whatsapp },
  { icon: MapPin, label: 'Location', value: siteConfig.location, href: undefined },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        eyebrow="Contact"
        crumbs={crumbs}
        title={
          <>
            Let&apos;s start your <span className="text-gradient">growth story</span>
          </>
        }
        description="Have a project in mind or just want to explore what AI marketing can do for you? Book a free consultation or send a message — I'd love to hear from you."
      />

      <section id="book" className="scroll-mt-24 pb-8">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Form */}
            <Reveal className="lg:col-span-7">
              <div className="glass-card glow-border p-7 md:p-9">
                <h2 className="font-heading text-2xl font-bold text-white">Send me a message</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Fill in the form and I&apos;ll prepare a tailored response for your business.
                </p>
                <div className="mt-7">
                  <ContactForm />
                </div>
              </div>
            </Reveal>

            {/* Details */}
            <div className="space-y-6 lg:col-span-5">
              <Reveal delay={0.05}>
                <div className="glass-card p-7">
                  <h3 className="font-heading text-lg font-semibold text-white">Contact details</h3>
                  <ul className="mt-5 space-y-4">
                    {details.map((item) => (
                      <li key={item.label} className="flex items-start gap-4">
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                          <item.icon className="size-5" />
                        </span>
                        <div>
                          <p className="text-xs uppercase tracking-wide text-muted-foreground">
                            {item.label}
                          </p>
                          {item.href ? (
                            <a
                              href={item.href}
                              target={item.href.startsWith('http') ? '_blank' : undefined}
                              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                              className="font-medium text-white transition-colors hover:text-primary"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p className="font-medium text-white">{item.value}</p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="glass-card p-7">
                  <h3 className="flex items-center gap-2 font-heading text-lg font-semibold text-white">
                    <Clock className="size-5 text-primary" /> Business hours
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {businessHours.map((slot) => (
                      <li
                        key={slot.day}
                        className="flex items-center justify-between border-b border-white/5 pb-3 text-sm last:border-0 last:pb-0"
                      >
                        <span className="text-muted-foreground">{slot.day}</span>
                        <span className="font-medium text-white">{slot.hours}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="glass-card p-7 text-center">
                  <p className="text-sm font-semibold text-white">Follow along</p>
                  <SocialLinks className="mt-4 justify-center" />
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Map placeholder */}
      <section className="section-padding">
        <Container>
          <Reveal>
            <div className="glass-card relative overflow-hidden rounded-3xl">
              <div className="flex aspect-[21/9] flex-col items-center justify-center bg-gradient-to-br from-surface via-background to-surface text-center">
                <div className="absolute inset-0 bg-grid bg-grid-fade opacity-40" />
                <MapPin className="relative size-10 text-primary" />
                <p className="relative mt-4 font-heading text-lg font-semibold text-white">
                  {siteConfig.location}
                </p>
                <p className="relative mt-1 text-sm text-muted-foreground">
                  Google Maps embed placeholder — drop in your map iframe here.
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Tilottama+Rupandehi+Nepal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-sm text-white transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <MapPin className="size-4" /> Open in Google Maps
                </a>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <FAQSection items={homeFaq} />
    </>
  );
}
