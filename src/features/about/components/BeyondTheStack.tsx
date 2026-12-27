import { Heading } from '@/components/ui';
import FormattedPageCopy from '@/components/ui/FormattedPageCopy';
import type { PageRichText } from '@/data/pageCopy';

export default function BeyondTheStack({ description }: Readonly<{ description: PageRichText }>) {
  return (
    <div className="mb-8 rounded-2xl border border-border-light/70 bg-background-secondary-light/50 p-6 dark:border-border-dark/60 dark:bg-background-secondary-dark/30 md:p-8">
      <Heading as="h2">Beyond the stack</Heading>
      <FormattedPageCopy value={description} paragraphClassName="mb-4 last:mb-6 last:mt-6" />
    </div>
  );
}
