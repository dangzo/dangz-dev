import clsx from 'clsx';
import { Heading, Text } from '@/components/ui';
import type { ExperienceEntry } from '@/data/pageCopy';
import FormattedPageCopy from '@/components/ui/FormattedPageCopy';
import ResumeDownloadButton from './ResumeDownloadButton';

function Experience({ heading, entries }: Readonly<{ heading: string; entries: readonly ExperienceEntry[] }>) {
  return (
    <div className="mb-8 sm:mb-16 md:mb-20">
      <Heading as="h2" className="mb-6 sm:mb-0!">
        {heading}
      </Heading>

      <div className="hidden sm:block mb-4 md:mb-5 text-end">
        <ResumeDownloadButton />
      </div>

      <div className="space-y-2 sm:space-y-4">
        {entries.map((item) => (
          <div
            key={item._key}
            className="rounded-xl border border-border-light/60 dark:border-border-dark/60 p-4 md:p-5"
          >
            <Heading
              as="h3"
              className={clsx('flex-col! items-start! sm:flex-row! sm:items-center!', item.specialty && 'mb-1! gap-y-0.5')}
            >
              <span className="block sm:inline">{item.title}</span>
              <span className="hidden sm:inline">&nbsp;·&nbsp;</span>
              <span className="block sm:inline text-primary-600 dark:text-primary-400">{item.company}</span>
            </Heading>
            {item.specialty && (
              <Text size="small" className="mb-3! font-medium md:text-base!">
                {item.specialty}
              </Text>
            )}
            <Text
              size="x-small"
              className="font-semibold text-primary-500 dark:text-primary-300 mb-3 uppercase tracking-wide"
            >
              {item.start} - {item.end}
            </Text>
            <div className="grid gap-3">
              <FormattedPageCopy value={item.description} paragraphClassName="mb-0!" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Experience;
