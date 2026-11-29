# [dev.im-bot.com](https://dev.im-bot.com)

[![Deploy to GitHub Pages](https://github.com/ibotdotout/ibotdotout.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/ibotdotout/ibotdotout.github.io/actions/workflows/deploy.yml)

Personal tech blog powered by [Astro](https://astro.build/), [Pagefind](https://pagefind.app/), and [GitHub Pages](https://pages.github.com/).

## Stack & Features

- **Framework**: Astro (Content Collections, TypeScript, Shiki syntax highlighting)
- **Styling**: Minimal custom CSS with automatic/manual light & dark theme toggle
- **Search**: Static build-time full-text search via Pagefind (`/search/`)
- **Feeds & SEO**: RSS (`/feed.xml`), Sitemap (`/sitemap-index.xml`), Open Graph metadata
- **Reader UX**: Estimated reading time, collapsible Table of Contents, code block copy button, prev/next post navigation, and Disqus comments (`im-bot`)
- **CI/CD**: GitHub Actions (`.github/workflows/deploy.yml`) builds, runs offline internal link checks with Lychee, and deploys to GitHub Pages on push to `main`

## Project Structure

```text
├── .github/workflows/deploy.yml  # Build, link check, and GitHub Pages deploy
├── public/                       # Static assets & CNAME (dev.im-bot.com)
└── src/
    ├── components/               # Disqus, PostList
    ├── content/blog/             # Markdown posts (published at /:slug/)
    ├── layouts/                  # BaseLayout, PostLayout
    ├── pages/                    # Home, pagination, tags, search, RSS, 404
    ├── styles/global.css         # Custom CSS & light/dark theme variables
    └── utils/posts.ts            # Sorting, excerpt, and reading time helpers
```

## Authoring Posts

Create a Markdown file in `src/content/blog/<slug>.md` (the filename becomes the URL `https://dev.im-bot.com/<slug>/`):

```markdown
---
title: My Post Title
date: 2026-11-29
tags: [astro, web]
# Optional fields:
# updateDate: 2026-12-01
# excerpt: Short summary for post cards and meta description.
# thumbnail: /img/example.png
# comment: false
# draft: true
---

Intro paragraph shown in post previews.

<!-- more -->

Full post content...
```

- Posts with `draft: true` are visible in `npm run dev` and excluded from production builds (`npm run build`).

## Local Development

```bash
npm install
npm run dev
```

## Build & Preview

```bash
npm run build
npm run preview
```
