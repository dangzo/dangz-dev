import clsx from 'clsx';
import { Heading, Text } from '@/components/ui';
import aboutMeData from '@/features/about/data/aboutMeData';
import ResumeDownloadButton from './ResumeDownloadButton';

const { experience } = aboutMeData;

function Experience() {
  return (
    <div className="mb-8 sm:mb-16 md:mb-20">
      <Heading as="h2" className="mb-6 sm:mb-0!">
        Experience
      </Heading>

      <div className="hidden sm:block mb-4 md:mb-5 text-end">
        <ResumeDownloadButton />
      </div>

      <div className="space-y-2 sm:space-y-4">
        {experience.map((item) => (
          <div
            key={`${item.company}-${item.period}`}
            className="rounded-xl border border-border-light/60 dark:border-border-dark/60 p-4 md:p-5"
          >
            <Heading
              as="h3"
              className={clsx('flex-col! items-start! sm:flex-row! sm:items-center!', item.specialty && 'mb-1! gap-y-0.5')}
            >
              <span className="block sm:inline">{item.role}</span>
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
              {item.period}
            </Text>
            {typeof item.summary === 'string'
              ? <Text className="mb-0">{item.summary}</Text>
              : (
                <div className="grid gap-3">
                  {item.summary.map((paragraph) => (
                    <Text key={paragraph} className="mb-0!">
                      {paragraph}
                    </Text>
                  ))}
                </div>
              )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Experience;
