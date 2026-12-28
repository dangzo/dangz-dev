import ProfessionalTitle from '@/components/layout/ProfessionalTitle';
import { Heading } from '@/components/ui';
import FormattedPageCopy from '@/components/ui/FormattedPageCopy';
import type { PageRichText, PageTitle } from '@/data/pageCopy';
import IntroCTAs from './IntroCTAs';

export default function IntroTextAndCTAs({ professionalTitle, introduction }: Readonly<{
  professionalTitle: PageTitle;
  introduction: PageRichText;
}>) {
  return (
    <section className="mb-10 md:mb-14">
      <div className="max-w-3xl">
        <ProfessionalTitle className="mb-4" title={professionalTitle} />
        <Heading as="h1">Hi, I'm Daniele.</Heading>
        <FormattedPageCopy value={introduction} size="large" />
        <IntroCTAs />
      </div>
    </section>
  );
}
