# Deployment

This guide covers how to deploy your Docusaurus site to various platforms.

## Build Configuration

Before deploying, ensure your `docusaurus.config.ts` has the correct settings:

```typescript
const config = {
  url: 'https://your-docusaurus-site.example.com',
  baseUrl: '/',
  organizationName: 'your-org',
  projectName: 'your-project',
  trailingSlash: false,
};
```

### Important Notes

- `url`: The full URL to your site (no trailing slash)
- `baseUrl`: The path after the domain (use `/` for root, or `/project-name/` for GitHub Pages project sites)
- `trailingSlash`: Whether URLs should have a trailing slash

## GitHub Pages

### Deploy with SSH

Set up deployment script:

```bash
USE_SSH=true yarn deploy
```

### Deploy with HTTPS

Set up deployment script:

```bash
GIT_USER=<Your GitHub username> yarn deploy
```

### GitHub Actions Workflow

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

permissions:
  contents: write

jobs:
  test-deploy:
    if: github.event_name != 'push'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: yarn
      - name: Install dependencies
        run: yarn install --frozen-lockfile
      - name: Test build website
        run: yarn build

  deploy:
    if: github.event_name == 'push'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: yarn
      - name: Deploy to GitHub Pages
        run: |
          git config --global user.email "actions@github.com"
          git config --global user.name "gh-actions"
          yarn install --frozen-lockfile
          yarn deploy
```

### GitHub Actions with SSH

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

permissions:
  contents: write

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: yarn
      - uses: webfactory/ssh-agent@v0.5.0
        with:
          ssh-private-key: ${{ secrets.GH_PAGES_DEPLOY }}
      - name: Deploy to GitHub Pages
        env:
          USE_SSH: true
        run: |
          git config --global user.email "actions@github.com"
          git config --global user.name "gh-actions"
          yarn install --frozen-lockfile
          yarn deploy
```

## Netlify

### Netlify Configuration

Create `netlify.toml`:

```toml
[build]
  command = "yarn build"
  publish = "build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Deployment Steps

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Set build command: `yarn build`
4. Set publish directory: `build`
5. Deploy

## Vercel

### Vercel Configuration

Create `vercel.json`:

```json
{
  "buildCommand": "yarn build",
  "outputDirectory": "build",
  "framework": null
}
```

### Deployment Steps

1. Install Vercel CLI:

```bash
npm install -g vercel
```

2. Deploy:

```bash
vercel
```

3. For production:

```bash
vercel --prod
```

## Cloudflare Pages

### Deployment Steps

1. Push your code to GitHub
2. Connect your repository to Cloudflare Pages
3. Set build command: `yarn build`
4. Set build output directory: `build`
5. Set environment variables (if needed)
6. Deploy

## AWS S3 + CloudFront

### Deploy Script

Create a deployment script:

```bash
#!/bin/bash

# Build the site
yarn build

# Sync to S3
aws s3 sync build/ s3://your-bucket-name --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

## Docker

### Dockerfile

Create a `Dockerfile`:

```dockerfile
FROM node:20 AS builder
WORKDIR /app
COPY package*.json yarn.lock ./
RUN yarn install --frozen-lockfile
COPY . .
RUN yarn build

FROM nginx:alpine
COPY --from=builder /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Build and Run

```bash
docker build -t my-docusaurus-site .
docker run -p 8080:80 my-docusaurus-site
```

## Static Hosting

### Static.sh

```bash
npm install -g static-cli
static deploy --domain my-docusaurus-site.com
```

### Surge.sh

```bash
npm install -g surge
yarn build
surge build --domain my-docusaurus-site.surge.sh
```

## CI/CD Best Practices

### Environment Variables

Set these in your CI/CD platform:

| Variable | Description |
|----------|-------------|
| `DEPLOY_ID` | Unique deployment identifier |
| `GIT_USER` | Git username for deployment |
| `USE_SSH` | Use SSH for deployment |
| `DEPLOY_URL` | Deployment URL |

### Cache Dependencies

Most CI/CD platforms support caching:

```yaml
# GitHub Actions example
- uses: actions/setup-node@v4
  with:
    node-version: 20
    cache: yarn
```

### Parallel Builds

For large sites, use parallel builds:

```bash
yarn build --minify --bundle
```

## Pre-deployment Checklist

- [ ] Test build locally: `yarn build && yarn serve`
- [ ] Check for broken links: `onBrokenLinks: 'throw'`
- [ ] Verify `url` and `baseUrl` in config
- [ ] Test environment variables
- [ ] Check `trailingSlash` setting
- [ ] Verify sitemap generation
- [ ] Test search functionality
- [ ] Check mobile responsiveness

## Post-deployment

### Verify Deployment

1. Check site is accessible
2. Test navigation and links
3. Verify search works
4. Check analytics are tracking
5. Test on mobile devices

### Update DNS

If using a custom domain, update your DNS records:

```
A record: @ → YOUR_IP_ADDRESS
CNAME: www → your-docusaurus-site.example.com
```

## Troubleshooting

### Build Fails

```bash
# Clear cache and rebuild
yarn clear
yarn build
```

### 404 Errors

Check your `baseUrl` configuration:

```typescript
// For https://example.com/project/
baseUrl: '/project/'

// For https://example.com/
baseUrl: '/'
```

### Asset Not Found

Ensure assets are in the `static/` directory, not `src/`.

### Search Not Working

- Verify Algolia API credentials
- Check search configuration
- Ensure indices are built

## Next Steps

Now that your site is deployed:

1. Set up analytics (Google Analytics, Plausible, etc.)
2. Configure CDN caching
3. Set up automated backups
4. Monitor site performance
5. Set up error tracking (Sentry, etc.)
