import { expect, test } from '@playwright/test';

const preview = process.env.E2E_PREVIEW_DRAFTS === 'true';
const aiTopicPath = '/blog/topics/ai-native-software-engineering';
const draftTopicPath = '/blog/topics/draft-only-topic';

test('mobile topics stay collapsed on direct entry and after navigation, with results in the first viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });

  for (const path of ['/blog', '/blog/topics/architecture', '/blog/tags/frontend-architecture']) {
    await page.goto(path);
    const navigation = page.getByRole('navigation', { name: 'Topics', exact: true });
    const toggle = navigation.getByRole('button', { name: 'Browse topics' });
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(navigation.getByRole('link', { name: 'Performance (1)' })).toHaveCount(0);

    const firstTitle = page.getByRole('region', { name: 'Articles', exact: true }).getByRole('heading').first();
    await expect(firstTitle).toBeVisible();
    const titleBounds = await firstTitle.boundingBox();
    expect(titleBounds?.y).toBeLessThan(844);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }

  const navigation = page.getByRole('navigation', { name: 'Topics', exact: true });
  await navigation.getByRole('button', { name: 'Browse topics' }).click();
  await navigation.getByRole('link', { name: 'Performance (1)' }).click();

  await expect(page).toHaveURL(/\/blog\/topics\/performance$/);
  await expect(navigation.getByRole('button', { name: 'Browse topics' })).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByRole('heading', { level: 1, name: 'Performance' })).toBeVisible();
  await navigation.getByRole('link', { name: 'All posts', exact: true }).click();
  await expect(page).toHaveURL(/\/blog$/);
  await expect(navigation.getByRole('button', { name: 'Browse topics' })).toHaveAttribute('aria-expanded', 'false');
});

test('topic navigation counts published and preview content consistently', async ({ page }) => {
  await page.goto('/blog');
  const sidebar = page.getByRole('navigation', { name: 'Topics', exact: true });

  await expect(sidebar.getByRole('link', { name: /^architecture \(10\)$/i })).toBeVisible();
  await expect(sidebar.getByRole('link', { name: /^all posts \(/i })).toHaveText(`All posts (${preview ? 16 : 15})`);
  await expect(sidebar.getByRole('link', { name: 'AI-Native Software Engineering (1)' })).toHaveAttribute('href', aiTopicPath);
  await expect(sidebar.locator(`a[href="${draftTopicPath}"]`)).toHaveCount(preview ? 1 : 0);
  await expect(page.locator('section article a[href^="/blog/topics/"]')).toHaveCount(8);
  await expect(page.locator('a[href^="/blog/tags/"]')).toHaveCount(0);

  await sidebar.getByRole('link', { name: /^architecture \(10\)$/i }).click();
  await expect(page).toHaveURL(/\/blog\/topics\/architecture$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Architecture' })).toBeVisible();
  await expect(page.locator('section article')).toHaveCount(8);

  await page.getByRole('navigation', { name: 'Pagination' }).getByRole('link', { name: 'Next' }).click();
  await expect(page).toHaveURL(/\/blog\/topics\/architecture\/page\/2$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Architecture' })).toBeVisible();
  await expect(page.locator('section article')).toHaveCount(2);
  await expect(sidebar.getByRole('link', { name: /^architecture \(10\)$/i })).toHaveAttribute('href', '/blog/topics/architecture');
});

test('topic metadata is canonical and paginated archives are excluded from indexing', async ({ page }) => {
  await page.goto('/blog/topics/architecture');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/blog\/topics\/architecture$/);

  await page.goto('/blog/topics/architecture/page/2');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/blog\/topics\/architecture\/page\/2$/);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex.*follow/);
});

test('the previous AI topic URLs lead directly to the new archive and its article', async ({ page, request }) => {
  for (const oldPath of ['/blog/topics/ai-assisted-development', '/blog/topics/ai-assisted-development/page/1']) {
    const response = await request.get(`${oldPath}?from=legacy`, { maxRedirects: 0 });

    expect(response.status()).toBe(308);
    expect(new URL(response.headers().location, response.url()).pathname).toBe(aiTopicPath);
    expect(new URL(response.headers().location, response.url()).search).toBe('?from=legacy');
  }

  await page.goto(aiTopicPath);
  await expect(page.getByRole('heading', { level: 1, name: 'AI-Native Software Engineering' })).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`${aiTopicPath}$`));
  await page.getByRole('link', { name: 'Fixture post 15', exact: true }).click();
  await expect(page).toHaveURL(/\/blog\/fixture-post-15$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Fixture post 15' })).toBeVisible();
});

