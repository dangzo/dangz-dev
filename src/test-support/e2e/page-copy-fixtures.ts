import type { DEFAULT_PAGE_COPY, PageCopySection, PageRichText } from '@/data/pageCopy';

export const E2E_CUSTOM_TOOL_ICON = 'https://cdn.sanity.io/images/wdxhl3tc/production/fixture-tool-icon-48x48.svg';

function paragraph(text: string, mark?: 'strong' | 'em' | 'link'): PageRichText {
  return [
    {
      _type: 'block',
      _key: 'paragraph',
      style: 'normal',
      children: [{ _type: 'span', _key: 'text', text, marks: mark ? [mark] : [] }],
      markDefs: mark === 'link' ? [{ _type: 'link', _key: 'link', href: 'https://example.com/portfolio' }] : [],
    },
  ];
}

const publishedCopy: typeof DEFAULT_PAGE_COPY = {
  global: {
    professionalTitle: { line1: 'Software engineering', line2: 'Product and frontend' },
  },
  home: {
    heroTitle: { line1: 'Build software', line2: 'for real people' },
    heroDescription: [
      ...paragraph('Build thoughtful interfaces.', 'strong'),
      ...paragraph('Read the portfolio notes', 'link').map((block) => ({ ...block, _key: 'linked-paragraph' })),
    ],
    contactDescription: 'Get in touch about a frontend project.',
  },
  about: {
    introduction: paragraph('I build useful products.', 'strong'),
    howIWork: [
      { _type: 'workStep', _key: 'test', title: 'Test with readers', description: paragraph('Watch for confusion.', 'em') },
      { _type: 'workStep', _key: 'prototype', title: 'Prototype together', description: paragraph('Compare ideas.') },
      { _type: 'workStep', _key: 'publish', title: 'Publish and revisit', description: paragraph('Write down what changed.') },
      { _type: 'workStep', _key: 'learn', title: 'Learn from feedback', description: paragraph('Listen to readers.') },
    ],
    workingWithOthers: paragraph('I make time to pair with teammates.', 'em'),
    experience: {
      heading: 'Career history',
      entries: [
        {
          _type: 'experienceEntry',
          _key: 'newest',
          title: 'Interface Engineer',
          company: 'Northstar',
          specialty: 'Interaction design',
          start: 'Late 2026',
          end: 'Present',
          description: paragraph('Built an interface library.', 'strong'),
        },
        {
          _type: 'experienceEntry',
          _key: 'earlier',
          title: 'Platform Engineer',
          company: 'Ridge',
          start: '2021',
          end: '2026',
          description: paragraph('Maintained the developer platform.'),
        },
      ],
    },
    engineeringExpertise: {
      domains: [
        {
          _type: 'expertiseDomain',
          _key: 'design',
          title: 'Design',
          description: 'Prototype interactions with readers.',
          technologies: [{ _type: 'selectedTool', _key: 'custom', name: 'Sketchbook', iconUrl: E2E_CUSTOM_TOOL_ICON }],
        },
        {
          _type: 'expertiseDomain',
          _key: 'engineering',
          title: 'Engineering',
          description: 'Build and maintain a shared interface library.',
          technologies: [
            { _type: 'selectedTool', _key: 'react', name: 'React' },
            { _type: 'selectedTool', _key: 'none', name: 'Internal Toolkit' },
          ],
        },
      ],
    },
    beyondTheStack: paragraph('I also restore old bicycles.', 'em'),
  },
};

export function getE2EPageCopy(section: PageCopySection) {
  return publishedCopy[section];
}
