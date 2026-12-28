import FormattedPageCopy from '@/components/ui/FormattedPageCopy';
import type { PageRichText } from '@/data/pageCopy';
import AboutSectionLayout from './AboutSectionLayout';

export default function BeyondTheStack({ description }: Readonly<{ description: PageRichText }>) {
  return (
    <AboutSectionLayout heading="Beyond the stack">
      <FormattedPageCopy value={description} size="large" paragraphClassName="last:mb-0!" />
    </AboutSectionLayout>
  );
}
