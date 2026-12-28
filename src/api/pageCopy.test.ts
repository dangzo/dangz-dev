import { DEFAULT_PAGE_COPY } from '@/data/pageCopy';
import { getAboutPageCopy, getGlobalPageCopy, getHomePageCopy } from './pageCopy';

const { fetchPublished, clientOptions } = vi.hoisted(() => {
  const fetchPublished = vi.fn();

  return { fetchPublished, clientOptions: { value: undefined as unknown } };
});

vi.mock('@/api/sanity-client', () => ({
  default: {
    withConfig: (options: unknown) => {
      clientOptions.value = options;
      return { fetch: fetchPublished };
    },
  },
}));

describe('published page copy', () => {
  beforeEach(() => {
    fetchPublished.mockReset();
  });

  it('reads the fixed document with the published perspective even in local preview', async () => {
    vi.stubEnv('SANITY_API_READ_ONLY_TOKEN', 'fixture-preview');
    fetchPublished.mockResolvedValue({
      professionalTitle: { line1: 'Software engineer', line2: 'Product and frontend' },
    });

    try {
      await expect(getGlobalPageCopy()).resolves.toEqual({
        professionalTitle: { line1: 'Software engineer', line2: 'Product and frontend' },
      });
    } finally {
      vi.unstubAllEnvs();
    }

    expect(clientOptions.value).toMatchObject({ perspective: 'published', useCdn: false });
    expect(fetchPublished).toHaveBeenCalledWith(
      expect.stringContaining('*[_id == $id && _type == $type][0]'),
      { id: 'globalPageCopy', type: 'globalPageCopy' },
      { next: { revalidate: 3600, tags: ['sanity-page-copy-global'] } },
    );
  });

  it('keeps the existing Home copy before first publication', async () => {
    fetchPublished.mockResolvedValue(null);

    await expect(getHomePageCopy()).resolves.toEqual(DEFAULT_PAGE_COPY.home);
    expect(fetchPublished).toHaveBeenCalledWith(
      expect.any(String),
      { id: 'homepageSettings', type: 'homepageSettings' },
      { next: { revalidate: 3600, tags: ['sanity-page-copy-home'] } },
    );
  });

  it('fills missing About fields and uses the new expertise for legacy documents', async () => {
    fetchPublished.mockResolvedValue({
      introduction: [],
      experience: { heading: 'Career history' },
      selectedTools: { groups: [{ title: 'Legacy inventory' }] },
    });

    await expect(getAboutPageCopy()).resolves.toEqual({
      ...DEFAULT_PAGE_COPY.about,
      experience: { ...DEFAULT_PAGE_COPY.about.experience, heading: 'Career history' },
    });
  });

  it('honors removal of all expertise domains from a published section', async () => {
    fetchPublished.mockResolvedValue({ engineeringExpertise: { domains: null } });

    await expect(getAboutPageCopy()).resolves.toMatchObject({
      engineeringExpertise: { domains: [] },
    });
  });

  it('retains the Home description and heading when a published contact description changes', async () => {
    fetchPublished.mockResolvedValue({ heroTitle: { line1: '   ' }, contactDescription: '  Get in touch. ' });

    await expect(getHomePageCopy()).resolves.toEqual({
      ...DEFAULT_PAGE_COPY.home,
      contactDescription: 'Get in touch.',
    });
  });

  it('renders the existing About content if the CMS read fails', async () => {
    const reportError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    fetchPublished.mockRejectedValue(new Error('Sanity unavailable'));

    try {
      await expect(getAboutPageCopy()).resolves.toEqual(DEFAULT_PAGE_COPY.about);
      expect(reportError).toHaveBeenCalledExactlyOnceWith('Unable to load published about page copy.');
    } finally {
      reportError.mockRestore();
    }
  });
});
