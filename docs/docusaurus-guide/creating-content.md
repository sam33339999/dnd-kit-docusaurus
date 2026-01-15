# Creating Content in Docusaurus

Docusaurus supports multiple content formats including Markdown, MDX, and React components. This guide covers how to create and manage content for your documentation site.

## Content Types

### Documentation Pages (.md, .mdx)

Documentation is stored in the `docs/` directory. Each file becomes a page on your site.

**Basic Markdown document:**

```markdown
---
id: intro
title: Introduction
description: Learn about Docusaurus
---

# Hello from Docusaurus

Are you ready to create the documentation site for your open source project?

## Features

- Easy to use
- Fast builds
- Great developer experience
```

### Blog Posts

Blog posts are stored in the `blog/` directory with date-based naming:

```
blog/
├── 2019-05-28-first-blog-post.md
├── 2019-05-29-long-blog-post.md
└── 2021-08-26-welcome/
    └── index.md
```

**Blog post example:**

```markdown
---
slug: first-blog-post
title: First Blog Post
authors:
  - name: Joel Marcey
    title: Co-creator of Docusaurus 1
    url: https://github.com/JoelMarcey
    image_url: https://github.com/JoelMarcey.png
  - name: Yangshun Tay
    title: Front End Engineer @ Facebook
    url: https://github.com/yangshun
    image_url: https://github.com/yangshun.png
tags: [hello, docusaurus-v2]
---

Welcome to this blog post!
```

### Custom Pages

Create custom React pages in `src/pages/`:

```tsx
// src/pages/index.tsx
import React from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

export default function Home(): JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title="Home" description="Description">
      <main>
        <h1>{siteConfig.title}</h1>
        <p>{siteConfig.tagline}</p>
      </main>
    </Layout>
  );
}
```

## Markdown Features

### Front Matter

Front matter is the top section of your Markdown file:

```markdown
---
id: doc-markdown          # Unique document ID
title: Markdown Features   # Document title
description: Docusaurus supports Markdown # Description for SEO
sidebar_label: Markdown   # Sidebar label (defaults to title)
sidebar_position: 2       # Position in sidebar
hide_title: false         # Hide the h1 header
custom_edit_url: https://... # Custom edit URL
keywords: ['markdown', 'docs'] # SEO keywords
image: https://...        # Social card image
---
```

### Headings

```markdown
# H1 - will show up on the table of contents
## H2 - will show up on the table of contents
### H3 - will show up on the table of contents
#### H4 - won't show up on the TOC by default
```

You can configure TOC heading levels in theme configuration:

```javascript
// docusaurus.config.ts
themeConfig: {
  tableOfContents: {
    minHeadingLevel: 2,
    maxHeadingLevel: 5,
  },
}
```

### Lists

```markdown
- Unordered list
  - Nested item
    - Deeply nested

1. Ordered list
2. Another item
   1. Nested ordered
   2. Item

- [ ] Task list
- [x] Completed task
```

### Code Blocks

```markdown
```javascript
console.log('Hello, Docusaurus!');
```

```javascript {1,4-5} showLineNumbers
const highlight = 'This line is highlighted';
const lines = 'These lines are highlighted too';
```
```

## MDX Features

MDX allows you to use JSX in your Markdown documents.

### Importing Components

```mdx
<!-- Import theme components -->
import TOCInline from '@theme/TOCInline';

<!-- Import external packages -->
import Button from '@mui/material/Button';

<!-- Import custom components -->
import BrowserWindow from '@site/src/components/BrowserWindow';

<!-- Use them in your MDX -->
<Button variant="contained">Click me</Button>
```

### Exporting React Components

```mdx
export const Highlight = ({children, color}) => (
  <span
    style={{
      backgroundColor: color,
      borderRadius: '2px',
      color: '#fff',
      padding: '0.2rem',
    }}>
    {children}
  </span>
);

<Highlight color="#25c2a0">Docusaurus green</Highlight> and
<Highlight color="#1877F2">Facebook blue</Highlight>
```

### Using Interactive Elements

```mdx
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="apple" label="Apple" default>
    This is an apple 🍎
  </TabItem>
  <TabItem value="orange" label="Orange">
    This is an orange 🍊
  </TabItem>
  <TabItem value="banana" label="Banana">
    This is a banana 🍌
  </TabItem>
</Tabs>
```

## React Components

### Creating Custom Components

Create reusable components in `src/components/`:

```tsx
// src/components/Highlight.tsx
import React from 'react';
import styles from './Highlight.module.css';

interface HighlightProps {
  color: string;
  children: React.ReactNode;
}

export default function Highlight({color, children}: HighlightProps) {
  return (
    <span style={{backgroundColor: color, padding: '0.2rem 0.4rem'}}>
      {children}
    </span>
  );
}
```

Use custom components in MDX:

```mdx
import Highlight from '@site/src/components/Highlight';

<Highlight color="#25c2a0">Highlighted text</Highlight>
```

### Client-Side Components

For components that need browser APIs or interactivity:

```tsx
// src/components/Greeting.tsx
import React, {useState, useEffect} from 'react';
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

export default function Greeting() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(ExecutionEnvironment.canUseDOM);
  }, []);

  if (!isClient) {
    return null;
  }

  return <div>Hello from the client side!</div>;
}
```

Or use the client modules directive:

```tsx
// src/components/InteractiveComponent.tsx
/**
 * @example
 * import InteractiveComponent from '@site/src/components/InteractiveComponent';
 */

import React, {useState} from 'react';

export default function InteractiveComponent() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```

## Built-in Components

Docusaurus provides several built-in components:

### Admonitions

```mdx
:::note

Some **content** with _Markdown_ syntax.

:::

:::tip

Some **content** with _Markdown_ syntax.

:::

:::important

Some **content** with _Markdown_ syntax.

:::

:::caution

Some **content** with _Markdown_ syntax.

:::

:::danger

Some **content** with _Markdown_ syntax.

:::
```

### Inline Code Highlighting

```mdx
`Button` component from `@mui/material/Button`
```

### Mermaid Diagrams

```mdx
```mermaid
graph TD;
    A-->B;
    A-->C;
    B-->D;
    C-->D;
```
```

## Images and Assets

### Images in Markdown

```markdown
![Alt text](/img/logo.svg)
```

### Images with Custom Size

```mdx
import Image from '@theme/IdealImage';

<Image img={require('/img/logo.svg')} height={200} width={200} />
```

### Static Assets

Place static assets in the `static/` directory:

```
static/
├── file.pdf
├── img/
│   └── logo.svg
└── video.mp4
```

Reference them from the root: `/file.pdf`

## Content Organization

### Document IDs and URLs

By default, a document's URL is determined by its file path:

| File path | Document ID | URL |
|-----------|-------------|-----|
| `docs/hello.md` | `hello` | `/docs/hello` |
| `docs/guides/hello.md` | `guides/hello` | `/docs/guides/hello` |

Override with front matter:

```markdown
---
id: my-custom-id
slug: /custom/url/path
---
```

### Categories

Organize docs into categories using `_category_.json`:

```json
{
  "label": "Tutorial",
  "position": 2,
  "link": {
    "type": "generated-index",
    "title": "Tutorial Overview",
    "description": "Learn how to use Docusaurus",
    "slug": "category/tutorial"
  },
  "collapsed": false
}
```

## Next Steps

- [Navigation & Styling](./navigation-and-styling.md) - Learn about navbar, footer, and sidebars
- [Advanced Features](./advanced-features.md) - Explore i18n, versioning, and search
