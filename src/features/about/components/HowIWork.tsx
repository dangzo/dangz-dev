import { Heading, Text } from '@/components/ui';

const steps = [
  {
    title: 'Get the full picture',
    paragraphs: [
      'Before implementation, I read the spec, talk it through in planning, and make sure I know who the feature is for and what they need from it.',
      'When something doesn’t add up, I ask the people who can answer it, or open the question to the whole team, while it’s still easy to change course.',
    ],
  },
  {
    title: 'Build and refine',
    paragraphs: [
      'I steer coding agents through implementation across the stack, review their changes, and check the result against the spec.',
      'I test behavior as I go, fill in what the spec didn’t cover, and keep iterating on the UI/UX, from the overall flow to the interaction details.',
    ],
  },
  {
    title: 'Test and verify',
    paragraphs: [
      'Throughout development, I combine automated checks with manual testing and code review to verify the feature and catch regressions.',
      'If the tests pass but it still feels awkward to use, it isn’t done yet.',
    ],
  },
] as const;

export default function HowIWork() {
  return (
    <div className="mb-8 sm:mb-16 md:mb-20">
      <Heading as="h2">How I work</Heading>
      <ol className="grid gap-5 md:grid-cols-3 md:gap-8">
        {steps.map(({ title, paragraphs }) => (
          <li key={title} className="border-l-2 border-primary-500 pl-4">
            <Heading as="h3">{title}</Heading>
            {paragraphs.map((paragraph) => (
              <Text key={paragraph} className="last:mb-0!">{paragraph}</Text>
            ))}
          </li>
        ))}
      </ol>
    </div>
  );
}
