import { Heading, Text } from '@/components/ui';
import IntroCTAs from './IntroCTAs';

export default function IntroTextAndCTAs() {
  return (
    <section className="mx-auto mb-10 max-w-3xl md:mb-14">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-accent-light dark:text-accent-dark">
        Senior Frontend Engineer · AI-native
      </p>
      <Heading as="h1">Hi, I'm Daniele.</Heading>
      <Text size="large">
        I've been building software since 2013, starting as a full-stack developer.
      </Text>
      <Text size="large">
        My deepest expertise is currently in <strong>frontend engineering</strong> and <strong>AI assisted development</strong>: complex interfaces, architecture, and a high sense of UI/UX and product vision that helps me bring features from concept to life, end-to-end.
      </Text>
      <Text size="large">
        Coding agents are a central piece to how I deliver across the stack. I guide implementation from specs, review changes, and manually test behavior throughout development. I keep refining the UI/UX through each iteration, alongside the team's product and engineering decisions.
      </Text>
      <IntroCTAs />
    </section>
  );
}
