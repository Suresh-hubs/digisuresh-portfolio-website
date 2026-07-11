import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { SectionHeading } from '@/components/section-heading';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/motion/reveal';
import type { FAQItem } from '@/types';

interface FAQSectionProps {
  items: FAQItem[];
  eyebrow?: string;
  title?: React.ReactNode;
  description?: string;
  withContainer?: boolean;
}

export function FAQSection({
  items,
  eyebrow = 'FAQ',
  title = 'Frequently asked questions',
  description = 'Everything you need to know before we work together. Still curious? Reach out any time.',
  withContainer = true,
}: FAQSectionProps) {
  const content = (
    <>
      <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      <Reveal className="mx-auto mt-12 max-w-3xl">
        <Accordion type="single" collapsible className="w-full">
          {items.map((item, i) => (
            <AccordionItem key={item.question} value={`item-${i}`}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </>
  );

  if (!withContainer) return content;

  return (
    <section className="section-padding" id="faq">
      <Container>{content}</Container>
    </section>
  );
}
