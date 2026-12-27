'use client';

import { useSelectedLayoutSegment } from 'next/navigation';
import { Link } from '@/components/ui';

type BlogFrameProps = Readonly<{
  children: React.ReactNode;
  heading: React.ReactNode;
  sidebar: React.ReactNode;
}>;

export default function BlogFrame({ children, heading, sidebar }: BlogFrameProps) {
  const segment = useSelectedLayoutSegment();
  const isListing = segment === null || ['page', 'topics', 'tags'].includes(segment);

  if (isListing) {
    return (
      <article className="sm:py-4 md:py-12">
        {heading}
        <div className="mt-6 border-t border-border-light dark:border-border-dark">
          {sidebar}
          <section aria-label="Articles" className="min-w-0">
            {children}
          </section>
        </div>
      </article>
    );
  }

  return (
    <article className="group/article sm:py-4 md:py-12">
      <div>
        {heading}
        <div className="mt-4 hidden group-not-has-data-article-toc/article:block">
          <Link href="/blog" type="accent" size="small">
            ← Back to all posts
          </Link>
        </div>
      </div>
      <div className="mt-6 grid min-w-0 gap-6 border-t border-border-light pt-6 dark:border-border-dark lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-x-12 lg:gap-y-8 lg:group-not-has-data-article-toc/article:grid-cols-1">
        <aside className="w-full min-w-0 max-w-[46rem] group-not-has-data-article-toc/article:hidden lg:col-start-1 lg:row-start-1">
          {sidebar}
        </aside>
        {children}
      </div>
    </article>
  );
}
