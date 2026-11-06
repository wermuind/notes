import type { Config } from '@docusaurus/types';
import type { Options, ThemeConfig }  from '@docusaurus/preset-classic';
import { themes as prismThemes } from 'prism-react-renderer';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';


const config: Config = {
  title: 'Notes',
  favicon: 'img/favicon.ico',

  url: 'https://wermuind.github.io',
  baseUrl: '/notes',

  organizationName: 'wermuind', // GitHub username
  projectName: 'notes',         // GitHub repository name

  // Improve compatibility with the upcoming Docusaurus v4
  future: {v4: true, faster: true},

  i18n: {
    defaultLocale: 'ru',
    locales: ['ru'],
  },
  markdown: {
    format: 'detect',
    hooks: {onBrokenMarkdownLinks: 'throw', onBrokenMarkdownImages: 'throw'}
  },
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  onDuplicateRoutes: 'throw',

  presets: [
    [
      'classic',
      {
        docs: {
          path: 'notes',
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
        },
        theme: {
          customCss: ['./src/css/custom.css', './src/css/mdx.css'],
        },
        blog: false,
      } satisfies Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'Главная',
      logo: {src: 'img/logo.svg', alt: 'logo'},
      items: [
        {type: 'doc', docId: 'cpp/index', label: 'C++'},
        {type: 'doc', docId: 'js/index', label: 'JavaScript'},
        {label: 'GitHub', href: 'https://github.com/wermuind', position: 'right'},
      ],
    },
    prism: {
      defaultLanguage: 'text',
      additionalLanguages: ['json', 'bash', 'cmake'],
      theme: prismThemes.nightOwlLight,
      darkTheme: prismThemes.vsDark,
    },
  } satisfies ThemeConfig,

  stylesheets: [
    {
      href: 'https://cdn.jsdelivr.net/npm/katex@0.13.24/dist/katex.min.css',
      type: 'text/css',
      integrity: 'sha384-odtC+0UGzzFL/6PNoE8rX/SPcQDXBJ+uRepguP4QkPCm2LBxH3FA3y+fKSiJ+AmM',
      crossorigin: 'anonymous',
    },
  ],
};

export default config;
