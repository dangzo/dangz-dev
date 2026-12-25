import { cache } from 'react';
import { CMS_CONTENT_CACHE_TAG } from '@/api/apollo-client';
import sanityClient from '@/api/sanity-client';
import { HOMEPAGE_SETTINGS_ID, HOMEPAGE_SETTINGS_TYPE } from '@/data/homepageSettings';

const defaultPostId = 'cecb1ab3-1182-4de2-9955-703b1d0a87cd';
const publishedClient = sanityClient.withConfig({
  apiVersion: '2025-02-19',
  perspective: 'published',
  useCdn: false,
});

const featuredPostQuery = `{
  "settings": *[_type == $settingsType && _id == $settingsId][0],
  "defaultPost": *[_type == "post" && _id == $defaultPostId][0]
}{
  "post": select(defined(settings) => settings.featuredPost->, defaultPost){
    _type,
    "id": _id,
    title,
    "slug": slug.current,
    "summary": excerpt,
    "cover": image.asset->url,
    "coverAlt": imageAltText
  }
}.post`;

type FeaturedPostResult = Readonly<{
  _type: string;
  id: string;
  slug: string | null;
  title: string | null;
  summary: string | null;
  cover: string | null;
  coverAlt: string | null;
}>;

async function fetchFeaturedPost(): Promise<FeaturedPostResult | null> {
  if (process.env.E2E_FIXTURES === 'true') {
    const url = process.env.E2E_FIXTURES_URL ?? 'http://127.0.0.1:3100/api/e2e/sanity';
    const response = await fetch(url, { cache: 'no-store' });

    if (!response.ok) {
      throw new Error('Unable to fetch the featured article fixture.');
    }

    return response.json();
  }

  return publishedClient.fetch<FeaturedPostResult | null>(
    featuredPostQuery,
    { settingsType: HOMEPAGE_SETTINGS_TYPE, settingsId: HOMEPAGE_SETTINGS_ID, defaultPostId },
    { next: { revalidate: 3600, tags: [CMS_CONTENT_CACHE_TAG] } },
  );
}

export const getFeaturedPost = cache(async () => {
  try {
    const post = await fetchFeaturedPost();

    if (post?._type === 'post' && post.slug?.trim() && post.title?.trim()) {
      return { ...post, slug: post.slug, title: post.title };
    }
  } catch {
    // eslint-disable-next-line no-console -- Report the failed CMS read without logging request details.
    console.error('Unable to load the homepage featured article.');
  }

  return null;
});
