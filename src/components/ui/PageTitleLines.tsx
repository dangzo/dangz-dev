import type { PageTitle } from '@/data/pageCopy';

export default function PageTitleLines({ line1, line2 }: PageTitle) {
  return (
    <>
      {line1}
      {line2 && <><br />{' '}{line2}</>}
    </>
  );
}
