import FormattedPageCopy from '@/components/ui/FormattedPageCopy';
import type { PageRichText } from '@/data/pageCopy';
import AboutSectionLayout from './AboutSectionLayout';

export default function TeamworkAndOwnership({ description }: Readonly<{ description: PageRichText }>) {
  return (
    <AboutSectionLayout heading="Teamwork & Ownership">
      <FormattedPageCopy value={description} size="large" paragraphClassName="last:mb-0!" />
    </AboutSectionLayout>
  );
}
