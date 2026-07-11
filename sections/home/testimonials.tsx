'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/section-heading';
import { TestimonialCard } from '@/components/cards/testimonial-card';
import { testimonials } from '@/data/testimonials';

// Duplicate the list for a seamless marquee loop.
const row = [...testimonials, ...testimonials];

export function Testimonials() {
  return (
    <section className="section-padding overflow-hidden" id="testimonials">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title={
            <>
              What clients say about <span className="text-gradient">working with me</span>
            </>
          }
          description="Don't just take my word for it — here's what founders and marketing leaders say about the results we achieved together."
        />
      </Container>

      <div className="relative mt-14">
        {/* Edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />

        <motion.div
          className="flex w-max gap-6 px-6"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        >
          {row.map((testimonial, i) => (
            <div key={i} className="w-[340px] shrink-0 sm:w-[380px]">
              <TestimonialCard testimonial={testimonial} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
