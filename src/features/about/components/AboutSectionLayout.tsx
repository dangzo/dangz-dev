import clsx from 'clsx';
import { Heading } from '@/components/ui';

type AboutSectionLayoutProps = Readonly<{
  heading: string;
  action?: React.ReactNode;
  // Puts the heading above full-width content instead of in the left column.
  wide?: boolean;
  // Adds a rule under the heading row, for content that is a ruled list.
  divider?: boolean;
  children: React.ReactNode;
}>;

export default function AboutSectionLayout({ heading, action, wide = false, divider = false, children }: AboutSectionLayoutProps) {
  return (
    <div
      className={clsx(
        'mb-10 sm:mb-16 md:mb-20',
        !wide && 'lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start lg:gap-12',
      )}
    >
      <div className={clsx('mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3', !wide && 'lg:mb-0', divider && 'border-b border-border-light pb-5 dark:border-border-dark')}>
        <Heading as="h2" className="mb-0! text-balance">{heading}</Heading>
        {action}
      </div>

      {wide ? children : <div className="max-w-3xl">{children}</div>}
    </div>
  );
}
