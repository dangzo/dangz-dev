import clsx from 'clsx';
import type { PageTitle } from '@/data/pageCopy';
import PageTitleLines from '@/components/ui/PageTitleLines';

export default function ProfessionalTitle({ className, title }: Readonly<{ className: string; title: PageTitle }>) {
  return (
    <p className={clsx('font-mono text-xs uppercase wrap-break-word tracking-[0.18em] text-accent-light dark:text-accent-dark', className)}>
      <PageTitleLines {...title} />
    </p>
  );
}
