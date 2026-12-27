import { professionalRole } from '../../../data/siteMetadata';

const skills = [
  {
    label: 'Product & UI',
    items: [
      { icon: 'typescript', label: 'TypeScript' },
      { icon: 'vue', label: 'Vue' },
      { icon: 'nuxtjs', label: 'Nuxt' },
      { icon: 'react', label: 'React' },
      { icon: 'nextjs', label: 'Next.js' },
      { icon: 'tailwindcss', label: 'Tailwind CSS' },
      { icon: 'figma', label: 'Figma' },
    ],
  },
  {
    label: 'Across the stack',
    items: [
      { icon: 'nodejs', label: 'Node.js' },
      { icon: 'graphql', label: 'GraphQL' },
      { icon: 'swagger', label: 'REST, OpenAPI' },
      { icon: 'docker', label: 'Docker' },
    ],
  },
  {
    label: 'Quality',
    items: [
      { icon: 'vitest', label: 'Vitest' },
      { icon: 'playwright', label: 'Playwright' },
      { icon: 'testing-library', label: 'Testing Library' },
      { icon: 'sentry', label: 'Sentry' },
    ],
  },
  {
    label: 'Coding agents',
    items: [
      { icon: 'claude-code', label: 'Claude Code' },
      { icon: 'codex', label: 'Codex' },
    ],
  },
] as const;

type ExperienceEntry = Readonly<{
  role: string;
  specialty?: string;
  company: string;
  start: string;
  end: string;
  summary: string | readonly string[];
}>;

const experience: readonly ExperienceEntry[] = [
  {
    role: professionalRole.title,
    specialty: professionalRole.specialty,
    company: 'Cycloid',
    start: 'Jul 2026',
    end: 'present',
    summary: [
      'I rejoined Cycloid to support its existing product and help build its next-generation platform. My role here involved product decisions, UI/UX, and full-stack feature delivery.',
      'I help define specs, engineer harness and context, and build reusable skills and guardrails. I coordinate parallel development, review implementations, test functionality and usability, and improve engineering processes and CI/CD performance.',
      'We work with Vue 3, Nuxt 4, TypeScript and Node.js in an AI-native environment, using Claude Code and Codex daily.',
    ],
  },
  {
    role: 'Independent Software Engineer',
    company: 'dangz.dev',
    start: 'Oct 2025',
    end: 'Jun 2026',
    summary: [
      'Between contracts, I started dangz.dev to share what I was learning from building web applications. I began with practical articles about frontend architecture and performance, drawing on projects I built, including this site.',
      'Over time, the blog grew to cover accessibility, full-stack development, and how coding agents are changing the way I build and review software.',
    ],
  },
  {
    role: 'Senior Frontend Engineer',
    company: 'Granular Energy',
    start: 'Apr 2023',
    end: 'Aug 2025',
    summary: 'I led the frontend work of multiple features end-to-end, from prototyping to release, including internal tooling and SSG work using Nuxt.js and Prismic. I also focused on improving developer experience through refactoring, testing strategies, codebase architecture, and mentorship.',
  },
  {
    role: 'Senior Frontend Developer',
    company: 'Cycloid',
    start: 'Aug 2019',
    end: 'Apr 2023',
    summary: 'This was a key chapter in my growth, as it\'s where I effectively started thinking and moving like a senior engineer. I shipped complex features, developing component-driven designs with Storybook and helping with codebase architecture. I also actively contributed to hiring, product management and onboarding.',
  },
  {
    role: 'Full-Stack Developer',
    company: 'Saavu',
    start: 'Nov 2018',
    end: 'Jul 2019',
    summary: 'Working in a small team where code quality mattered taught me speed, versatility and ownership. I built core modules across frontend and backend using different frameworks, TDD, clean code and architecture, and close collaboration with the CEO.',
  },
  {
    role: 'Full-Stack Developer',
    company: '33 Mile Radius',
    start: 'Dec 2015',
    end: 'Oct 2018',
    summary: 'I owned the full lifecycle of web and mobile products, from shipping new features to maintaining production systems and supporting marketing websites. I helped them build their main product - a hybrid mobile/desktop reviews generation app.',
  },
  {
    role: 'Earlier Roles',
    company: '(condensed)',
    start: '2013',
    end: '2015',
    summary: 'Freelancing sharpened my adaptability. I worked with different industries and stacks, delivering React frontends, full-stack features on Node.js, and custom WordPress work. I also developed a Microsoft PC game using TypeScript, C# and Unity 3D.',
  },
];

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
      'I usually work with multiple coding sessions in parallel, allowing me to have high productivity.',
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

const aboutMeData = {
  steps,
  skills,
  experience,
};

export default aboutMeData;
