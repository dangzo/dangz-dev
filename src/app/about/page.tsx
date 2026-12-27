import type { Metadata } from 'next';
import { getAboutPageCopy, getGlobalPageCopy } from '@/api/pageCopy';
import {
  BeyondTheStack,
  Experience,
  HowIWork,
  IntroTextAndCTAs,
  LetsTalk,
  SelectedTools,
} from '@/features/about/components';

export const metadata: Metadata = {
  title: 'About',
  alternates: {
    canonical: '/about',
  },
};

export default async function AboutPage() {
  const [global, copy] = await Promise.all([getGlobalPageCopy(), getAboutPageCopy()]);
  const toolGroups = copy.selectedTools.groups.filter((group) => group.tools?.length);
  const sections = [
    { id: 'how-i-work', label: 'How I work', content: <HowIWork steps={copy.howIWork} /> },
    { id: 'journey', label: copy.experience.heading, content: <Experience {...copy.experience} /> },
    ...(toolGroups.length ? [{ id: 'tools', label: 'Selected tools', content: <SelectedTools groups={toolGroups} /> }] : []),
    { id: 'beyond', label: 'Beyond the stack', content: <BeyondTheStack description={copy.beyondTheStack} /> },
    { id: 'contact', label: 'Let’s talk', content: <LetsTalk /> },
  ];

  return (
    <article className="mx-auto max-w-6xl sm:py-4 md:py-12">
      <IntroTextAndCTAs professionalTitle={global.professionalTitle} introduction={copy.introduction} />

      <nav aria-label="About sections" className="mb-12 flex flex-wrap justify-center gap-x-6 gap-y-3 border-y border-border-light py-5 text-sm font-medium dark:border-border-dark">
        {sections.map(({ id, label }) => (
          <a key={id} href={`#${id}`} className="py-2 hover:text-accent-light dark:hover:text-accent-dark">
            {label}
          </a>
        ))}
      </nav>

      {sections.map(({ id, label, content }) => (
        <section key={id} id={id} aria-label={label} className="scroll-mt-8">
          {content}
        </section>
      ))}
    </article>
  );
}
