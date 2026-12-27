import clsx from 'clsx';

export default function ProfessionalTitle({ className }: Readonly<{ className: string }>) {
  return (
    <p className={clsx('font-mono text-xs uppercase tracking-[0.18em] text-accent-light dark:text-accent-dark', className)}>
      Senior Software Engineer · AI-native
    </p>
  );
}
