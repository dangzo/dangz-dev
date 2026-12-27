import { NextRequest } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { parseBody } from 'next-sanity/webhook';
import { POST } from './route';

vi.mock('next/cache', () => ({ revalidatePath: vi.fn(), revalidateTag: vi.fn() }));
vi.mock('next-sanity/webhook', () => ({ parseBody: vi.fn() }));
vi.mock('@/api/apollo-client', () => ({
  CMS_CONTENT_CACHE_TAG: 'sanity-content', SEARCH_CORPUS_CACHE_TAG: 'blog-search-corpus',
}));

const request = () => new NextRequest('https://example.com/api/revalidate', { method: 'POST' });

const signedPayload = (body: unknown, valid = true) => {
  vi.mocked(parseBody).mockResolvedValue({ body, isValidSignature: valid });
};

describe('content webhook', () => {
  beforeEach(() => {
    vi.stubEnv('SANITY_REVALIDATE_SECRET', 'test-secret');
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.unstubAllEnvs();
  });

  it.each(['post', 'topic', 'tag'])('invalidates all shared content after a %s change', async (_type) => {
    signedPayload({ _type, slug: { current: 'new' }, previousSlug: 'old' });

    expect((await POST(request())).status).toBe(200);
    expect(revalidatePath).toHaveBeenCalledWith('/blog', 'layout');
    expect(revalidatePath).toHaveBeenCalledWith('/');
    expect(revalidatePath).toHaveBeenCalledWith('/api/search');
    expect(revalidatePath).toHaveBeenCalledWith('/sitemap.xml');
    expect(revalidateTag).toHaveBeenCalledWith('sanity-content', { expire: 0 });
    expect(revalidateTag).toHaveBeenCalledWith('blog-search-corpus', { expire: 0 });
  });

  it('refreshes both Home copy and featured writing after Home is published', async () => {
    signedPayload({ _type: 'homepageSettings', operation: 'update' });

    const response = await POST(request());

    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ revalidated: ['/'] });
    expect(revalidatePath).toHaveBeenCalledExactlyOnceWith('/');
    expect(vi.mocked(revalidateTag).mock.calls).toEqual([
      ['sanity-page-copy-home', { expire: 0 }],
      ['sanity-content', { expire: 0 }],
    ]);
  });

  it.each([
    { type: 'globalPageCopy', operation: 'create', paths: ['/', '/about'], tag: 'sanity-page-copy-global' },
    { type: 'aboutPageCopy', operation: 'delete', paths: ['/about'], tag: 'sanity-page-copy-about' },
  ])('refreshes only affected pages for $type $operation', async ({ type, operation, paths, tag }) => {
    signedPayload({ _type: type, operation });

    const response = await POST(request());

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true, type, operation, revalidated: paths });
    expect(vi.mocked(revalidatePath).mock.calls).toEqual(paths.map((path) => [path]));
    expect(revalidateTag).toHaveBeenCalledExactlyOnceWith(tag, { expire: 0 });
  });

  it('also invalidates both article slugs after a rename', async () => {
    signedPayload({ _type: 'post', slug: { current: 'new' }, previous: { slug: { current: 'old' } } });

    await POST(request());

    expect(revalidatePath).toHaveBeenCalledWith('/blog/new');
    expect(revalidatePath).toHaveBeenCalledWith('/blog/old');
  });

  it.each(['reaction', 'constructor'])('rejects a signed unsupported %s payload', async (_type) => {
    signedPayload({ _type });

    expect((await POST(request())).status).toBe(400);
    expect(revalidatePath).not.toHaveBeenCalled();
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it.each(['post', 'globalPageCopy'])('rejects invalid signatures for %s payloads', async (_type) => {
    signedPayload({ _type }, false);

    expect((await POST(request())).status).toBe(401);
    expect(revalidatePath).not.toHaveBeenCalled();
    expect(revalidateTag).not.toHaveBeenCalled();
  });
});
