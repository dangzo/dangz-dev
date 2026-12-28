import { Heading } from '@/components/ui';
import FormattedPageCopy from '@/components/ui/FormattedPageCopy';
import type { WorkStep } from '@/data/pageCopy';
import AboutSectionLayout from './AboutSectionLayout';

export default function HowIWork({ steps }: Readonly<{ steps: readonly WorkStep[] }>) {
  return (
    <AboutSectionLayout heading="How I work" wide>
      <ol className="grid gap-5 lg:grid-cols-3 lg:gap-8">
        {steps.map(({ _key, title, description }) => (
          <li key={_key} className="border-l-2 border-primary-500 pl-4">
            <Heading as="h3">{title}</Heading>
            <FormattedPageCopy value={description} paragraphClassName="last:mb-0!" />
          </li>
        ))}
      </ol>
    </AboutSectionLayout>
  );
}
