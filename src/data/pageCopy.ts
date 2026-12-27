import aboutMeData from '../features/about/data/aboutMeData';
import { HOMEPAGE_SETTINGS_ID, HOMEPAGE_SETTINGS_TYPE } from './homepageSettings';
import { professionalRole } from './siteMetadata';

export const PAGE_COPY_DOCUMENTS = {
  global: { id: 'globalPageCopy', type: 'globalPageCopy', cacheTag: 'sanity-page-copy-global' },
  home: { id: HOMEPAGE_SETTINGS_ID, type: HOMEPAGE_SETTINGS_TYPE, cacheTag: 'sanity-page-copy-home' },
  about: { id: 'aboutPageCopy', type: 'aboutPageCopy', cacheTag: 'sanity-page-copy-about' },
} as const;

export function isPageCopyLink(href: unknown): href is string {
  return typeof href === 'string' && /^(https?:\/\/|mailto:|tel:|\/(?![\\/])|#)/i.test(href);
}

export type PageTitle = Readonly<{ line1: string; line2?: string }>;

type TextSpan = {
  _type: 'span';
  _key: string;
  text: string;
  marks?: string[];
};

export type PageParagraph = {
  _type: 'block';
  _key: string;
  style?: 'normal';
  children: TextSpan[];
  markDefs?: { _type: string; _key: string; href?: string }[];
};

export type PageRichText = PageParagraph[];

export type WorkStep = Readonly<{
  _type: 'workStep';
  _key: string;
  title: string;
  description: PageRichText;
}>;

export type ExperienceEntry = Readonly<{
  _type: 'experienceEntry';
  _key: string;
  title: string;
  company: string;
  specialty?: string;
  start: string;
  end: string;
  description: PageRichText;
}>;

export type ExpertiseTechnology = Readonly<{
  _type: 'selectedTool';
  _key: string;
  name: string;
  iconUrl?: string;
}>;

export type ExpertiseDomain = Readonly<{
  _type: 'expertiseDomain';
  _key: string;
  title: string;
  description: string;
  technologies?: ExpertiseTechnology[];
}>;

type PageCopy = {
  global: { professionalTitle: PageTitle };
  home: { heroTitle: PageTitle; heroDescription: PageRichText; contactDescription: string };
  about: {
    introduction: PageRichText;
    howIWork: WorkStep[];
    workingWithOthers: PageRichText;
    experience: { heading: string; entries: ExperienceEntry[] };
    engineeringExpertise: { domains: ExpertiseDomain[] };
    beyondTheStack: PageRichText;
  };
};

export type PageCopySection = keyof PageCopy;

function paragraphs(...content: (string | (string | [text: string, mark: 'strong' | 'em'])[])[]): PageRichText {
  return content.map((paragraph, index) => ({
    _type: 'block',
    _key: `paragraph-${index}`,
    style: 'normal',
    children: (typeof paragraph === 'string' ? [paragraph] : paragraph).map((part, spanIndex) => ({
      _type: 'span',
      _key: `span-${spanIndex}`,
      text: typeof part === 'string' ? part : part[0],
      marks: typeof part === 'string' ? [] : [part[1]],
    })),
    markDefs: [],
  }));
}

export const DEFAULT_PAGE_COPY: PageCopy = {
  global: {
    professionalTitle: { line1: `${professionalRole.title} · AI-native` },
  },
  home: {
    heroTitle: { line1: 'Hi, I’m Daniele.' },
    heroDescription: paragraphs(
      'I help decide what a feature should do, how it should feel to use, and which details are worth getting right.',
      'Frontend is my specialty. I work with coding agents to deliver features across the stack, guiding implementation, testing behavior, and iterating on UI/UX until the experience feels right.',
    ),
    contactDescription: 'Working on something interesting, or want to talk about a post you read here? Send me a message. I’d be glad to hear from you.',
  },
  about: {
    introduction: paragraphs(
      'I\'ve been building software since 2013, starting as a full-stack developer.',
      [
        'My deepest expertise is in ', ['frontend engineering', 'strong'], ' and ', ['AI-native software engineering', 'strong'],
        '. I bring features from concept to release, with a focus on complex interfaces, architecture, and how the product feels to use.',
      ],
      'Coding agents are a central piece to how I deliver across the stack. I guide implementation from specs, review changes, and manually test behavior throughout development. I keep refining the UI/UX through each iteration, alongside the team\'s product and engineering decisions.',
    ),
    howIWork: aboutMeData.steps.map((step, index) => ({
      _type: 'workStep',
      _key: `step-${index}`,
      title: step.title,
      description: paragraphs(...step.paragraphs),
    })),
    workingWithOthers: paragraphs(
      'I’ve worked across teams, as part of feature teams, in pairs, and on projects I took from start to finish on my own. When I commit to a deadline, I keep people up to date and raise problems early while there’s still time to act.',
      'I pay attention to how a change fits the rest of the product, from how an interaction feels to whether the code follows the team’s conventions. When a bug comes up, I’m usually one of the first to jump in for a fix.',
      'I\'m used to hit the floor running when entering a new team or project. I can quickly understand a product, its codebase, and the team\'s conventions. I can also help others get up to speed, and I enjoy mentoring teammates and help however I can.',
      'People around me usually appreciate I always make time to help, review their work, and propose ideas to improve. I never impose my opinion, and I\'m usually there to listen when someone sees things differently.',
    ),
    experience: {
      heading: 'Experience',
      entries: aboutMeData.experience.map((entry, index) => ({
        _type: 'experienceEntry',
        _key: `experience-${index}`,
        title: entry.role,
        company: entry.company,
        ...(entry.specialty ? { specialty: entry.specialty } : {}),
        start: entry.start,
        end: entry.end,
        description: paragraphs(...(typeof entry.summary === 'string' ? [entry.summary] : entry.summary)),
      })),
    },
    engineeringExpertise: {
      domains: aboutMeData.expertise.map(({ key, title, description, technologies }) => ({
        _type: 'expertiseDomain',
        _key: key,
        title,
        description,
        technologies: technologies.map((name) => ({
          _type: 'selectedTool',
          _key: name.toLowerCase().replace(/[^a-z0-9]/g, '-'),
          name,
        })),
      })),
    },
    beyondTheStack: paragraphs(
      [
        'I hold a Bachelor in Computer Engineering from the\u00a0', ['University of Rome "La Sapienza"', 'strong'],
        ', but most of what shaped me came from shipping real products with real teams.',
      ],
      [
        'My coding journey started when I was still a teenager, wandering school corridors in search of books of ',
        ['Pascal', 'strong'], ' and ', ['BASIC', 'strong'], ', which sooner became of ', ['C++', 'strong'], ', ',
        ['JavaScript', 'strong'], ' and ', ['CSS', 'strong'],
        '. Reading about hacker news, experimenting with Linux and open source, writing software of every kind.',
      ],
      [
        'In my free time I like to stay active, practicing sports like tennis, padél, trail running, swimming or calisthenics. I also like taking care of my plants, playing board games with friends, or eating some delicious food (',
        ['Italian DNA, remember!', 'em'], ').',
      ],
      ['I\'m fluent in ', ['English', 'strong'], ', ', ['Spanish', 'strong'], ', and\u00a0', ['Italian', 'strong'], '.'],
    ),
  },
};
