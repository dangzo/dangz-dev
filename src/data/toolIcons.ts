const localToolIcons = [
  'aggrid', 'agile', 'aws', 'claude-code', 'codex', 'copilot', 'css3', 'cursor',
  'cypress', 'datadog', 'design-components', 'docker', 'figma', 'github', 'github-actions', 'graphql',
  'highcharts', 'html5', 'javascript', 'jest', 'jotai', 'lighthouse', 'materialui', 'mcp', 'netlify',
  'nextjs', 'nodejs', 'nuxtjs', 'openapi', 'pinia', 'playwright', 'postgresql', 'react-query', 'react',
  'redux', 'remix', 'rest', 'sass', 'sentry', 'storybook', 'swagger',
  'tailwindcss', 'testing-library', 'typescript', 'vercel', 'vite', 'vitest',
  'vscode', 'vue', 'vuetify', 'webpack', 'websocket', 'zustand',
] as const;

type LocalToolIcon = typeof localToolIcons[number];

const normalizeName = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '');

const iconAliases = new Map<string, LocalToolIcon>([
  ['css', 'css3'],
  ['githubcopilot', 'copilot'],
  ['html', 'html5'],
  ['mui', 'materialui'],
  ['nuxt', 'nuxtjs'],
  ['restopenapi', 'openapi'],
  ['tanstackquery', 'react-query'],
  ['visualstudiocode', 'vscode'],
]);

const iconsByName = new Map(localToolIcons.map((icon) => [normalizeName(icon), icon]));

export function getLocalToolIcon(name: string) {
  const key = normalizeName(name);

  return iconAliases.get(key) ?? iconsByName.get(key);
}
