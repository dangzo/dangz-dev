import { TOPICS } from '@/features/blog/data/topics';
import { AI_NATIVE_SOFTWARE_ENGINEERING_TOPIC } from '@/data/blogTopics';

const image = {
  asset: {
    url: 'https://cdn.sanity.io/images/wdxhl3tc/production/098fa2b1b448e79f99fd53f629d2fb721bdec4a2-1536x1024.png',
    metadata: {
      lqip: '',
    },
  },
};

const tags = [
  { _id: 'tag-react', _type: 'tag', _createdAt: '2025-01-01', _updatedAt: '2025-01-01', _rev: '1', name: 'React', slug: { _type: 'slug', current: 'react' } },
  { _id: 'tag-testing', _type: 'tag', _createdAt: '2025-01-01', _updatedAt: '2025-01-01', _rev: '1', name: 'Testing', slug: { _type: 'slug', current: 'testing' } },
  { _id: 'tag-typescript', _type: 'tag', _createdAt: '2025-01-01', _updatedAt: '2025-01-01', _rev: '1', name: 'TypeScript', slug: { _type: 'slug', current: 'typescript' } },
] as const;

const articleBody = [
  {
    _key: 'intro',
    _type: 'block',
    style: 'normal',
    children: [{ _key: 'intro-text', _type: 'span', text: 'A representative article body keeps the visual baseline focused on typography, width, and vertical rhythm.' }],
    markDefs: [],
  },
  {
    _key: 'first-heading',
    _type: 'block',
    style: 'h2',
    children: [{ _key: 'first-heading-text', _type: 'span', text: 'A predictable content hierarchy' }],
    markDefs: [],
  },
  {
    _key: 'body-copy',
    _type: 'block',
    style: 'normal',
    children: [{ _key: 'body-copy-text', _type: 'span', text: 'The fixture includes the common rich-content shapes used by production posts without depending on editorial changes.' }],
    markDefs: [],
  },
  {
    _key: 'code-example',
    _type: 'code',
    language: 'ts',
    code: 'const stable = \'visual regression\';\n\nexport default stable;',
  },
  {
    _key: 'second-heading',
    _type: 'block',
    style: 'h2',
    children: [{ _key: 'second-heading-text', _type: 'span', text: 'A compact comparison table' }],
    markDefs: [],
  },
  {
    _key: 'comparison-table',
    _type: 'table',
    rows: [
      { _key: 'table-head', _type: 'tableRow', cells: ['Signal', 'Coverage'] },
      { _key: 'table-layout', _type: 'tableRow', cells: ['Screenshot', 'Visual layout'] },
      { _key: 'table-behaviour', _type: 'tableRow', cells: ['E2E assertion', 'User behaviour'] },
    ],
  },
];

const articleAnalyticsBody = [
  ...['h2', 'h3', 'h4', 'h2'].map((style, index) => ({
    _key: `analytics-heading-${index}`,
    _type: 'block',
    style,
    children: [{
      _key: `analytics-heading-text-${index}`,
      _type: 'span',
      text: ['Reference section', 'Detailed references', 'Reference details', 'Reference section'][index],
    }],
    markDefs: [],
  })),
  ...[
    ['HTTPS reference', 'https://references.example/docs?private=query#fragment'],
    ['HTTP reference', 'http://plain.example:8080/guide?private=query#fragment'],
    ['Protocol relative reference', '//protocol.example/guide'],
    ['Production reference', 'https://dangz.dev/blog'],
    ['Local reference', 'http://localhost:3100/blog'],
    ['Loopback reference', 'http://127.0.0.1:3100/blog'],
    ['Relative reference', '/blog'],
    ['Fragment reference', '#reference-section'],
    ['Email reference', 'mailto:fixture@example.com'],
  ].map(([label, href], index) => ({
    _key: `analytics-reference-${index}`,
    _type: 'block',
    style: 'normal',
    children: [{
      _key: `analytics-reference-text-${index}`,
      _type: 'span',
      text: label,
      marks: index === 0 ? ['article-reference', 'inlineCode'] : ['article-reference'],
    }],
    markDefs: [{ _key: 'article-reference', _type: 'link', href }],
  })),
];

const lengthyArticleBody = Array.from({ length: 30 }, (_, index) => [
  {
    _key: `lengthy-heading-${index}`,
    _type: 'block',
    style: index % 3 === 0 ? 'h2' : 'h3',
    children: [{
      _key: `lengthy-heading-text-${index}`,
      _type: 'span',
      text: `Section ${index + 1}: Keeping long descriptive section labels readable while navigating a detailed article`,
    }],
    markDefs: [],
  },
  {
    _key: `lengthy-paragraph-${index}`,
    _type: 'block',
    style: 'normal',
    children: [{
      _key: `lengthy-paragraph-text-${index}`,
      _type: 'span',
      text: 'Each section includes representative prose so the contents list and article scroll independently, and the final section remains reachable with a keyboard.',
    }],
    markDefs: [],
  },
]).flat();

