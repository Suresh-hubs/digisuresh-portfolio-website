'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, CalendarCheck, ArrowRight, Star } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { AnimatedCounter } from '@/components/motion/animated-counter';
import { siteConfig } from '@/lib/site';
import { stats } from '@/data/content';

const ease = [0.21, 0.47, 0.32, 0.98] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 lg:pt-44">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-sm text-primary"
            >
              <Sparkles className="size-4" />
              {siteConfig.tagline}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease }}
              className="mt-6 text-display font-bold leading-[1.05] text-balance"
            >
              Grow your business with{' '}
              <span className="text-gradient animate-gradient-text">AI-Powered Marketing</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
            >
              I&apos;m Suresh — an AI Marketing Expert helping ambitious brands turn attention into
              revenue with strategy, automation and conversion systems that actually deliver.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <Button asChild size="lg">
                <Link href={siteConfig.bookingUrl}>
                  <CalendarCheck className="size-4" />
                  Book a Free Consultation
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/services">
                  Explore Services <ArrowRight className="size-4" />
                </Link>
              </Button>
            </motion.div>

            {/* Trust row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.36 }}
              className="mt-8 flex items-center gap-4 text-sm text-muted-foreground"
            >
              <div className="flex -space-x-2">
                {['AS', 'RT', 'PG', 'DO'].map((initials) => (
                  <span
                    key={initials}
                    className="flex size-9 items-center justify-center rounded-full border border-background bg-gradient-to-br from-primary/40 to-secondary/40 text-[0.65rem] font-semibold text-white"
                  >
                    {initials}
                  </span>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5 text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-accent" />
                  ))}
                </div>
                <span>Trusted by 50+ businesses worldwide</span>
              </div>
            </motion.div>
          </div>

          {/* Portrait / visual */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease }}
              className="relative mx-auto max-w-md"
            >
              {/* Rotating aurora ring */}
              <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-aurora opacity-20 blur-2xl animate-aurora-spin" />

              <div className="glass-card glow-border overflow-hidden rounded-[2rem] p-2">
                <Image
                  src="/suresh.png"
                  alt="Suresh Bishwakarma — AI Marketing Expert & Consultant"
                  width={600}
                  height={720}
                  priority
                  className="aspect-[5/6] w-full rounded-[1.6rem] object-cover object-top"
                />
              </div>

              {/* Floating stat chips */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="glass-card absolute -left-6 top-10 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex"
              >
                <span className="flex size-9 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Star className="size-4 fill-accent" />
                </span>
                <span>
                  <span className="block text-lg font-bold text-white">4.9/5</span>
                  <span className="text-xs text-muted-foreground">Client rating</span>
                </span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="glass-card absolute -right-4 bottom-10 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex"
              >
                <span className="flex size-9 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Sparkles className="size-4" />
                </span>
                <span>
                  <span className="block text-lg font-bold text-white">$5M+</span>
                  <span className="text-xs text-muted-foreground">Revenue driven</span>
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Stats bar */}
        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 grid grid-cols-2 gap-4 border-t border-white/10 pt-10 md:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center md:text-left">
              <dd className="font-heading text-3xl font-bold text-white md:text-4xl">
                <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </dd>
              <dt className="mt-1 text-sm text-muted-foreground">{stat.label}</dt>
            </div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}
