import { describe, expect, it, vi } from 'vitest';
import type { InitialValueResolverContext } from 'sanity';
import { DEFAULT_FEATURED_POST_ID } from '../../src/data/homepageSettings';
import { DEFAULT_PAGE_COPY } from '../../src/data/pageCopy';
import { homepageSettingsType } from './homepageSettingsType';

describe('Home document defaults', () => {
  const fetchPost = vi.fn();
  const context = {
    getClient: () => ({ fetch: fetchPost }),
  } as unknown as InitialValueResolverContext;

  it('starts the first Home draft with the fallback article when it is published', async () => {
    fetchPost.mockResolvedValueOnce(true);

    await expect(homepageSettingsType.initialValue(undefined, context)).resolves.toEqual({
      ...DEFAULT_PAGE_COPY.home,
      featuredPost: { _type: 'reference', _ref: DEFAULT_FEATURED_POST_ID, _weak: true },
    });
    expect(fetchPost).toHaveBeenCalledWith(
      expect.any(String),
      { id: DEFAULT_FEATURED_POST_ID },
      { perspective: 'published', useCdn: false },
    );
  });

  it('starts with copy defaults when the fallback article is unavailable', async () => {
    fetchPost.mockResolvedValueOnce(false);

    await expect(homepageSettingsType.initialValue(undefined, context)).resolves.toEqual(DEFAULT_PAGE_COPY.home);
  });
});