const headinglessArticleBody = articleBody.filter((block) => block._type === 'block' && block.style === 'normal');

const imageViewerBody = [
  ...headinglessArticleBody,
  {
    _key: 'viewer-landscape',
    _type: 'image',
    asset: { ...image.asset, url: 'https://cdn.sanity.io/images/wdxhl3tc/production/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa-2400x1200.png' },
    alt: 'Landscape image with cropped thumbnail',
    caption: 'The viewer shows the complete landscape image.',
    width: 2400,
    height: 1200,
    crop: { top: 0.1, bottom: 0.1, left: 0.2, right: 0.2 },
    hotspot: { x: 0.5, y: 0.5, width: 0.6, height: 0.8 },
  },
  {
    _key: 'viewer-portrait',
    _type: 'image',
    asset: { ...image.asset, url: 'https://cdn.sanity.io/images/wdxhl3tc/production/bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb-1200x2400.png' },
    alt: 'Portrait image without caption',
    width: 1200,
    height: 2400,
  },
  {
    _key: 'viewer-long-caption',
    _type: 'image',
    asset: { ...image.asset, url: 'https://cdn.sanity.io/images/wdxhl3tc/production/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa-2400x1200.png' },
    alt: 'Image with long caption',
    caption: `${'UnbrokenCaption'.repeat(40)} ${'A detailed caption remains readable without covering the image or Close button. '.repeat(30)}`,
    width: 2400,
    height: 1200,
  },
];

const codeVariantsBody = [
  ...headinglessArticleBody,
  ...[1, 2].map((group) => ({
    _key: `code-group-${group}`,
    _type: 'codeGroup',
    variants: [
      { _key: 'vue', _type: 'codeVariant', label: 'Vue', snippet: { _type: 'code', language: 'vue', code: '<template><button @click="count++">{{ count }}</button></template>\n<script setup>const count = ref(0);</script>' } },
      { _key: 'react', _type: 'codeVariant', label: 'React', snippet: { _type: 'code', language: 'tsx', code: 'export function Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}' } },
      { _key: 'bash', _type: 'codeVariant', label: 'Shell', snippet: { _type: 'code', language: 'bash', code: '#!/usr/bin/env bash\nfor file in *.ts; do\n  echo "$file"\ndone\n# ' + 'A long shell comment '.repeat(12) } },
    ],
  })),
  { _key: 'single-group', _type: 'codeGroup', variants: [{ _key: 'sh', _type: 'codeVariant', label: 'Shell alias', snippet: { _type: 'code', language: 'sh', code: 'echo "Hello from sh"' } }] },
  { _key: 'legacy-bash', _type: 'code', language: 'bash', code: 'echo "Legacy Bash"' },
  { _key: 'unsupported-group', _type: 'codeGroup', variants: [{ _key: 'plaintext', _type: 'codeVariant', label: 'Custom language', snippet: { _type: 'code', language: 'unsupported-fixture-language', code: '<safe> & plaintext' } }] },
];

const draftOnlyTopic = {
  _id: 'topic-fixture-draft-only',
  displayName: 'Draft-only topic',
  slug: { current: 'draft-only-topic' },
  description: 'A topic with an unpublished article.',
};
const remainingTopics = [TOPICS[1], TOPICS[2], TOPICS[3], TOPICS[4], AI_NATIVE_SOFTWARE_ENGINEERING_TOPIC, draftOnlyTopic];

const posts = Array.from({ length: 16 }, (_, index) => {
  const postNumber = index + 1;
  const postTags = index % 2 === 0 ? [tags[0], tags[1]] : [tags[2]];
  const primaryTopic = index < 10 ? TOPICS[0] : remainingTopics[index - 10];

  return {
    _id: index === 15 ? 'drafts.post-16' : `post-${postNumber}`,
    _type: 'post',
    _createdAt: '2025-01-01',
    _updatedAt: '2025-01-01',
    _rev: '1',
    title: postNumber === 1 ? 'Building stable visual regression tests' : index === 15 ? 'Unpublished AI workflow' : `Fixture post ${postNumber}`,
    slug: { _type: 'slug', current: postNumber === 1 ? 'stable-visual-regression-tests' : index === 15 ? 'unpublished-ai-workflow' : `fixture-post-${postNumber}` },
    publishedAt: `2025-0${Math.min(postNumber, 9)}-01T12:00:00.000Z`,
    image,
    imageAltText: 'Abstract blue and purple shapes',
    excerpt: 'A deterministic fixture excerpt that establishes the expected card layout',
    tags: postTags,
    primaryTopic,
    keywords: postNumber === 1 || postNumber === 7
      ? ['React', 'Testing']
      : postNumber === 8
        ? ['React.js', 'react']
        : index === 9 ? ['pagination-keyword-only'] : index === 15 ? ['draft-only-keyword'] : [],
    body: postNumber === 1
      ? articleBody
      : postNumber === 2
        ? articleAnalyticsBody
        : postNumber === 3
          ? lengthyArticleBody
          : postNumber === 4
            ? headinglessArticleBody
            : postNumber === 5
              ? imageViewerBody
              : postNumber === 6
                ? codeVariantsBody
                : undefined,
  };
});

