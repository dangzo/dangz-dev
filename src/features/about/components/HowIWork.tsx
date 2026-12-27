import { Heading } from '@/components/ui';
import FormattedPageCopy from '@/components/ui/FormattedPageCopy';
import type { WorkStep } from '@/data/pageCopy';

export default function HowIWork({ steps }: Readonly<{ steps: readonly WorkStep[] }>) {
  return (
    <div className="mb-8 sm:mb-16 md:mb-20">
      <Heading as="h2">How I work</Heading>
      <ol className="grid gap-5 md:grid-cols-3 md:gap-8">
        {steps.map(({ _key, title, description }) => (
          <li key={_key} className="border-l-2 border-primary-500 pl-4">
            <Heading as="h3">{title}</Heading>
            <FormattedPageCopy value={description} paragraphClassName="last:mb-0!" />
          </li>
        ))}
      </ol>
    </div>
  );
}
