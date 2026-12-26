import type { Metadata } from 'next';

const siteName = 'dangz.dev';
const author = 'Daniele Gazzelloni';
const professionalRole = {
  title: 'Senior Software Engineer',
  specialty: 'Frontend & Product Engineering · AI-native development',
} as const;
const title = `${author} · ${professionalRole.title} — ${professionalRole.specialty}`;
const description = `${author} is a ${professionalRole.title} focused on frontend and product engineering, intuitive interfaces, and AI-native software engineering across the stack.`;
const siteUrl = 'https://dangz.dev';

const baseMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  authors: [{ name: 'Daniele Gazzelloni', url: siteUrl }],
  publisher: 'Daniele Gazzelloni',
  creator: 'Daniele Gazzelloni',
  generator: 'Next.js',
  title: {
    default: title,
    // Any page-level title automatically becomes "{page} | dangz.dev".
    template: `%s | ${siteName}`,
  },
  description,
  keywords: [
    'senior software engineer',
    'product engineering',
    'AI-native software engineering',
    'full-stack development',
    'coding agents',
    'spec-driven development',
    'react',
    'vue',
    'typescript',
    'javascript',
    'web development',
    'programming',
    'software engineering',
    'web performance',
    'scalable web apps',
    'frontend architecture',
    'frontend best practices',
  ],
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: siteName,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const links = {
  email: 'dangz.dev@gmail.com',
  github: 'https://github.com/dangzo',
  linkedin: 'https://www.linkedin.com/in/dangzo',
  resumeURL: '/Daniele-Gazzelloni-Resume-2027.pdf',
};

export {
  author,
  professionalRole,
  title,
  description,
  siteName,
  siteUrl,
  baseMetadata,
  links,  
};
