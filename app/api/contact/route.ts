import { NextResponse } from 'next/server';
import { z } from 'zod';
import { siteConfig } from '@/lib/site';

/**
 * Contact form handler.
 *
 * Submissions are forwarded to FormSubmit (https://formsubmit.co) which emails
 * them to CONTACT_TO_EMAIL. No API key required.
 *
 * IMPORTANT: FormSubmit requires a one-time activation. The FIRST submission
 * triggers a confirmation email to the inbox below — open it and click
 * "Activate Form" once. After that, all submissions arrive automatically.
 */

const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? 'digisuresh0101@gmail.com';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  service: z.string().min(1),
  budget: z.string().optional(),
  message: z.string().min(10),
  // Honeypot — real users leave this empty; bots tend to fill it.
  company_website: z.string().optional(),
});

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid request.' }, { status: 400 });
  }

  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: 'Please check the form and try again.' },
      { status: 422 },
    );
  }

  const data = parsed.data;

  // Silently accept spam caught by the honeypot without emailing.
  if (data.company_website) {
    return NextResponse.json({ success: true });
  }

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_TO_EMAIL)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        // FormSubmit rejects requests without a website referer (anti-abuse).
        Referer: `${siteConfig.url}/contact`,
        Origin: siteConfig.url,
      },
      body: JSON.stringify({
        _subject: `New enquiry from ${data.name} — ${data.service}`,
        _template: 'table',
        _captcha: 'false',
        Name: data.name,
        Email: data.email,
        Phone: data.phone || '—',
        Company: data.company || '—',
        'Service of interest': data.service,
        Budget: data.budget || '—',
        Message: data.message,
      }),
    });

    const result = (await res.json().catch(() => ({}))) as {
      success?: string | boolean;
      message?: string;
    };

    if (!res.ok || (result.success !== true && result.success !== 'true')) {
      // eslint-disable-next-line no-console
      console.error('[contact] FormSubmit rejected:', res.status, result.message);
      return NextResponse.json(
        { success: false, error: 'Could not send your message. Please email me directly.' },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Something went wrong. Please try again or email me directly.' },
      { status: 500 },
    );
  }
}
