# Docusaurus Installation and Setup

Docusaurus is a static-site generator that helps you build beautiful documentation websites quickly. Instead of investing time in building a custom tech stack, you can focus on your content by writing Markdown files.

## Prerequisites

- **Node.js**: >= 20.0 (required)
- **Package manager**: yarn, npm, or pnpm

## Installation

### Initialize a New Site

The easiest way to create a new Docusaurus site is to use the interactive CLI wizard:

```bash
# Using npm
npm init docusaurus@latest [site-directory]

# Using yarn
yarn create docusaurus [site-directory]

# Using pnpm
pnpm create docusaurus [site-directory]
```

The CLI will:
1. Ask you a few questions about your site
2. Create a new Docusaurus project with the recommended folder structure
3. Install the necessary dependencies

### Manual Installation

If you prefer to set up Docusaurus manually:

```bash
# Create a new directory
mkdir my-website
cd my-website

# Initialize your project
npm init -y

# Install Docusaurus and required dependencies
npm install --save-exact @docusaurus/core@latest @docusaurus/preset-classic@latest react react-dom

# Install TypeScript support (optional but recommended)
npm install --save-dev @docusaurus/module-type-aliases @docusaurus/tsconfig @docusaurus/types typescript
```

## Project Structure

After installation, your project will have the following structure:

```
my-website/
├── docusaurus.config.ts      # Main configuration file
├── sidebars.ts               # Documentation sidebar structure
├── tsconfig.json             # TypeScript configuration
├── package.json              # Project dependencies
├── src/                      # Custom React components and pages
│   ├── components/           # Reusable components
│   ├── pages/                # Custom pages
│   └── css/                  # Global custom styles
├── docs/                     # Documentation content (Markdown/MDX)
├── blog/                     # Blog posts
└── static/                   # Static assets (images, favicon, etc.)
```

## Start the Development Server

Once installed, start the development server:

```bash
# Using npm
npm run start

# Using yarn
yarn start

# Using pnpm
pnpm start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

- Default URL: `http://localhost:3000`
- Hot reload enabled for instant feedback

## Build Your Site

To build your site for production:

```bash
# Using npm
npm run build

# Using yarn
yarn build

# Using pnpm
pnpm build
```

This command generates static content into the `build` directory that can be served using any static hosting service.

## Test Your Production Build Locally

Before deploying, you can test your production build locally:

```bash
# Using npm
npm run serve

# Using yarn
yarn serve

# Using pnpm
pnpm serve
```

## Common Development Commands

| Command | Description |
|---------|-------------|
| `yarn start` | Start local development server |
| `yarn build` | Build the site for production |
| `yarn serve` | Serve the built site locally |
| `yarn typecheck` | Run TypeScript type checking |
| `yarn clear` | Clear Docusaurus cache and build artifacts |
| `yarn swizzle` | Eject/swizzle theme components for customization |
| `yarn write-translations` | Extract translations for i18n |
| `yarn write-heading-ids` | Generate heading IDs for documents |

## Next Steps

After setting up your site:

1. [Configure your site](./configuration.md) - Learn about docusaurus.config settings
2. [Create content](./creating-content.md) - Add documentation and pages
3. [Customize navigation](./navigation-and-styling.md) - Set up navbar, footer, and sidebars
4. [Deploy your site](./deployment.md) - Publish to GitHub Pages or other platforms