const reactions = [
  { _id: 'reaction-useful', name: 'Useful', emoji: '💡', sortOrder: 1 },
  { _id: 'reaction-love', name: 'Love', emoji: '❤️', sortOrder: 2 },
];

type FixturePost = typeof posts[number];
type FixtureQueryPost = Omit<FixturePost, 'tags' | 'primaryTopic' | 'keywords'> & Partial<Pick<FixturePost, 'tags' | 'primaryTopic' | 'keywords'>>;

interface GraphQLRequest {
  operationName: string;
  query: string;
  variables?: Readonly<Record<string, unknown>>;
  perspective?: 'published' | 'previewDrafts';
}

export function getE2EFeaturedPost() {
  const post = posts[1];

  return {
    _type: post._type,
    id: post._id,
    title: post.title,
    slug: post.slug.current,
    summary: post.excerpt,
    cover: post.image.asset.url,
    coverAlt: post.imageAltText,
  };
}

function getPostsPage(query: string, visiblePosts: readonly FixtureQueryPost[]) {
  const limit = Number(query.match(/limit:\s*(\d+)/)?.[1] ?? visiblePosts.length);
  const offset = Number(query.match(/offset:\s*(\d+)/)?.[1] ?? 0);

  return visiblePosts.slice(offset, offset + limit);
}

export function getE2EGraphQLResponse({ operationName, query, variables, perspective = 'published' }: Readonly<GraphQLRequest>) {
  const perspectivePosts = perspective === 'previewDrafts'
    ? posts
    : posts.filter((post) => !post._id.startsWith('drafts.'));
  const visiblePosts: FixtureQueryPost[] = perspectivePosts.map(({ tags: postTags, primaryTopic, keywords, ...post }) => ({
    ...post,
    ...(/\btags\s*\{/.test(query) ? { tags: postTags } : {}),
    ...(/\bprimaryTopic\s*\{/.test(query) ? { primaryTopic } : {}),
    ...(/\bkeywords\b/.test(query) ? { keywords } : {}),
  }));

  if (operationName === 'AllPosts') {
    return {
      allPost: getPostsPage(query, visiblePosts),
      allReaction: reactions,
      allPostReactionCount: [
        { count: 3, post: { _id: 'post-1' }, reaction: { _id: 'reaction-useful' } },
        { count: 1, post: { _id: 'post-1' }, reaction: { _id: 'reaction-love' } },
      ],
    };
  }

  if (operationName === 'AllTags') {
    return {
      allPost: visiblePosts,
      allTag: tags,
    };
  }

  if (operationName === 'AllTopics') {
    return {
      allPost: visiblePosts,
      allTopic: /\ballTopic\b/.test(query) ? [...TOPICS, draftOnlyTopic] : undefined,
    };
  }

  if (operationName === 'AllRelatedPosts') {
    return {
      allPost: visiblePosts.map((post) => ({
        _id: post._id,
        title: post._id === 'post-8'
          ? 'Fixture post 8: A deliberately long article title about keeping related reading suggestions accessible and readable across narrow mobile and desktop layouts'
          : post.title,
        slug: post.slug,
        publishedAt: post.publishedAt,
        excerpt: post.excerpt,
        imageAltText: post.imageAltText,
        image: post._id === 'post-8' ? undefined : post.image,
        ...('primaryTopic' in post ? { primaryTopic: post.primaryTopic } : {}),
        ...('keywords' in post ? { keywords: post.keywords } : {}),
        ...('tags' in post ? { tags: post.tags } : {}),
      })),
    };
  }

  if (operationName === 'SearchablePosts') {
    return { allPost: visiblePosts };
  }

  if (operationName === 'postsBySlug') {
    const slug = typeof variables?.slug === 'string'
      ? variables.slug
      : query.match(/current:\s*\{\s*eq:\s*"([^"]+)"/)?.[1];

    return {
      allPost: visiblePosts.filter((post) => post.slug.current === slug),
    };
  }

  if (operationName === 'AllPostSlugs') {
    return {
      allPost: visiblePosts.map((post) => ({ slug: post.slug })),
    };
  }

  throw new Error(`Unsupported E2E GraphQL operation: ${operationName}`);
}
