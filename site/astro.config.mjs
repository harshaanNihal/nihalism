import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import { existsSync } from 'node:fs';
import { DAY, NIGHT } from './src/office/code-theme.mjs';

const REPO = 'https://github.com/harshaanNihal/nihalism';

// The order of the table in the README.
const PATTERNS = [
  'prompt-chaining', 'routing', 'parallelization', 'tool-use', 'react-loop',
  'plan-and-execute', 'orchestrator-workers', 'handoff', 'evaluator-optimizer', 'best-of-n',
  'rag', 'memory', 'guardrails', 'human-in-the-loop', 'retry-and-recovery',
];

// Two reference pages are made from files in the repo's root, so they exist only when the file does.
const fromRoot = (file, slug) => (existsSync(new URL(`../${file}`, import.meta.url)) ? [slug] : []);

export default defineConfig({
  site: 'https://harshaannihal.github.io',
  base: '/nihalism',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'nihalism',
      description: 'Agent patterns as commands for Claude Code, a guide that usually says none, and a builder and checker who remember.',
      social: [{ icon: 'github', label: 'GitHub', href: REPO }],
      head: [
        // Visit counting without cookies (public/analytics.js).
        { tag: 'script', attrs: { src: '/nihalism/analytics.js', defer: true } },
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://harshaannihal.github.io/nihalism/share.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1280' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '640' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Fifteen applied. None were needed. Fifteen drawn passport photos with a red stamp: Not needed.' } },
      ],
      // Starlight adds the page's path inside site/ to this.
      editLink: { baseUrl: `${REPO}/edit/main/site/` },
      customCss: ['./src/styles/tokens.css', './src/styles/office.css', './src/styles/tiles.css'],
      components: {
        Header: './src/components/Header.astro',
        PageTitle: './src/components/PageTitle.astro',
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
      },
      expressiveCode: {
        themes: [NIGHT, DAY],
        defaultProps: { frame: 'none', wrap: true },
        styleOverrides: {
          borderRadius: '0',
          borderColor: 'var(--office-rule)',
          codeFontFamily: 'var(--office-typewriter)',
          codeFontSize: '1rem',
          codeLineHeight: '1.5',
          frames: { shadowColor: 'transparent' },
        },
      },
      sidebar: [
        { label: 'Get started', items: ['start/install', 'start/first-five-minutes', 'start/do-i-need-a-pattern', 'commands/pick'] },
        {
          label: 'The fifteen patterns',
          items: [
            { slug: 'commands/patterns', label: 'All fifteen, explained', attrs: { 'data-overview': true } },
            ...PATTERNS.map((name) => `commands/${name}`),
          ],
        },
        {
          label: 'How it works',
          items: ['how/architecture', 'how/agents-and-sessions', 'how/stop-rules-and-proof', 'how/what-it-costs'],
        },
        { label: 'The crew', items: ['crew/your-first-crew', 'crew/hire-and-let-go', 'crew/next-to-squad', 'commands/crew'] },
        {
          label: 'Guides',
          items: [
            'guides/the-bug-that-keeps-coming-back',
            'guides/a-job-for-one-agent',
            'guides/a-job-for-several',
            'guides/patterns-in-your-app',
          ],
        },
        { label: 'Proof', items: ['proof/exam', 'proof/smaller-tests', 'proof/how-we-test', 'proof/limits'] },
        {
          label: 'Reference',
          items: [
            'reference/files',
            'reference/questions',
            ...fromRoot('CHANGELOG.md', 'reference/changelog'),
            ...fromRoot('CONTRIBUTING.md', 'reference/contributing'),
          ],
        },
      ],
    }),
  ],
});
