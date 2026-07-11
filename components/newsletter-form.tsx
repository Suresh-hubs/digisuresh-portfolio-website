'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const schema = z.object({
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
});
type FormValues = z.infer<typeof schema>;

interface NewsletterFormProps {
  variant?: 'compact' | 'full';
  className?: string;
}

export function NewsletterForm({ variant = 'full', className }: NewsletterFormProps) {
  const [done, setDone] = React.useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    // Backend-ready: POST to /api/newsletter when wired up.
    await new Promise((r) => setTimeout(r, 900));
    // eslint-disable-next-line no-console
    console.info('Newsletter signup:', values.email);
    setDone(true);
    reset();
    setTimeout(() => setDone(false), 4000);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={cn('w-full', className)} noValidate>
      <div className={cn('flex gap-2', variant === 'full' && 'flex-col sm:flex-row')}>
        <div className="flex-1">
          <label htmlFor={`newsletter-${variant}`} className="sr-only">
            Email address
          </label>
          <Input
            id={`newsletter-${variant}`}
            type="email"
            placeholder="you@company.com"
            aria-invalid={!!errors.email}
            className={variant === 'compact' ? 'h-11' : ''}
            {...register('email')}
          />
        </div>
        <Button type="submit" disabled={isSubmitting} size={variant === 'compact' ? 'md' : 'lg'}>
          {isSubmitting ? (
            <Loader2 className="size-4 animate-spin" />
          ) : done ? (
            <CheckCircle2 className="size-4" />
          ) : (
            <>
              Subscribe <ArrowRight className="size-4" />
            </>
          )}
        </Button>
      </div>
      {errors.email && (
        <p className="mt-2 text-xs text-red-400" role="alert">
          {errors.email.message}
        </p>
      )}
      {done && (
        <p className="mt-2 text-xs text-accent" role="status">
          You&apos;re in! Check your inbox to confirm.
        </p>
      )}
    </form>
  );
}
