/**
 * Central source of truth for brand, contact and social data.
 * Reused across metadata, structured data, header, footer and contact page.
 */

export const siteConfig = {
  name: 'Digital Suresh',
  legalName: 'Digital Suresh',
  owner: 'Suresh Bishwakarma',
  role: 'AI Marketing Expert & Consultant',
  tagline: "Nepal's Leading AI Marketing Expert",
  description:
    'Digital Suresh helps ambitious brands grow with AI-powered marketing — strategy, automation, SEO, lead generation and conversion systems that turn attention into revenue.',
  url: 'https://digisuresh.com',
  email: 'mail@digisuresh.com',
  phone: '+977 9745911234',
  phoneRaw: '9745911234',
  whatsapp: 'https://wa.me/9779745911234',
  location: 'Tilottama, Rupandehi, Lumbini Province, Nepal',
  locality: 'Tilottama',
  region: 'Lumbini Province',
  country: 'Nepal',
  bookingUrl: '/contact#book',
  ogImage: '/og.png',
} as const;

export type SocialPlatform = 'Facebook' | 'Instagram' | 'YouTube' | 'TikTok';

export const socials: {
  name: SocialPlatform;
  href: string;
  handle: string;
  icon: 'facebook' | 'instagram' | 'youtube' | 'tiktok';
}[] = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61559513395035',
    handle: 'Digital Suresh',
    icon: 'facebook',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/digi_.suresh/',
    handle: '@digi_.suresh',
    icon: 'instagram',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@DigitalSuresh-ic6wd',
    handle: '@DigitalSuresh',
    icon: 'youtube',
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@digital.suresh',
    handle: '@digital.suresh',
    icon: 'tiktok',
  },
];

export const businessHours = [
  { day: 'Sunday – Friday', hours: '9:00 AM – 6:00 PM (NPT)' },
  { day: 'Saturday', hours: 'By appointment' },
];

export const mainNav = [
  { title: 'Home', href: '/' },
  { title: 'About', href: '/about' },
  { title: 'Services', href: '/services' },
  { title: 'Blog', href: '/blog' },
  { title: 'Contact', href: '/contact' },
];
