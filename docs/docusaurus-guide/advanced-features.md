# Advanced Features

This guide covers advanced Docusaurus features including internationalization (i18n), versioning, search functionality, SEO optimization, and custom plugins.

## Internationalization (i18n)

Docusaurus has built-in support for multi-language websites.

### Configuration

Configure i18n in `docusaurus.config.ts`:

```typescript
const config = {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr', 'fa', 'zh-Hans'],
    localeConfigs: {
      en: {
        label: 'English',
        htmlLang: 'en-US',
      },
      fr: {
        label: 'Français',
        htmlLang: 'fr-FR',
      },
      fa: {
        label: 'فارسی',
        direction: 'rtl', // Right-to-left language
      },
      'zh-Hans': {
        label: '简体中文',
        htmlLang: 'zh-CN',
      },
    },
  },
};
```

### Translation Workflow

1. **Extract translatable content:**

```bash
yarn write-translations --locale fr
```

This creates `i18n/fr/code.json` with translatable strings:

```json
[
  {
    "key": "theme.common.docs.title",
    "value": "Docs"
  },
  {
    "key": "theme.common.title.home",
    "value": "Home page"
  }
]
```

2. **Translate the JSON file:**

```json
[
  {
    "key": "theme.common.docs.title",
    "value": "Documents"
  },
  {
    "key": "theme.common.title.home",
    "value": "Page d'accueil"
  }
]
```

3. **Translate Markdown files:**

Copy your Markdown files to the i18n folder:

```
i18n/fr/
├── docusaurus-theme-classic/
│   └── footer.json
├── docs/
│   ├── intro.md
│   └── tutorial-basics/
│       └── create-a-document.md
└── blog/
    └── 2019-05-28-first-blog-post.md
```

4. **Start the localized site:**

```bash
yarn start --locale fr
```

### Translate Configuration

Use `getTranslationFile` and `translateContent` lifecycle APIs in plugins to translate configuration files.

## Versioning

Docusaurus supports documentation versioning for different releases.

### Configuration

Configure versioning in the docs plugin:

```typescript
{
  docs: {
    path: 'docs',
    routeBasePath: 'docs',
    include: ['**/*.md', '**/*.mdx'],
    versions: {
      current: {
        label: 'Next',
        path: 'next',
        banner: 'unreleased',
      },
      '2.0': {
        label: '2.0.0',
        path: '2.0',
        banner: 'unmaintained',
      },
    },
    lastVersion: '2.0',
    onlyIncludeVersions: ['current', '2.0', '1.0'],
  }
}
```

### Version Management Commands

```bash
# Tag a new version
yarn docusaurus docs:version 1.0

# This creates:
# docs/version-1.0/
# i18n/<locale>/docusaurus-plugin-content-docs-version-1.0/
# versions.json
```

### Version Options

| Option | Description |
|--------|-------------|
| `current` | The next/unreleased version |
| `lastVersion` | The default version dropdown value |
| `onlyIncludeVersions` | Whitelist of versions to include |
| `versions` | Custom version metadata |

## Search

Docusaurus supports various search solutions:

### Algolia DocSearch

The easiest search solution:

```bash
npm install @docusaurus/theme-search-algolia
```

```typescript
const config = {
  themes: [
    [
      '@docusaurus/theme-search-algolia',
      {
        appId: 'YOUR_APP_ID',
        apiKey: 'YOUR_API_KEY',
        indexName: 'YOUR_INDEX_NAME',
        contextualSearch: true,
        searchParameters: {},
        searchPagePath: 'search',
      },
    ],
  ],
};
```

### Local Search

For self-hosted search:

```bash
npm install @easyops-cn/docusaurus-search-local
```

```typescript
const config = {
  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        indexDocs: true,
        indexBlog: true,
        indexPages: true,
        language: ['en', 'zh'],
        highlightSearchTermsOnTargetPage: true,
      },
    ],
  ],
};
```

### Custom Search

Swizzle the SearchBar component to implement custom search:

```bash
yarn swizzle @docusaurus/theme-classic SearchBar
```

## SEO Optimization

### Meta Tags

Add metadata in `docusaurus.config.ts`:

```typescript
const config = {
  themeConfig: {
    metadata: [
      {name: 'keywords', content: 'docusaurus, documentation, website'},
      {name: 'twitter:card', content: 'summary_large_image'},
      {name: 'twitter:image', content: 'img/docusaurus-social-card.jpg'},
      {property: 'og:type', content: 'website'},
      {property: 'og:title', content: 'My Site'},
      {property: 'og:image', content: 'img/docusaurus-social-card.jpg'},
    ],
  },
};
```

### Document-Level Metadata

Add metadata in front matter:

```markdown
---
title: My Page
description: My page description
image: https://.../image.png
keywords: ['keyword1', 'keyword2']
slug: /my-page
---
```

### Sitemap

Configure the sitemap plugin:

```typescript
{
  sitemap: {
    lastmod: 'date',
    changefreq: 'weekly',
    priority: 0.5,
    ignorePatterns: ['/tags/**'],
    filename: 'sitemap.xml',
  }
}
```

### Robots.txt

Create `static/robots.txt`:

```
User-agent: *
Allow: /

Sitemap: https://yourwebsite.com/sitemap.xml
```

## Custom Plugins

Create custom plugins to extend functionality:

### Plugin Structure

```typescript
// docusaurus-plugin-my-plugin/index.ts
import type {PluginOptions} from '@docusaurus/types';

export default function myPlugin(
  context: {
    siteDir: string;
    generatedFilesDir: string;
  },
  options: PluginOptions,
): Plugin {
  return {
    name: 'docusaurus-plugin-my-plugin',

    extendCli(cli): void {
      cli
        .command('my-command')
        .description('My custom command')
        .action(() => {
          console.log('Running my command');
        });
    },

    async loadContent(): Promise<any> {
      // Load data from external sources
      return {};
    },

    async contentLoaded({content, actions}): Promise<void> {
      const {addRoute, createData} = actions;

      // Create routes
      addRoute({
        path: '/my-route',
        component: '@site/src/components/MyComponent',
        modules: {},
        exact: true,
      });
    },

    injectHtmlTags(): {headTags: any[], preBodyTags: any[], postBodyTags: any[]} {
      return {
        headTags: [
          {
            tagName: 'link',
            attributes: {
              rel: 'preconnect',
              href: 'https://api.example.com',
            },
          },
        ],
        preBodyTags: [],
        postBodyTags: [],
      };
    },
  };
}
```

### Using the Plugin

```typescript
// docusaurus.config.ts
const config = {
  plugins: [
    require.resolve('./docusaurus-plugin-my-plugin'),
    [
      require.resolve('./docusaurus-plugin-my-plugin'),
      {option: 'value'},
    ],
  ],
};
```

## Client Modules

Add client-side code that runs on every page:

```typescript
// src/clientModules.ts
export function onRouteDidUpdate({location, previousLocation}): void {
  console.log('New route:', location.pathname);
}

export function onRouteUpdate({location, previousLocation}): void {
  // Track page view
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', 'page_view', {
      page_path: location.pathname,
    });
  }
}
```

```typescript
// docusaurus.config.ts
const config = {
  clientModules: [require.resolve('./src/clientModules.ts')],
};
```

## Progressive Web App (PWA)

Add PWA support:

```bash
npm install @docusaurus/plugin-pwa
```

```typescript
const config = {
  plugins: [
    [
      '@docusaurus/plugin-pwa',
      {
        debug: true,
        offlineModeActivationStrategies: [
          'appInstalled',
          'standalone',
          'queryString',
        ],
        pwaHead: [
          {
            tagName: 'link',
            rel: 'icon',
            href: '/img/logo.png',
          },
          {
            tagName: 'link',
            rel: 'manifest',
            href: '/manifest.json',
          },
          {
            tagName: 'meta',
            name: 'theme-color',
            content: 'rgb(37, 194, 160)',
          },
        ],
      },
    ],
  ],
};
```

## Environment Variables

Use environment variables in your config:

```typescript
const config = {
  title: process.env.SITE_TITLE || 'My Site',
  url: process.env.DEPLOY_URL || 'http://localhost:3000',
  baseUrl: process.env.BASE_URL || '/',
};
```

Create a `.env` file:

```
SITE_TITLE=My Custom Title
DEPLOY_URL=https://example.com
```

## Next Steps

- [Deployment](./deployment.md) - Deploy your Docusaurus site to production