test('client navigation restores topic heading and sidebar after an article visit', async ({ page }) => {
  await page.goto('/blog/topics/architecture');
  await page.locator('section article a:has(h3)').first().click();

  await expect(page.getByRole('heading', { level: 1, name: 'Building stable visual regression tests' })).toBeVisible();
  await expect(page.locator('aside').getByRole('heading', { name: 'Contents', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Architecture', exact: true }).first().click();

  await expect(page).toHaveURL(/\/blog\/topics\/architecture$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Architecture' })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Topics', exact: true })).toBeVisible();
  await expect(page.locator('aside').getByRole('heading', { name: 'Contents', exact: true })).toHaveCount(0);
});

test('legacy archives redirect permanently in one hop using published destinations', async ({ request }) => {
  const legacyArchives = [
    ['frontend-architecture', '/blog/topics/architecture', '/blog/topics/architecture/page/2'],
    ['design-patterns', '/blog/topics/architecture', '/blog/topics/architecture/page/2'],
    ['scalability', '/blog/topics/architecture', '/blog/topics/architecture/page/2'],
    ['web-performance', '/blog/topics/performance', '/blog/topics/performance'],
    ['performance-optimizations', '/blog/topics/performance', '/blog/topics/performance'],
    ['core-web-vitals', '/blog/topics/performance', '/blog/topics/performance'],
    ['lighthouse', '/blog/topics/performance', '/blog/topics/performance'],
    ['full-stack-development', '/blog/topics/full-stack-engineering', '/blog/topics/full-stack-engineering'],
    ['cloud-deployment', '/blog/topics/full-stack-engineering', '/blog/topics/full-stack-engineering'],
    ['devops', '/blog/topics/full-stack-engineering', '/blog/topics/full-stack-engineering'],
    ['web-accessibility', '/blog/topics/accessibility', '/blog/topics/accessibility'],
    ['frontend-interviews', '/blog/topics/interviews', '/blog/topics/interviews'],
    ['clean-code', '/blog', '/blog/page/2'],
    ['react', '/blog', '/blog/page/2'],
    ['vue-js', '/blog', '/blog/page/2'],
    ['typescript', '/blog', '/blog/page/2'],
    ['next-js', '/blog', '/blog/page/2'],
    ['engineering-best-practices', '/blog', '/blog/page/2'],
    ['frameworks', '/blog', '/blog/page/2'],
    ['graphql', '/blog', '/blog/page/2'],
  ] as const;
  const redirects = [
    ...legacyArchives.flatMap(([slug, root, secondPage]) => [
      [`/blog/tags/${slug}`, root],
      [`/blog/tags/${slug}/page/2`, secondPage],
    ]),
    ['/blog/tags/frontend-architecture/page/3', '/blog/topics/architecture'],
    ['/blog/tags/graphql/page/3', '/blog'],
    ['/blog/topics/architecture/page/1', '/blog/topics/architecture'],
  ];

  for (const [source, destination] of redirects) {
    const response = await request.get(source, { maxRedirects: 0 });

    expect(response.status(), source).toBe(308);
    expect(new URL(response.headers().location, response.url()).pathname, source).toBe(destination);
    const canonical = await request.get(destination, { maxRedirects: 0 });
    expect(canonical.status(), destination).toBe(200);
  }
});

test('invalid topics and pages return 404, with draft-only topic visibility controlled by preview', async ({ request }) => {
  for (const path of [
    '/blog/topics/unknown', '/blog/topics/architecture/page/0',
    '/blog/topics/architecture/page/02', '/blog/topics/architecture/page/3',
    '/blog/tags/unknown', '/blog/tags/unknown/page/2',
  ]) {
    expect((await request.get(path)).status(), path).toBe(404);
  }

  expect((await request.get(draftTopicPath)).status()).toBe(preview ? 200 : 404);

  if (preview) {
    const draftTopic = await request.get(draftTopicPath);
    expect(await draftTopic.text()).toMatch(/name="robots" content="noindex[^"]*follow"/);
  }
});

test('search covers keyword matches beyond the first list page without exposing keywords as topics', async ({ request }) => {
  const response = await request.get('/api/search?q=pagination-keyword-only');
  const body = await response.json();

  expect(body.results).toHaveLength(1);
  expect(body.results[0]).toMatchObject({ slug: 'fixture-post-10', primaryTopic: { displayName: 'Architecture' } });
  expect(body.results[0]).not.toHaveProperty('keywords');

  const draftResponse = await request.get('/api/search?q=draft-only-keyword');
  expect((await draftResponse.json()).results).toHaveLength(preview ? 1 : 0);

  const aiTopicResponse = await request.get('/api/search', { params: { q: 'AI-native software engineering' } });
  expect((await aiTopicResponse.json()).results).toMatchObject([
    { slug: 'fixture-post-15', primaryTopic: { displayName: 'AI-Native Software Engineering' } },
  ]);
});

test('sitemap includes published topic roots and excludes drafts, pagination, and legacy tags', async ({ request }) => {
  const response = await request.get('/sitemap.xml');
  const xml = await response.text();

  expect(response.status()).toBe(200);
  expect(xml).toContain('/blog/topics/architecture</loc>');
  expect(xml).toContain('/blog/fixture-post-15</loc>');
  expect(xml).toContain(`${aiTopicPath}</loc>`);
  expect(xml).not.toContain('ai-assisted-development');
  expect(xml).not.toContain(draftTopicPath);
  expect(xml).not.toContain('unpublished-ai-workflow');
  expect(xml).not.toContain('/page/');
  expect(xml).not.toContain('/blog/tags/');
});
