import Link from 'next/link';
import { Home, ArrowLeft } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center pt-32">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          <p className="font-heading text-8xl font-bold text-gradient">404</p>
          <h1 className="mt-4 text-headline font-bold">Page not found</h1>
          <p className="mt-4 text-muted-foreground">
            The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back
            on track.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/">
                <Home className="size-4" /> Back to Home
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/services">
                <ArrowLeft className="size-4" /> Explore Services
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
