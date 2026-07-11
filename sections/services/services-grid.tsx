'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ServiceCard } from '@/components/cards/service-card';
import { cn } from '@/lib/utils';
import type { Service } from '@/types';

interface ServicesGridProps {
  services: Service[];
  categories: string[];
}

export function ServicesGrid({ services, categories }: ServicesGridProps) {
  const [active, setActive] = React.useState<string>('All');
  const filters = ['All', ...categories];

  const visible = active === 'All' ? services : services.filter((s) => s.category === active);

  return (
    <div>
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActive(filter)}
            aria-pressed={active === filter}
            className={cn(
              'rounded-full border px-4 py-2 text-sm font-medium transition-all',
              active === filter
                ? 'border-primary/50 bg-primary/10 text-primary'
                : 'border-white/10 bg-white/[0.03] text-muted-foreground hover:border-white/20 hover:text-white',
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((service) => (
            <motion.div
              key={service.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
            >
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
