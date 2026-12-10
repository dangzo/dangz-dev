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

const experience = [
  {
    role: 'Senior Product Engineer',
    company: 'Cycloid',
    period: 'Jul 2026 - present',
    summary: 'I rejoined Cycloid to help the team on the current product and build its next-generation platform. On the current product, I deliver features and fixes for enterprise customers across frontend and backend, in a domain I know well. On the new platform, I steer coding agents from specs through implementation, own features end to end, and help shape product and UI/UX decisions. I review changes, manually test behavior, and keep refining the experience throughout development. We work on a Vue 3, Nuxt 4, TypeScript and Node.js stack, using Claude Code and Codex every day.',
  },
  {
    role: 'Independent Software Engineer',
    company: 'dangz.dev',
    period: 'Oct 2025 - Jun 2026',
    summary: 'Between contracts, I built complex React and Next.js applications to deepen my expertise in the modern React ecosystem, including the App Router, headless CMS integrations and modern state/data patterns. I also started this blog to write about frontend architecture and scalable UI engineering, and sharpened my AI-assisted development workflow with Claude Code and Cursor. My technical writing continues alongside my work at Cycloid.',
  },
  {
    role: 'Senior Frontend Engineer',
    company: 'Granular Energy',
    period: 'Apr 2023 - Aug 2025',
    summary: 'I led the frontend work of multiple features end-to-end, from prototyping to release, including internal tooling and SSG work using Nuxt.js and Prismic. I also focused on improving developer experience through refactoring, testing strategies, codebase architecture, and mentorship.',
  },
  {
    role: 'Senior Frontend Developer',
    company: 'Cycloid',
    period: 'Aug 2019 - Apr 2023',
    summary: 'This was a key chapter in my growth, as it\'s where I effectively started thinking and moving like a senior engineer. I shipped complex features, developing component-driven designs with Storybook and helping with codebase architecture. I also actively contributed to hiring, product management and onboarding.',
  },
  {
    role: 'Full-Stack Developer',
    company: 'Saavu',
    period: 'Nov 2018 - Jul 2019',
    summary: 'Working in a small team where code quality mattered taught me speed, versatility and ownership. I built core modules across frontend and backend using different frameworks, TDD, clean code and architecture, and close collaboration with the CEO.',
  },
  {
    role: 'Full-Stack Developer',
    company: '33 Mile Radius',
    period: 'Dec 2015 - Oct 2018',
    summary: 'I owned the full lifecycle of web and mobile products, from shipping new features to maintaining production systems and supporting marketing websites. I helped them build their main product - a hybrid mobile/desktop reviews generation app.',
  },
  {
    role: 'Earlier Roles',
    company: '(condensed)',
    period: '2013 - 2015',
    summary: 'Freelancing sharpened my adaptability. I worked with different industries and stacks, delivering React frontends, full-stack features on Node.js, and custom WordPress work. I also developed a Microsoft PC game using TypeScript, C# and Unity 3D.',
  },
];

const aboutMeData = {
  skills,
  experience,
};

export default aboutMeData;
