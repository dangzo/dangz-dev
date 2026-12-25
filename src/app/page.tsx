import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui';
import { links } from '@/data/siteMetadata';
import { contactAnalytics } from '@/utils/contactAnalytics';
import FeaturedWriting from '@/features/home/components/FeaturedWriting';
import LatestWriting from '@/features/home/components/LatestWriting';
import { WritingPreviewSkeleton } from '@/features/blog/components/WritingPreview';
import { TopTags, TopTagsSkeleton } from '@/features/home/components/TopTags';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return (
    <article className="mx-auto max-w-6xl pb-8">
      <div className="grid gap-8 pt-8 md:gap-10 md:pt-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-12 xl:grid-cols-[minmax(0,1fr)_24rem] xl:gap-20">
        <div className="max-w-3xl">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-accent-light dark:text-accent-dark">Senior Frontend Engineer · AI-native</p>
          <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            Hi, I’m Daniele.
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-secondary-light dark:text-secondary-dark md:text-lg">
            I help decide what a feature should do, how it should feel to use, and which details are worth getting right.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-secondary-light dark:text-secondary-dark md:text-lg">
            Frontend is my specialty. I work with coding agents to deliver features across the stack, guiding implementation, testing behavior, and iterating on UI/UX until the experience feels right.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Button to="/about#journey" size="large">Explore my experience <span aria-hidden="true">→</span></Button>
            <Link href="/blog" className="py-3 font-medium underline decoration-primary-500/40 underline-offset-8 hover:text-accent-light dark:hover:text-accent-dark">Read the blog <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <Suspense fallback={null}><FeaturedWriting /></Suspense>
      </div>

      <section aria-labelledby="writing-heading" className="py-10 md:py-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 id="writing-heading" className="font-heading text-2xl font-bold">Latest writing</h2>
          <Link href="/blog" className="py-2 text-sm font-medium text-accent-light hover:underline dark:text-accent-dark">All articles <span aria-hidden="true">→</span></Link>
        </div>
        <Suspense fallback={<WritingPreviewSkeleton />}>
          <LatestWriting />
        </Suspense>
      </section>

      <section aria-labelledby="topics-heading" className="border-y border-border-light py-8 dark:border-border-dark md:flex md:items-start md:gap-10">
        <div className="mb-5 shrink-0 md:mb-0">
          <h2 id="topics-heading" className="font-heading text-xl font-semibold">Follow your curiosity</h2>
          <p className="mt-2 text-sm text-secondary-light dark:text-secondary-dark">Find a topic to dig into.</p>
        </div>
        <div className="flex flex-wrap gap-3"><Suspense fallback={<TopTagsSkeleton />}><TopTags /></Suspense></div>
      </section>

      <section className="mt-10 flex flex-col justify-between gap-5 rounded-2xl bg-background-secondary-light p-6 dark:bg-background-secondary-dark sm:flex-row sm:items-center md:p-8">
        <div>
          <h2 className="font-heading text-2xl font-semibold">Let’s keep in touch</h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-secondary-light dark:text-secondary-dark">Working on something interesting, or want to talk about a post you read here? Send me a message. I’d be glad to hear from you.</p>
          <a
            {...contactAnalytics({ name: 'outbound_link_clicked', destination_host: 'github.com', placement: 'home' })}
            href={links.github}
            className="mt-2 inline-block py-2 text-sm font-medium text-accent-light underline-offset-4 hover:underline dark:text-accent-dark"
          >
            Explore my GitHub <span aria-hidden="true">↗︎</span>
          </a>
        </div>
        <a
          {...contactAnalytics({ name: 'contact_clicked', channel: 'email', placement: 'home' })}
          href={`mailto:${links.email}`}
          className="shrink-0 self-start rounded-lg border border-primary-600 px-5 py-3 font-medium text-accent-light hover:bg-primary-50 dark:text-accent-dark dark:hover:bg-primary-950 sm:self-auto"
        >
          Say hello <span aria-hidden="true">↗︎</span>
        </a>
      </section>
    </article>
  );
}
