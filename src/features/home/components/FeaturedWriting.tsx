import Image from 'next/image';
import Link from 'next/link';
import { getFeaturedPost } from '@/features/home/api/featuredPost';
import { getPostOpenedAttributes } from '@/utils/postDiscoveryAnalytics';

export default async function FeaturedWriting() {
  const featuredPost = await getFeaturedPost();

  if (!featuredPost) {
    return null;
  }

  return (
    <section
      aria-labelledby="featured-heading"
      className={`grid overflow-hidden rounded-2xl border border-primary-200 bg-primary-50 dark:border-primary-800 dark:bg-primary-950/60 ${featuredPost.cover ? 'md:grid-cols-2 lg:grid-cols-1' : ''}`}
    >
      <div className="self-center p-6 sm:p-8 lg:px-6 lg:pt-6 lg:pb-3">
        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-primary-700 dark:text-primary-300">
          Featured writing
        </p>
        <h2 id="featured-heading" className="font-heading text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-2xl">
          {featuredPost.title}
        </h2>
        {featuredPost.summary && (
          <p className="mt-4 max-w-md leading-relaxed text-secondary-light dark:text-secondary-dark">
            {featuredPost.summary}
          </p>
        )}
        {/* A text link keeps "Explore my experience" as the hero's only primary action. */}
        <Link
          href={`/blog/${featuredPost.slug}`}
          aria-label={`Read article: ${featuredPost.title}`}
          className="mt-3 inline-block py-3 font-medium underline decoration-primary-500/40 underline-offset-8 hover:text-accent-light dark:hover:text-accent-dark"
          {...getPostOpenedAttributes({ post_id: featuredPost.id, source: 'home', placement: 'cta' })}
        >
          Read article <span aria-hidden="true">→</span>
        </Link>
      </div>
      {featuredPost.cover && (
        <div className="relative aspect-[4/3] bg-background-secondary-light dark:bg-background-secondary-dark md:aspect-auto md:min-h-72 lg:order-first lg:aspect-video lg:min-h-0">
          <Image
            src={featuredPost.cover}
            alt={featuredPost.coverAlt ?? ''}
            fill
            loading="eager"
            sizes="(min-width: 1280px) 384px, (min-width: 1024px) 352px, (min-width: 768px) calc((100vw - 3rem) / 2), (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)"
            className="object-cover"
          />
        </div>
      )}
    </section>
  );
}
