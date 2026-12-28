import { notFound } from 'next/navigation';
import { Img, Text } from '@/components/ui';
import { PortableText } from '@/features/blog/components';
import ReactionsClient from '@/features/blog/components/reactions/ReactionsClient';
import { getPostBySlug, getPostSlugs } from '@/features/blog/api/queries/singlePost';
import getPostMetadata from '@/features/blog/api/getPostMetadata';
import { extractTocFromBody } from '@/features/blog/hooks/usePostInsights';
import ArticleImageViewer from '@/features/blog/components/images/ArticleImageViewer';
import ArticleImageTrigger from '@/features/blog/components/images/ArticleImageTrigger';
import { getArticleImage } from '@/features/blog/utils/articleImage';
import { getRelatedPosts } from '@/features/blog/api/queries/relatedPosts';
import RelatedPosts from '@/features/blog/components/RelatedPosts';

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

// Cache-invalidation every 60 minutes
export const revalidate = 3600;

// eslint-disable-next-line react-refresh/only-export-components
export async function generateMetadata({ params }: PostPageProps) {
  return getPostMetadata({ params });
}

// eslint-disable-next-line react-refresh/only-export-components
export async function generateStaticParams() {
  const posts = await getPostSlugs();
  return posts.map(({ slug }) => ({ slug: slug.current }));
}

export default async function PostPage({ params, }: Readonly<PostPageProps>) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedPosts(post);
  const lqip = post.image?.asset?.metadata?.lqip;
  const hasToc = extractTocFromBody(post.body).length > 0;
  const tocImageSizes = hasToc ? '(min-width: 1072px) 736px, (min-width: 1024px) calc(100vw - 21rem), ' : '';
  const imageSizes = `${tocImageSizes}(min-width: 784px) 736px, (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)`;

  return (
    <ArticleImageViewer key={post._id}>
      <section aria-label="Article content" className="min-w-0 lg:col-start-2 lg:row-start-1 lg:group-not-has-data-article-toc/article:col-start-1">
        <article data-article-body className="min-w-0 max-w-[46rem]">
          {post.image
            ? (
              <div className="mb-5 sm:mb-6 md:mb-8 rounded-lg overflow-hidden">
                <ArticleImageTrigger image={getArticleImage(post.image, post.imageAltText || '(Image)')}>
                  <Img
                    source={post.image}
                    alt={post.imageAltText}
                    className="w-full h-auto object-cover"
                    width={930}
                    height={665}
                    sizes={imageSizes}
                    fetchPriority="high"
                    blurDataURL={lqip}
                    preload
                  />
                </ArticleImageTrigger>
              </div>
            )
            : null}

          {/* Body Content */}
          {post.body && post.body.length > 0
            ? (
              <>
                <PortableText value={post.body} postId={post._id} />
                <ReactionsClient postId={post._id} />
              </>
            )
            : <Text>No content available for this post.</Text>
          }
        </article>
      </section>
      <RelatedPosts posts={relatedPosts} />
    </ArticleImageViewer>
  );
}
