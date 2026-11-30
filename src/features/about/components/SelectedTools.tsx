import { Heading, Text } from '@/components/ui';
import aboutMeData from '@/features/about/data/aboutMeData';

export default function SelectedTools() {
  return (
    <div className="mb-8 sm:mb-16 md:mb-20">
      <Heading as="h2">Selected tools</Heading>

      <ul className="grid gap-2 sm:gap-4 md:grid-cols-2 md:gap-5">
        {aboutMeData.skills.map(({ label, items }) => (
          <li
            key={label}
            className="rounded-2xl border border-border-light/60 bg-background-secondary-light/70 p-3 dark:border-border-dark/60 dark:bg-background-secondary-dark/40 md:p-5"
          >
            <Heading as="h3" className="mb-4 text-lg! md:text-xl!">{label}</Heading>

            <ul className="grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-3">
              {items.map((tool) => (
                <li key={tool.icon} className="flex items-center gap-2 rounded-xl px-2 py-2 md:gap-3 md:px-3 md:py-3">
                  <span
                    aria-hidden="true"
                    className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white md:size-10 lg:size-12 dark:bg-neutral-100"
                  >
                    {/* Native img: keeps logos out of HTML/JS and uses browser lazy-load. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt=""
                      src={`/icons/${tool.icon}.svg`}
                      loading="lazy"
                      decoding="async"
                      width={48}
                      height={48}
                      className="size-[80%]"
                    />
                  </span>

                  <Text size="small" className="mb-0! font-medium text-main-light dark:text-main-dark">
                    {tool.label}
                  </Text>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
