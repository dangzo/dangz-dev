import { Heading, Text } from '@/components/ui';
import type { ExpertiseDomain, ExpertiseTechnology } from '@/data/pageCopy';
import { getLocalToolIcon } from '@/data/toolIcons';
import AboutSectionLayout from './AboutSectionLayout';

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
      <AboutSectionLayout heading="Engineering expertise" wide>
        <ul role="list" className="grid gap-3 sm:gap-4 md:auto-rows-[auto_1fr_auto] md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {domains.map(({ _key, title, description, technologies }) => (
            <li
              key={_key}
              className="flex min-w-0 flex-col gap-y-0 rounded-2xl border border-border-light bg-background-secondary-light p-4 shadow-card dark:shadow-none dark:border-border-dark/60 dark:bg-background-secondary-dark/40 md:row-span-3 md:grid md:grid-rows-subgrid md:p-5"
            >
              <Heading as="h3" className="mb-2! text-lg! md:text-xl!">{title}</Heading>
              <Text className="mb-0!">{description}</Text>
              {technologies && technologies.length > 0 && (
                <ul
                  role="list"
                  aria-label="Technologies"
                  className="mt-4 flex flex-wrap content-start gap-x-3.5 gap-y-1.5 md:min-h-13.5 lg:min-h-21 xl:min-h-13.5 font-body text-sm leading-5 text-secondary-light dark:text-secondary-dark"
                >
                  {technologies.map((technology) => {
                    const iconUrl = getTechnologyIconUrl(technology);

                    return (
                      <li key={technology._key} className="flex min-h-6 min-w-0 items-center gap-1.5">
                        {iconUrl && (
                          // eslint-disable-next-line @next/next/no-img-element -- Keep bundled and uploaded SVGs external.
                          <img
                            alt=""
                            src={iconUrl}
                            loading="lazy"
                            decoding="async"
                            width={16}
                            height={16}
                            className="size-4 shrink-0 object-contain opacity-65 grayscale dark:invert"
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
      </AboutSectionLayout>
    </>
  );
}
