# Docusaurus Configuration

Docusaurus is configured through a single configuration file at the root of your site: `docusaurus.config.js` or `docusaurus.config.ts`.

## Basic Configuration

```javascript
// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'My Site',
  tagline: 'Dinosaurs are cool',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://your-docusaurus-site.example.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  baseUrl: '/',

  // GitHub pages deployment config
  organizationName: 'facebook',
  projectName: 'docusaurus',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internalization, you can use this field to set useful metadata
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },
};

export default config;
```

## Key Configuration Fields

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `title` | `string` | - | Title of your site |
| `tagline` | `string` | - | Tagline of your site |
| `url` | `string` | - | Production URL of your website |
| `baseUrl` | `string` | `/` | Base URL pathname for your site |
| `favicon` | `string` | - | Path to favicon image |
| `organizationName` | `string` | - | GitHub organization/user name |
| `projectName` | `string` | - | GitHub repository name |
| `onBrokenLinks` | `'throw' \| 'warn' \| 'ignore'` | `'throw'` | Behavior for broken links |
| `i18n` | `object` | `{ defaultLocale: 'en', locales: ['en'] }` | Internationalization settings |

## Presets Configuration

Docusaurus uses presets to bundle plugins and themes. The `@docusaurus/preset-classic` is the default preset:

```javascript
import type * as Preset from '@docusaurus/preset-classic';

const config = {
  presets: [
    [
      'classic',
      {
        // Debug defaults to true in dev, false in prod
        debug: undefined,
        // Will be passed to @docusaurus/theme-classic
        theme: {
          customCss: [require.resolve('./src/css/custom.css')],
        },
        // Will be passed to @docusaurus/plugin-content-docs
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/facebook/docusaurus/edit/main/website/',
        },
        // Will be passed to @docusaurus/plugin-content-blog
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
          },
        },
        // Will be passed to @docusaurus/plugin-content-pages
        pages: {},
        // Will be passed to @docusaurus/plugin-content-sitemap
        sitemap: {},
      } satisfies Preset.Options,
    ],
  ],
};
```

## Plugins Configuration

You can configure additional plugins or customize existing ones:

```javascript
const config = {
  plugins: [
    // Basic usage
    '@docusaurus/plugin-debug',

    // With options (Babel style)
    [
      '@docusaurus/plugin-sitemap',
      {
        changefreq: 'weekly',
        priority: 0.5,
      },
    ],

    // Multi-instance plugins with IDs
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'docs-1',
        path: 'docs-1',
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'docs-2',
        path: 'docs-2',
      },
    ],
  ],
};
```

## Theme Configuration

Theme configuration goes under `themeConfig`:

```javascript
import type * as Preset from '@docusaurus/preset-classic';

const config = {
  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',

    // Color mode configuration
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },

    // Metadata for SEO
    metadata: [
      {name: 'keywords', content: 'docusaurus, documentation, website'},
    ],

    // Announcement bar
    announcementBar: {
      id: 'announcement_bar',
      content: '⭐️ If you like Docusaurus, give it a star on GitHub!',
      backgroundColor: '#fafbfc',
      textColor: '#091E42',
      isCloseable: true,
    },
  } satisfies Preset.ThemeConfig,
};
```

## Docs Plugin Configuration

Configure the documentation plugin:

```javascript
{
  docs: {
    path: 'docs',
    routeBasePath: 'docs',
    include: ['**/*.md', '**/*.mdx'],
    exclude: ['**/_{_,.}{*,}*', '**/_*.{md,mdx}'],
    sidebarPath: './sidebars.ts',
    sidebarCollapsible: false,
    sidebarCollapsed: false,
    editUrl: 'https://github.com/facebook/docusaurus/edit/main/website/',
    editLocalizedFiles: false,
    breadcrumbs: true,
    showLastUpdateAuthor: false,
    showLastUpdateTime: false,
    versions: {
      current: {
        label: 'Next',
        path: 'next',
        banner: 'unreleased',
      },
    },
  }
}
```

## Blog Plugin Configuration

Configure the blog plugin:

```javascript
{
  blog: {
    path: 'blog',
    routeBasePath: 'blog',
    include: ['**/*.{md,mdx}'],
    exclude: ['**/_*.{md,mdx}'],
    sortPosts: 'descending',
    blogSidebarCount: 'ALL',
    blogSidebarTitle: 'All posts',
    showReadingTime: true,
    readingTime: ({content, frontMatter, defaultReadingTime}) =>
      defaultReadingTime({content, options: {wordsPerMinute: 300}}),
    feedOptions: {
      type: ['rss', 'atom'],
      title: 'Docusaurus Blog',
      description: 'Blog description',
      copyright: `Copyright © ${new Date().getFullYear()} Facebook`,
      xslt: true,
    },
  }
}
```

## Custom Configuration

### Static Directory

The `static` directory contains static assets that will be copied to the build output:

```
static/
├── img/
│   ├── logo.svg
│   └── favicon.ico
└── file.pdf
```

Files in this directory are served from the root URL:
- `/img/logo.svg`
- `/file.pdf`

### TypeScript Support

Docusaurus has first-class TypeScript support. Configure `tsconfig.json`:

```json
{
  "extends": "@docusaurus/tsconfig",
  "compilerOptions": {
    "baseUrl": "."
  }
}
```

## Future Flags

Enable upcoming Docusaurus features:

```javascript
const config = {
  future: {
    v4: true, // Improve compatibility with Docusaurus v4
  },
};
```

## Troubleshooting

### Broken Links

Configure how Docusaurus handles broken links:

```javascript
const config = {
  onBrokenLinks: 'throw',  // or 'warn', 'ignore'
  onBrokenMarkdownLinks: 'warn',
};
```

### Custom Configurations

You can use environment variables or custom logic:

```javascript
const config = {
  title: process.env.SITE_TITLE || 'My Site',
  url: process.env.DEPLOY_URL || 'http://localhost:3000',
};
```

## Next Steps

- [Creating Content](./creating-content.md) - Learn how to create documentation and pages
- [Navigation & Styling](./navigation-and-styling.md) - Configure navbar, footer, and themes
