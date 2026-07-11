import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/lib/site';
import { organizationSchema } from '@/lib/metadata';
import { JsonLd } from '@/components/json-ld';
import { SiteBackground } from '@/components/background';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { FloatingSocial } from '@/components/layout/floating-social';
import { ScrollProgress } from '@/components/layout/scroll-progress';
import { ToastProvider } from '@/components/ui/toast';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.role}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.owner }],
  creator: siteConfig.owner,
  keywords: [
    'AI Marketing Expert',
    'AI Marketing Consultant',
    'Digital Marketing Nepal',
    'SEO Expert Nepal',
    'Marketing Automation',
    'Lead Generation',
    'Digital Suresh',
    'Suresh Bishwakarma',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
  alternates: { canonical: siteConfig.url },
};

export const viewport: Viewport = {
  themeColor: '#050816',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
      <body className="min-h-dvh antialiased">
        <JsonLd data={organizationSchema()} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:font-medium focus:text-background"
        >
          Skip to content
        </a>
        <ToastProvider>
          <SiteBackground />
          <ScrollProgress />
          <Header />
          <FloatingSocial />
          <main id="main" className="relative">
            {children}
          </main>
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}
