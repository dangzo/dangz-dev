import { Heading, Text } from '@/components/ui';
import IntroCTAs from './IntroCTAs';

export default function IntroTextAndCTAs() {
  return (
    <section className="mx-auto mb-10 max-w-3xl md:mb-14">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-accent-light dark:text-accent-dark">
        Senior Frontend Engineer · AI-native
      </p>
      <Heading as="h1">Hi, I’m Daniele.</Heading>
      <Text size="large">
        I’ve been building software since 2013. My deepest expertise is in frontend engineering: complex interfaces, architecture, and the details that make a product easier to use.
        I bring years of experience with Vue, React and TypeScript, and I’m open to learning other stacks as the product requires.
      </Text>
      <Text size="large">
        At Cycloid, I work as a Senior Product Engineer. Coding agents are central to how I deliver across the stack: I guide implementation from specs, review changes, and manually test behavior throughout development. I keep refining the UI/UX through each iteration, alongside the team’s product and engineering decisions.
      </Text>
      <IntroCTAs />
    </section>
  );
}
