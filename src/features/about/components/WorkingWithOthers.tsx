import FormattedPageCopy from '@/components/ui/FormattedPageCopy';
import type { PageRichText } from '@/data/pageCopy';
import AboutSection from './AboutSection';

export default function WorkingWithOthers({ description }: Readonly<{ description: PageRichText }>) {
  return (
    <AboutSection heading="Teamwork & Ownership">
      <FormattedPageCopy value={description} size="large" paragraphClassName="last:mb-0!" />
    </AboutSection>
  );
}
