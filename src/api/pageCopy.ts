import { cache } from 'react';
import sanityClient from '@/api/sanity-client';
import {
  DEFAULT_PAGE_COPY,
  PAGE_COPY_DOCUMENTS,
  type ExperienceEntry,
  type ExpertiseDomain,
  type PageCopySection,
  type PageRichText,
  type PageTitle,
} from '@/data/pageCopy';

const publishedClient = sanityClient.withConfig({
  apiVersion: '2025-02-19',
  perspective: 'published',
  useCdn: false,
});

const projections = {
  global: '{ professionalTitle }',
  home: '{ heroTitle, heroDescription, contactDescription }',
  about: `{
    introduction,
    howIWork,
    workingWithOthers,
    experience,
    beyondTheStack,
    engineeringExpertise {
      domains[] {
        ...,
        technologies[] { ..., "iconUrl": icon.asset->url }
      }
    }
  }`,
} satisfies Record<PageCopySection, string>;

type PublishedPageCopy = {
  global: { professionalTitle?: Partial<PageTitle> };
  home: { heroTitle?: Partial<PageTitle>; heroDescription?: PageRichText; contactDescription?: string };
  about: Omit<Partial<typeof DEFAULT_PAGE_COPY.about>, 'experience' | 'engineeringExpertise'> & {
    experience?: { heading?: string; entries?: ExperienceEntry[] };
    engineeringExpertise?: { domains?: ExpertiseDomain[] | null } | null;
  };
};

async function readPageCopy<Section extends PageCopySection>(section: Section): Promise<PublishedPageCopy[Section] | null> {
  const { id, type, cacheTag } = PAGE_COPY_DOCUMENTS[section];

  try {
    if (process.env.E2E_FIXTURES === 'true') {
      const fixtureUrl = new URL(process.env.E2E_FIXTURES_URL ?? 'http://127.0.0.1:3100/api/e2e/sanity');
      fixtureUrl.searchParams.set('pageCopy', section);
      const response = await fetch(fixtureUrl, { cache: 'no-store' });

      if (!response.ok) {
        throw new Error('Unable to fetch the page copy fixture.');
      }

      return await response.json() as PublishedPageCopy[Section] | null;
    }

    return await publishedClient.fetch<PublishedPageCopy[Section] | null>(
      `*[_id == $id && _type == $type][0]${projections[section]}`,
      { id, type },
      { next: { revalidate: 3600, tags: [cacheTag] } },
    );
  } catch {
    // eslint-disable-next-line no-console -- Report the failed CMS read without logging request details.
    console.error(`Unable to load published ${section} page copy.`);
    return null;
  }
}

function titleOr(value: Partial<PageTitle> | undefined, fallback: PageTitle): PageTitle {
  const line1 = value?.line1?.trim();
  const line2 = value?.line2?.trim();

  if (!line1) {
    return fallback;
  }

  return { line1, line2 };
}

function descriptionOr(value: PageRichText | undefined, fallback: PageRichText): PageRichText {
  return value?.some((paragraph) => paragraph.children?.some((span) => span.text?.trim())) ? value : fallback;
}

export const getGlobalPageCopy = cache(async () => {
  const copy = await readPageCopy('global');

  return { professionalTitle: titleOr(copy?.professionalTitle, DEFAULT_PAGE_COPY.global.professionalTitle) };
});

export const getHomePageCopy = cache(async () => {
  const copy = await readPageCopy('home');
  const defaults = DEFAULT_PAGE_COPY.home;

  return {
    heroTitle: titleOr(copy?.heroTitle, defaults.heroTitle),
    heroDescription: descriptionOr(copy?.heroDescription, defaults.heroDescription),
    contactDescription: copy?.contactDescription?.trim() || defaults.contactDescription,
  };
});

export const getAboutPageCopy = cache(async () => {
  const copy = await readPageCopy('about');
  const defaults = DEFAULT_PAGE_COPY.about;

  return {
    introduction: descriptionOr(copy?.introduction, defaults.introduction),
    howIWork: copy?.howIWork ?? defaults.howIWork,
    workingWithOthers: descriptionOr(copy?.workingWithOthers, defaults.workingWithOthers),
    experience: {
      heading: copy?.experience?.heading?.trim() || defaults.experience.heading,
      entries: copy?.experience?.entries ?? defaults.experience.entries,
    },
    engineeringExpertise: copy?.engineeringExpertise
      ? { domains: copy.engineeringExpertise.domains ?? [] }
      : defaults.engineeringExpertise,
    beyondTheStack: descriptionOr(copy?.beyondTheStack, defaults.beyondTheStack),
  };
});
