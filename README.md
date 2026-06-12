# [PROJECT_NAME]

[PROJECT_DESCRIPTION]

## Quick Start

### Prerequisites

- Node.js 20+
- pnpm 9+

### Install and run

```bash
pnpm install
pnpm dev
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

## Available Scripts

- `pnpm dev` — Start local dev server with live reload
- `pnpm build` — Build the static site to `_site/`
- `pnpm lint` — Check code with ESLint
- `pnpm lint:fix` — Fix linting issues automatically
- `pnpm clean` — Remove the `_site/` output directory

## Technology Stack

- **Eleventy** 3 — Static site generator
- **Nunjucks** — Template engine for reusable layouts and components
- **Markdown** — Content authoring
- **ESLint** — Code quality

## Project Structure

```
src/
├── _includes/       # Nunjucks components and macros
├── _layouts/        # Page layouts
├── posts/           # Blog post markdown files
├── pages/           # Standalone pages
├── assets/          # Images, fonts, etc.
├── css/             # Stylesheets
└── index.njk        # Homepage
```

## Writing Content

### Blog posts

Create a `.md` file in `src/posts/`:

```markdown
---
title: My First Post
date: 2026-06-11
tags:
  - blog
---

# My First Post

Your content here...
```

Posts are automatically sorted by date (newest first) and available in templates via the `posts` collection.

### Pages

Create `.njk`, `.md`, or `.html` files in `src/pages/` or `src/`:

```nunjucks
---
layout: layouts/base.njk
title: About
permalink: /about/
---

{% include 'components/header.njk' %}

<h1>{{ title }}</h1>

Your content...
```

## Nunjucks Components

Reusable components live in `src/_includes/`:

```nunjucks
{# src/_includes/components/card.njk #}
{% macro card(title, description) %}
  <div class="card">
    <h3>{{ title }}</h3>
    <p>{{ description }}</p>
  </div>
{% endmacro %}
```

Use in templates:

```nunjucks
{% import 'components/card.njk' as cards %}
{{ cards.card('My Title', 'Description') }}
```

## Building and Deploying

```bash
pnpm build
```

The static site outputs to `_site/`. Deploy this directory to your hosting (Cloudflare, Netlify, etc.).

See `.github/workflows/deploy.yml` for optional Cloudflare automated deployment.

## Documentation

See the extended documentation in [CLAUDE.md](./CLAUDE.md) for:
- Detailed architecture and project structure
- 11ty configuration options
- Development workflow
- Deployment information

## Contributing

When opening a pull request, use the PR template (automatically shown) and run the `sync-docs` skill to update documentation files before merging. See [.claude/SKILLS/sync-docs/SKILL.md](https://github.com/AdamJ/TimeTrackerPro/blob/main/.claude/SKILLS/sync-docs/SKILL.md) for details.

## License

MIT
