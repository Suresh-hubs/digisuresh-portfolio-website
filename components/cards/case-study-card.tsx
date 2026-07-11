import { Badge } from '@/components/ui/badge';
import { Reveal } from '@/components/motion/reveal';
import type { CaseStudy } from '@/types';

export function CaseStudyCard({ study, index = 0 }: { study: CaseStudy; index?: number }) {
  return (
    <Reveal delay={index * 0.05} className="h-full">
      <article className="glass-card glow-border flex h-full flex-col p-7">
        <div className="flex items-center justify-between gap-3">
          <Badge variant="outline">{study.industry}</Badge>
          <span className="text-xs font-medium text-muted-foreground">{study.client}</span>
        </div>

        <h3 className="mt-4 font-heading text-xl font-semibold leading-snug text-white">
          {study.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{study.summary}</p>

        <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
          {study.metrics.map((metric) => (
            <div key={metric.label}>
              <dt className="sr-only">{metric.label}</dt>
              <dd className="text-2xl font-bold text-gradient-primary">{metric.value}</dd>
              <p className="mt-1 text-[0.7rem] leading-tight text-muted-foreground">{metric.label}</p>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap gap-2">
          {study.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[0.7rem] text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </article>
    </Reveal>
  );
}
