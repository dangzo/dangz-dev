import { Heading, Text } from '@/components/ui';

const steps = [
  {
    title: 'Get the full picture',
    paragraphs: [
      'Before I write any code, I read the spec, talk it through in planning, and make sure I know who the feature is for and what they need from it.',
      'When something doesn’t add up, I ask the people who can answer it, or open the question to the whole team, while it’s still easy to change course.',
    ],
  },
  {
    title: 'Build and refine',
    paragraphs: [
      'I build it across the stack with coding agents and keep iterating until it works the way it should.',
      'Along the way I usually tweak details, fill in what the spec didn’t cover, and polish the rough edges.',
    ],
  },
  {
    title: 'Test and verify',
    paragraphs: [
      'Then I test it properly, review the code, and check that it does exactly what it was meant to do.',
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
