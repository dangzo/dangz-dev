import clsx from 'clsx';
import { Heading, Text } from '@/components/ui';
import type { ExperienceEntry } from '@/data/pageCopy';
import FormattedPageCopy from '@/components/ui/FormattedPageCopy';
import AboutSectionLayout from './AboutSectionLayout';
import ResumeDownloadButton from './ResumeDownloadButton';

const VISIBLE_ENTRIES = 4;

function ExperienceRows({ entries }: Readonly<{ entries: readonly ExperienceEntry[] }>) {
  return (
    <ol role="list" className="divide-y divide-border-light dark:divide-border-dark">
      {entries.map((item) => (
        <li
          key={item._key}
          className="py-5 first:pt-0 last:pb-0 sm:py-6 lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:content-start lg:gap-x-12"
        >
          <Heading
            as="h3"
            className={clsx('block! lg:col-start-2', item.specialty && 'mb-1!')}
          >
            {item.title}
          </Heading>
          {item.specialty && (
            <Text size="small" className="mb-3! font-medium md:text-base! lg:col-start-2">
              {item.specialty}
            </Text>
          )}
          {/* Follows the title in the DOM; from lg it is placed in the left column beside it. */}
          <div className="mb-3 lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:mb-0 lg:self-start">
            <p className="mb-1 font-heading text-xl font-semibold text-accent-light dark:text-primary-400 md:text-2xl">
              {item.company}
            </p>
            <Text
              size="x-small"
              className="mb-0! font-semibold tracking-wide uppercase text-accent-light dark:text-primary-300"
            >
              {item.start} - {item.end}
            </Text>
          </div>
          <div className="grid max-w-3xl gap-3 lg:col-start-2">
            <FormattedPageCopy value={item.description} paragraphClassName="mb-0!" />
          </div>
        </li>
      ))}
    </ol>
  );
}

function Experience({ heading, entries }: Readonly<{ heading: string; entries: readonly ExperienceEntry[] }>) {
  const recent = entries.slice(0, VISIBLE_ENTRIES);
  const earlier = entries.slice(VISIBLE_ENTRIES);

  return (
    <AboutSectionLayout heading={heading} action={<ResumeDownloadButton />} wide divider>
      <ExperienceRows entries={recent} />

      {earlier.length > 0 && (
        <details className="mt-5 border-t border-border-light dark:border-border-dark sm:mt-6">
          <summary className="cursor-pointer py-3 text-sm font-semibold text-accent-light dark:text-accent-dark">
            Earlier roles
          </summary>
          <div className="pt-3">
            <ExperienceRows entries={earlier} />
          </div>
        </details>
      )}
    </AboutSectionLayout>
  );
}

export default Experience;
