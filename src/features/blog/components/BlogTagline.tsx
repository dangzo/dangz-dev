import { Text } from '@/components/ui';

export default function BlogTagline({ description }: Readonly<{ description?: string }>) {
  return (
    <Text className="max-w-2xl">
      {description ?? 'Field notes on frontend engineering, full-stack delivery, and working with coding agents.'}
    </Text>
  );
}
