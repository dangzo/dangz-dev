import type { NextConfig } from 'next';
import { AI_NATIVE_SOFTWARE_ENGINEERING_TOPIC, LEGACY_AI_TOPIC_SLUG } from './src/data/blogTopics';

const nextConfig: NextConfig = {
  async redirects() {
    const source = `/blog/topics/${LEGACY_AI_TOPIC_SLUG}`;
    const destination = `/blog/topics/${AI_NATIVE_SOFTWARE_ENGINEERING_TOPIC.slug.current}`;

    return [
      { source, destination, permanent: true },
      { source: `${source}/page/1`, destination, permanent: true },
    ];
  },
  distDir: process.env.E2E_FIXTURES === 'true' ? '.next-e2e' : '.next',
  devIndicators: process.env.E2E_FIXTURES === 'true' ? false : undefined,
  allowedDevOrigins: ['127.0.0.1'],
  turbopack: process.env.NEXT_TURBOPACK_ROOT
    ? { root: process.env.NEXT_TURBOPACK_ROOT }
    : undefined,
  experimental: {
    optimizePackageImports: [
      'clsx',
      '@sanity/image-url',
      '@next/third-parties',
      '@apollo/client',
      'next-sanity',
    ],
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
};

export default nextConfig;
