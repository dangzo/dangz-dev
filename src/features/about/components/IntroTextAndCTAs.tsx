import { Heading, Text } from '@/components/ui';
import IntroCTAs from './IntroCTAs';

export default function IntroTextAndCTAs() {
  return (
    <section className="mx-auto mb-10 max-w-3xl md:mb-14">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-accent-light dark:text-accent-dark">
        Senior Product Engineer
      </p>
      <Heading as="h1">Hi, I’m Daniele.</Heading>
      <Text size="large">
        I’ve been building software since 2013, from freelance projects and full-stack roles to leading frontend work in Vue, React and TypeScript.
        Years of building interfaces taught me to look at every feature from the side of the people who use it.
      </Text>
      <Text size="large">
        These days I work full-stack with coding agents. I spend most of my time on product and UI/UX decisions, on keeping quality high, and on helping the rest of the team ship things users actually enjoy.
      </Text>
      <IntroCTAs />
    </section>
  );
}
