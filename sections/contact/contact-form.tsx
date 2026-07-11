'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, Loader2 } from 'lucide-react';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/toast';
import { services } from '@/data/services';

const schema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().min(1, 'Email is required').email('Enter a valid email'),
  phone: z.string().optional(),
  company: z.string().optional(),
  service: z.string().min(1, 'Please choose a service'),
  budget: z.string().optional(),
  message: z.string().min(10, 'Tell me a bit more (min. 10 characters)'),
  // Honeypot — hidden from users; only bots fill it.
  company_website: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const budgets = ['Under $500', '$500 – $1,000', '$1,000 – $5,000', '$5,000+', 'Not sure yet'];

export function ContactForm() {
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean; error?: string };

      if (!res.ok || !data.success) {
        toast({
          title: 'Message not sent',
          description: data.error ?? 'Please try again or email me directly.',
          variant: 'error',
        });
        return;
      }

      toast({
        title: 'Message sent successfully!',
        description: "Thanks for reaching out — I'll get back to you within 24 hours.",
        variant: 'success',
      });
      reset();
    } catch {
      toast({
        title: 'Network error',
        description: 'Please check your connection and try again.',
        variant: 'error',
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Honeypot field — visually hidden, off-screen, not focusable */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
        {...register('company_website')}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Full name *</Label>
          <Input id="name" placeholder="Jane Doe" aria-invalid={!!errors.name} {...register('name')} />
          {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name.message}</p>}
        </div>
        <div>
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            placeholder="jane@company.com"
            aria-invalid={!!errors.email}
            {...register('email')}
          />
          {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" type="tel" placeholder="+977 …" {...register('phone')} />
        </div>
        <div>
          <Label htmlFor="company">Company</Label>
          <Input id="company" placeholder="Your business" {...register('company')} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="service">Service of interest *</Label>
          <select
            id="service"
            aria-invalid={!!errors.service}
            className="flex h-12 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white transition-colors focus-visible:border-primary/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/40"
            defaultValue=""
            {...register('service')}
          >
            <option value="" disabled className="bg-surface">
              Select a service…
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.title} className="bg-surface">
                {s.title}
              </option>
            ))}
            <option value="Something else" className="bg-surface">
              Something else
            </option>
          </select>
          {errors.service && <p className="mt-1.5 text-xs text-red-400">{errors.service.message}</p>}
        </div>
        <div>
          <Label htmlFor="budget">Budget</Label>
          <select
            id="budget"
            className="flex h-12 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white transition-colors focus-visible:border-primary/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/40"
            defaultValue=""
            {...register('budget')}
          >
            <option value="" disabled className="bg-surface">
              Select a range…
            </option>
            {budgets.map((b) => (
              <option key={b} value={b} className="bg-surface">
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <Label htmlFor="message">How can I help? *</Label>
        <Textarea
          id="message"
          placeholder="Tell me about your business, goals and what you're looking to achieve…"
          aria-invalid={!!errors.message}
          {...register('message')}
        />
        {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message.message}</p>}
      </div>

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Send className="size-4" /> Send Message
          </>
        )}
      </Button>
      <p className="text-xs text-muted-foreground">
        Your details are safe and never shared. I typically reply within 24 hours.
      </p>
    </form>
  );
}
