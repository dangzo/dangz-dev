import FormattedPageCopy from '@/components/ui/FormattedPageCopy';
import type { PageRichText } from '@/data/pageCopy';
import AboutSection from './AboutSection';

export default function BeyondTheStack({ description }: Readonly<{ description: PageRichText }>) {
  return (
    <AboutSection heading="Beyond the stack">
      <FormattedPageCopy value={description} size="large" paragraphClassName="last:mb-0!" />
    </AboutSection>
  );
}
