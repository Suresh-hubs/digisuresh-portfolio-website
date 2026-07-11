import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site';

interface PageMetaInput {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  keywords?: string[];
}

/** Build consistent, SEO-complete metadata for any page. */
export function buildMetadata({
  title,
  description,
  path = '/',
  image = siteConfig.ogImage,
  type = 'website',
  publishedTime,
  keywords = [],
}: PageMetaInput): Metadata {
  const url = `${siteConfig.url}${path}`;
  // The root layout applies the `%s | Digital Suresh` title template, so pass
  // the bare page title here (avoids a doubled site name), but use the full
  // title for social cards which render standalone.
  const fullTitle = `${title} | ${siteConfig.name}`;

  return {
    title,
    description,
    keywords: [
      'AI Marketing',
      'AI Marketing Expert Nepal',
      'Digital Marketing Nepal',
      'SEO Nepal',
      'Marketing Automation',
      'Digital Suresh',
      ...keywords,
    ],
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      type,
      locale: 'en_US',
      images: [{ url: image, width: 1200, height: 630, alt: siteConfig.name }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

/** Organization + Person structured data for the whole site. */
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    priceRange: '$$',
    founder: {
      '@type': 'Person',
      name: siteConfig.owner,
      jobTitle: siteConfig.role,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: siteConfig.locality,
      addressRegion: siteConfig.region,
      addressCountry: 'NP',
    },
    areaServed: ['Nepal', 'Worldwide'],
    sameAs: [
      'https://www.facebook.com/profile.php?id=61559513395035',
      'https://www.instagram.com/digi_.suresh/',
      'https://www.youtube.com/@DigitalSuresh-ic6wd',
      'https://www.tiktok.com/@digital.suresh',
    ],
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${siteConfig.url}${item.href}`,
    })),
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function articleSchema(post: {
  title: string;
  description: string;
  date: string;
  author: string;
  image: string;
  path: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: post.image,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Person', name: post.author },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      logo: { '@type': 'ImageObject', url: `${siteConfig.url}${siteConfig.ogImage}` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${siteConfig.url}${post.path}` },
  };
}
