import type { ComponentProps } from 'react';
import { PortableText } from 'next-sanity';
import { isPageCopyLink, type PageRichText } from '@/data/pageCopy';
import Text from './Text';

type FormattedPageCopyProps = Readonly<{
  value?: PageRichText | null;
  paragraphClassName?: string;
  size?: ComponentProps<typeof Text>['size'];
}>;

export default function FormattedPageCopy({ value, paragraphClassName, size }: FormattedPageCopyProps) {
  return (
    <PortableText
      value={value ?? []}
      components={{
        block: {
          normal: ({ children }) => (
            <Text size={size} className={paragraphClassName}>{children}</Text>
          ),
        },
        marks: {
          link: ({ value: link, children }) => {
            if (!isPageCopyLink(link?.href)) {
              return <>{children}</>;
            }

            return <a className="text-accent-light underline underline-offset-4 dark:text-accent-dark" href={link.href}>{children}</a>;
          },
        },
      }}
    />
  );
}
