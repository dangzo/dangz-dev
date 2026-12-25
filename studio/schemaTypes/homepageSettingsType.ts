import { defineField, defineType } from 'sanity';
import { HOMEPAGE_SETTINGS_TYPE } from '../../src/data/homepageSettings';

const apiVersion = '2025-02-19';
const publishedPosts = '_type == "post" && defined(slug.current) && defined(title)';

export const homepageSettingsType = defineType({
  name: HOMEPAGE_SETTINGS_TYPE,
  title: 'Homepage',
  type: 'document',
  fields: [
    defineField({
      name: 'featuredPost',
      title: 'Featured article',
      type: 'reference',
      to: [{ type: 'post' }],
      weak: true,
      description: 'Choose a published post and publish Homepage to pin it. Clear the field and publish to hide Featured writing.',
      options: {
        disableNew: true,
        filter: async ({ getClient }) => {
          const ids = await getClient({ apiVersion }).fetch<string[]>(
            `*[${publishedPosts}]._id`,
            {},
            { perspective: 'published', useCdn: false },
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
            `count(*[${publishedPosts} && _id == $id]) > 0`,
            { id: value._ref },
            { perspective: 'published', useCdn: false },
          );

          return published || 'Choose a published article with a title and slug.';
        } catch {
          return 'Could not verify the featured article. Try again before publishing.';
        }
      }),
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Homepage' }),
  },
});
