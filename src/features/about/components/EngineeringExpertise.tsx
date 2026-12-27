import { Heading, Text } from '@/components/ui';
import type { ExpertiseDomain, ExpertiseTechnology } from '@/data/pageCopy';
import { getLocalToolIcon } from '@/data/toolIcons';
import AboutSection from './AboutSection';

function getTechnologyIconUrl(technology: ExpertiseTechnology) {
  if (technology.iconUrl?.startsWith('https://cdn.sanity.io/images/')) {
    return technology.iconUrl;
  }

  const localIcon = getLocalToolIcon(technology.name);

  return localIcon ? `/icons/${localIcon}.svg` : undefined;
}

export default function EngineeringExpertise({ domains }: Readonly<{ domains: readonly ExpertiseDomain[] }>) {
  return (
    <>
      <span id="tools" aria-hidden="true" className="block scroll-mt-8" />
      <AboutSection heading="Engineering expertise" wide>
        <ul role="list" className="grid gap-3 sm:gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {domains.map(({ _key, title, description, technologies }) => (
            <li
              key={_key}
              className="flex min-w-0 flex-col rounded-2xl border border-border-light/60 bg-background-secondary-light/70 p-4 dark:border-border-dark/60 dark:bg-background-secondary-dark/40 md:p-5"
            >
              <Heading as="h3" className="mb-2! text-lg! md:text-xl!">{title}</Heading>
              <Text className="mb-0!">{description}</Text>
              {technologies && technologies.length > 0 && (
                <ul
                  role="list"
                  aria-label="Technologies"
                  className="mt-auto flex flex-wrap gap-x-3 gap-y-1.5 pt-4 font-body text-sm leading-5 text-secondary-light dark:text-secondary-dark"
                >
                  {technologies.map((technology) => {
                    const iconUrl = getTechnologyIconUrl(technology);

                    return (
                      <li key={technology._key} className="flex min-w-0 items-center gap-1.5">
                        {iconUrl && (
                          // eslint-disable-next-line @next/next/no-img-element -- Keep bundled and uploaded SVGs external.
                          <img
                            alt=""
                            src={iconUrl}
                            loading="lazy"
                            decoding="async"
                            width={16}
                            height={16}
                            className="size-4 shrink-0 rounded-sm bg-white object-contain"
                          />
                        )}
                        <span className="wrap-anywhere">{technology.name}</span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </AboutSection>
    </>
  );
}
