import type { Metadata } from 'next';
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

const sections = [
  { id: 'how-i-work', label: 'How I work', component: HowIWork },
  { id: 'journey', label: 'Experience', component: Experience },
  { id: 'tools', label: 'Selected tools', component: SelectedTools },
  { id: 'beyond', label: 'Beyond the stack', component: BeyondTheStack },
  { id: 'contact', label: 'Let’s talk', component: LetsTalk },
] as const;

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-6xl sm:py-4 md:py-12">
      <IntroTextAndCTAs />

      <nav aria-label="About sections" className="mb-12 flex flex-wrap justify-center gap-x-6 gap-y-3 border-y border-border-light py-5 text-sm font-medium dark:border-border-dark">
        {sections.map(({ id, label }) => (
          <a key={id} href={`#${id}`} className="py-2 hover:text-accent-light dark:hover:text-accent-dark">
            {label}
          </a>
        ))}
      </nav>

      {sections.map(({ id, label, component: Section }) => (
        <section key={id} id={id} aria-label={label} className="scroll-mt-8">
          <Section />
        </section>
      ))}
    </article>
  );
}
