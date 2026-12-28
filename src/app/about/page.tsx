import type { Metadata } from 'next';
import { getAboutPageCopy, getGlobalPageCopy } from '@/api/pageCopy';
import {
  BeyondTheStack,
  EngineeringExpertise,
  Experience,
  HowIWork,
  IntroTextAndCTAs,
  LetsTalk,
  TeamworkAndOwnership,
} from '@/features/about/components';

export const metadata: Metadata = {
  title: 'About',
  alternates: {
    canonical: '/about',
  },
};

export default async function AboutPage() {
  const [global, copy] = await Promise.all([getGlobalPageCopy(), getAboutPageCopy()]);
  const { domains } = copy.engineeringExpertise;
  const sections = [
    ...(domains.length
      ? [{
        id: 'engineering-expertise',
        label: 'Engineering expertise',
        content: <EngineeringExpertise domains={domains} />,
      }]
      : []),
    { id: 'journey', label: copy.experience.heading, content: <Experience {...copy.experience} /> },
    {
      id: 'teamwork-and-ownership',
      label: 'Teamwork & Ownership',
      content: <TeamworkAndOwnership description={copy.workingWithOthers} />,
    },
    { id: 'how-i-work', label: 'How I work', content: <HowIWork steps={copy.howIWork} /> },
    { id: 'beyond', label: 'Beyond the stack', content: <BeyondTheStack description={copy.beyondTheStack} /> },
    { id: 'contact', label: 'Let’s talk', content: <LetsTalk /> },
  ];

  const shortcutLinks = sections.map(({ id, label }) => (
    <a key={id} href={`#${id}`} className="py-2 hover:text-accent-light dark:hover:text-accent-dark">
      {label}
    </a>
  ));

  return (
    <article className="sm:py-4 md:py-12">
      <IntroTextAndCTAs professionalTitle={global.professionalTitle} introduction={copy.introduction} />

      <nav
        aria-label="About sections"
        className="mb-12 hidden flex-wrap gap-x-6 gap-y-2 border-y border-border-light py-3 text-sm font-medium dark:border-border-dark lg:flex"
      >
        {shortcutLinks}
      </nav>

      <details className="mb-8 border-y border-border-light text-sm font-medium dark:border-border-dark lg:hidden">
        <summary className="cursor-pointer py-3 text-main-light dark:text-main-dark">On this page</summary>
        <nav aria-label="About sections" className="grid pb-2 sm:grid-cols-2 sm:gap-x-6">
          {shortcutLinks}
        </nav>
      </details>

      {sections.map(({ id, label, content }) => (
        <section
          key={id}
          id={id}
          aria-label={label}
          tabIndex={-1}
          className="scroll-mt-8"
        >
          {content}
        </section>
      ))}
    </article>
  );
}
