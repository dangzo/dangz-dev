import { defineConfig } from 'sanity';
import { defineLocaleResourceBundle } from 'sanity/i18n';
import { structureLocaleNamespace, structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemaTypes';
import { codeInput } from '@sanity/code-input';
import { graphiQLTool } from 'sanity-plugin-graphiql';
import { table } from '@sanity/table';
import { TopicPostsView } from './components/TopicPostsView';
import { TOPICS } from '../src/data/blogTopics';
import { PAGE_COPY_DOCUMENTS } from '../src/data/pageCopy';

const pageCopySingletons = [
  { id: 'global', documentId: PAGE_COPY_DOCUMENTS.global.id, schemaType: PAGE_COPY_DOCUMENTS.global.type },
  { id: 'home', documentId: PAGE_COPY_DOCUMENTS.home.id, schemaType: PAGE_COPY_DOCUMENTS.home.type },
  { id: 'about', documentId: PAGE_COPY_DOCUMENTS.about.id, schemaType: PAGE_COPY_DOCUMENTS.about.type },
];

export default defineConfig({
  name: 'default',
  title: 'dangz-dev',

  projectId: process.env.SANITY_STUDIO_PROJECT_ID || '',
  dataset: process.env.SANITY_STUDIO_DATASET || '',

  i18n: {
    bundles: [
      defineLocaleResourceBundle({
        locale: 'en-US',
        namespace: structureLocaleNamespace,
        resources: {
          'page-copy-title.General': 'General',
          'page-copy-title.Home': 'Home',
          'page-copy-title.About': 'About',
          // Keep the standard creation title for other document types.
          'panes.document-header-title.new.text': '$t(structure:page-copy-title.{{schemaType}}, {"defaultValue": "New {{schemaType}}"})',
          'browser-document-title.new-document': '$t(structure:page-copy-title.{{schemaType}}, {"defaultValue": "New {{schemaType}}"})',
        },
      }),
    ],
  },

  document: {
    singletons: pageCopySingletons,
    newDocumentOptions: (items, { creationContext }) => items.filter((item) => (
      item.templateId !== 'tag'
      && (item.templateId !== 'topic' || creationContext.type === 'structure')
    )),
    actions: (actions, { schemaType, documentId }) => {
      if (schemaType === 'tag') {
        return [];
      }

      if (pageCopySingletons.some((item) => item.schemaType === schemaType)) {
        return actions.filter((action) => action.action !== 'duplicate');
      }

      if (schemaType === 'topic') {
        const seeded = TOPICS.some((topic) => topic._id === documentId?.replace(/^drafts\./, ''));

        return actions.filter((action) => action.action !== 'unpublish' && (!seeded || action.action !== 'delete'));
      }

      return actions;
    },
  },

  plugins: [
    structureTool({
      structure: (S) => S.list().title('Content').items([
        ...pageCopySingletons.map(({ id }) => S.listItem().singleton(id)),
        S.listItem()
          .id('blog')
          .title('Blog')
          .child(S.list().id('blog').title('Blog').items([
            S.documentTypeListItem('post').title('Posts'),
            S.documentTypeListItem('topic').title('Topics'),
          ])),
        S.divider(),
        ...S.documentTypeListItems().filter((item) => !['post', 'topic', 'tag'].includes(item.getId() || '')),
      ]),
      defaultDocumentNode: (S, { schemaType }) => {
        if (schemaType === 'topic') {
          return S.document().views([
            S.view.form(),
            S.view.component(TopicPostsView).title('Posts'),
          ]);
        }

        return S.document().views([S.view.form()]);
      },
    }),
    visionTool(),
    codeInput(),
    table(),
    graphiQLTool({
      apiVersion: process.env.SANITY_STUDIO_API_VERSION || '',
      // url: process.env.SANITY_STUDIO_GRAPHQL_API_URL || '',
      name: 'graphiql',
      title: 'GraphQL',
    }),
  ],

  schema: {
    types: schemaTypes,
  },
});
