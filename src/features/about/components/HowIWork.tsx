import { Heading, Text } from '@/components/ui';

const steps = [
  {
    title: 'Get the full picture',
    paragraphs: [
      'Before starting with implementation, I make sure to understand what we\'re building. I read the specs, talk with the relevant people, and plan the work with the team.',
      'When something doesn\'t look right, I reach out to the relevant stakeholders, or open the question to the whole team, in an agile way.',
    ],
  },
  {
    title: 'Build and refine',
    paragraphs: [
      'I guide coding agents through implementation across the stack, review their changes, and check the result against the specs.',
      'I usually work with multiple coding sessions in parallel, allowing me to have an high productivity.',
      'I test behavior and UI/UX during the whole development process, refining results along the way, make changes to the spec when necessary, and keep iterating.',
    ],
  },
  {
    title: 'Test and verify',
    paragraphs: [
      'Throughout development, I combine automated checks with manual testing, UI/UX testing and code review to verify the feature and catch regressions.',
      'If the tests pass but it still feels awkward to use, it isn\'t done yet.',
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
