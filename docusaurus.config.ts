import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: '@dnd-kit – Documentation',
  tagline: 'A lightweight, modular, performant, accessible and extensible drag & drop toolkit for React.',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://docs.dndkit.com',
  baseUrl: '/',

  organizationName: 'clauderic',
  projectName: 'dnd-kit',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: ({versionDocsDirPath, docPath}) => {
            return `https://github.com/clauderic/dnd-kit/edit/main/docs/${docPath}`;
          },
          breadcrumbs: true,
          showLastUpdateAuthor: false,
          showLastUpdateTime: false,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',

    // 主題切換器 - 支援亮色/暗色/系統預設
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },

    // 搜索配置 (Algolia DocSearch 或 Local Search)
    algolia: {
      appId: 'YOUR_APP_ID',
      apiKey: 'YOUR_API_KEY',
      indexName: 'dndkit',
      contextualSearch: true,
      searchParameters: {},
      searchPagePath: 'search',
    },

    announcementBar: {
      id: 'announcement',
      content: '⭐️ If you like @dnd-kit, give it a star on GitHub!',
      backgroundColor: '#fafbfc',
      textColor: '#091E42',
      isCloseable: true,
    },

    navbar: {
      title: '@dnd-kit',
      logo: {
        alt: 'dnd-kit Logo',
        src: 'img/logo.svg',
      },
      items: [
        // 外部連結 - Examples
        {
          href: 'https://examples.dndkit.com',
          label: 'Examples',
          position: 'left',
        },
        // 外部連結 - Experimental
        {
          href: 'https://next.dndkit.com',
          label: 'Experimental',
          position: 'left',
        },
        // 外部連結 - Community
        {
          href: 'https://dnd-kit.slack.com/',
          label: 'Community',
          position: 'left',
        },
        // 外部連結 - GitHub
        {
          href: 'https://github.com/clauderic/dnd-kit',
          label: 'GitHub',
          position: 'right',
          className: 'header-github-link',
          'aria-label': 'GitHub repository',
        },
      ],
      hideOnScroll: false,
    },

    footer: {
      style: 'dark',
      links: [
        {
          title: 'Resources',
          items: [
            {
              label: 'Examples',
              href: 'https://examples.dndkit.com',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/clauderic/dnd-kit',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Slack',
              href: 'https://dnd-kit.slack.com/',
            },
            {
              label: 'Stack Overflow',
              href: 'https://stackoverflow.com/questions/tagged/dnd-kit',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'Twitter',
              href: 'https://twitter.com/clauderic',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Clément Dnnd. Built with Docusaurus.`,
    },

    // 程式碼高亮主題
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['typescript', 'tsx', 'javascript', 'jsx'],
    },

    // 目錄配置
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
