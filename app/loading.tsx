import { Container } from '@/components/ui/container';

/** Route-level loading skeleton. */
export default function Loading() {
  return (
    <Container className="pt-40">
      <div className="animate-pulse space-y-6">
        <div className="h-8 w-40 rounded-full bg-white/[0.06]" />
        <div className="h-16 w-3/4 rounded-2xl bg-white/[0.06]" />
        <div className="h-6 w-1/2 rounded-xl bg-white/[0.04]" />
        <div className="grid gap-6 pt-8 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-56 rounded-3xl bg-white/[0.04]" />
          ))}
        </div>
      </div>
    </Container>
  );
}
