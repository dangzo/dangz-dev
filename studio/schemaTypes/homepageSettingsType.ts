import { defineField, defineType } from 'sanity';
import { DEFAULT_FEATURED_POST_ID, HOMEPAGE_SETTINGS_TYPE } from '../../src/data/homepageSettings';
import { DEFAULT_PAGE_COPY } from '../../src/data/pageCopy';
import { formattedDescription, titleLines } from './pageCopyFields';

const apiVersion = '2025-02-19';
const publishedPosts = '_type == "post" && defined(slug.current) && defined(title)';
const isPublishedPostQuery = `count(*[${publishedPosts} && _id == $id]) > 0`;
const publishedRead = { perspective: 'published', useCdn: false } as const;

export const homepageSettingsType = defineType({
  name: HOMEPAGE_SETTINGS_TYPE,
  title: 'Home',
  type: 'document',
  initialValue: async (_params, { getClient }) => {
    const hasDefaultPin = await getClient({ apiVersion }).fetch<boolean>(
      isPublishedPostQuery,
      { id: DEFAULT_FEATURED_POST_ID },
      publishedRead,
    ).catch(() => false);

    return {
      ...DEFAULT_PAGE_COPY.home,
      ...(hasDefaultPin && {
        featuredPost: { _type: 'reference', _ref: DEFAULT_FEATURED_POST_ID, _weak: true },
      }),
    };
  },
  groups: [
    { name: 'hero', title: 'Hero', default: true },
    { name: 'featuredWriting', title: 'Featured writing' },
    { name: 'contact', title: 'Let’s keep in touch' },
  ],
  fields: [
    titleLines('heroTitle', 'Hero title', 'hero'),
    formattedDescription('heroDescription', 'Hero description', 'hero'),
    defineField({
      name: 'featuredPost',
      title: 'Featured article',
      group: 'featuredWriting',
      type: 'reference',
      to: [{ type: 'post' }],
      weak: true,
      description: 'Choose a published post and publish Home to pin it. Clear the field and publish to hide Featured writing.',
      options: {
        disableNew: true,
        filter: async ({ getClient }) => {
          const ids = await getClient({ apiVersion }).fetch<string[]>(
            `*[${publishedPosts}]._id`,
            {},
            publishedRead,
          );

          return { filter: '_id in $ids', params: { ids } };
        },
      },
      validation: (rule) => rule.custom(async (value, { getClient }) => {
        if (!value) {
          return true;
        }

        try {
          const published = await getClient({ apiVersion }).fetch<boolean>(
            isPublishedPostQuery,
            { id: value._ref },
            publishedRead,
          );

          return published || 'Choose a published article with a title and slug.';
        } catch {
          return 'Could not verify the featured article. Try again before publishing.';
        }
      }),
    }),
    defineField({
      name: 'contactDescription',
      title: 'Description',
      group: 'contact',
      type: 'text',
      rows: 3,
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Home' }),
  },
});
