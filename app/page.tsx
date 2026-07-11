import { Hero } from '@/sections/home/hero';
import { AboutPreview } from '@/sections/home/about-preview';
import { ServicesOverview } from '@/sections/home/services-overview';
import { WhyChooseMe } from '@/sections/home/why-choose-me';
import { Process } from '@/sections/home/process';
import { Framework } from '@/sections/home/framework';
import { CaseStudies } from '@/sections/home/case-studies';
import { Testimonials } from '@/sections/home/testimonials';
import { Industries } from '@/sections/home/industries';
import { Technologies } from '@/sections/home/technologies';
import { LatestBlogs } from '@/sections/home/latest-blogs';
import { NewsletterSection } from '@/sections/home/newsletter';
import { FAQSection } from '@/components/faq-section';
import { CTASection } from '@/components/cta-section';
import { JsonLd } from '@/components/json-ld';
import { faqSchema } from '@/lib/metadata';
import { homeFaq } from '@/data/content';

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(homeFaq)} />
      <Hero />
      <AboutPreview />
      <ServicesOverview />
      <WhyChooseMe />
      <Process />
      <Framework />
      <CaseStudies />
      <Testimonials />
      <Industries />
      <Technologies />
      <LatestBlogs />
      <FAQSection items={homeFaq} />
      <NewsletterSection />
      <CTASection />
    </>
  );
}
