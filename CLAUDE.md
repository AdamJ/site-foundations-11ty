# [PROJECT_NAME] — Technical Context

## Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Runtime** | Node.js | 20+ |
| **Package Manager** | pnpm | 9+ |
| **Static Site Generator** | Eleventy | 3.x |
| **Template Engine** | Nunjucks | — |
| **Linting** | ESLint | 9.x |
| **Formatting** | Prettier | 3.x |

## Critical Code Style

- **No semicolons** — enforced by Prettier
- **Single quotes** — for strings in JavaScript
- **100-char line width** — enforced by Prettier
- **2-space indentation** — not tabs
- **Nunjucks formatting** — lowercase tag names, consistent indentation

## Project Structure

```
[PROJECT_NAME]/
├── src/
│   ├── _includes/        # Nunjucks components and macros
│   ├── _layouts/         # Page layout templates
│   ├── posts/            # Blog post markdown files
│   ├── pages/            # Additional page content
│   ├── assets/           # Static assets (images, fonts)
│   ├── css/              # Stylesheets (passed through)
│   └── index.njk         # Homepage
├── .github/
│   ├── workflows/        # GitHub Actions
│   └── PULL_REQUEST_TEMPLATE.md
├── .eleventy.js          # 11ty configuration
├── .eslintrc.js          # ESLint configuration
├── .prettierrc            # Prettier configuration
├── package.json
├── pnpm-lock.yaml        # Dependency lock file (committed)
├── CHANGELOG.md          # Version history
├── CLAUDE.md             # This file
└── README.md             # User-facing documentation
```

## Key Files

| File | Purpose |
|------|---------|
| `.eleventy.js` | 11ty configuration (collections, filters, paths) |
| `src/index.njk` | Homepage |
| `src/_layouts/` | Base layouts for pages and posts |
| `src/_includes/` | Reusable components and macros |
| `.github/workflows/test.yml` | PR testing workflow (lint + build) |

## Collections

The `.eleventy.js` file defines collections that are available in templates:

- `posts` — All markdown files in `src/posts/`, sorted by date (newest first)

Example in template:

```nunjucks
{% for post in collections.posts %}
  <article>
    <h2>{{ post.data.title }}</h2>
    <time>{{ post.data.date | readableDate }}</time>
  </article>
{% endfor %}
```

## Filters

Custom Nunjucks filters available in templates:

- `readableDate` — Formats a date as "Month Day, Year" (e.g., "June 11, 2026")
- `htmlDateString` — Formats a date as ISO string for `<time>` attributes (e.g., "2026-06-11")

## Development Workflow

### Local setup
```bash
pnpm install
pnpm dev
```

The dev server watches all files in `src/` and rebuilds on changes.

### Before committing
```bash
pnpm lint:fix    # Auto-fix linting issues
pnpm build       # Full production build (checks for errors)
```

### Opening a PR
1. Create a feature branch
2. Make your changes (add posts, update templates, etc.)
3. Run `pnpm lint:fix && pnpm build` locally
4. Push and open a PR (template will auto-populate)
5. Once approved, merge

### Updating docs after merge
Use the `sync-docs` skill: https://github.com/AdamJ/TimeTrackerPro/blob/main/.claude/SKILLS/sync-docs/SKILL.md

## Build Output

Running `pnpm build` outputs a static site to `_site/`:

- All `.njk`, `.md`, and `.html` files are processed and rendered
- Static assets from `src/assets/` and `src/css/` are copied as-is
- No JavaScript bundling — output is pure HTML/CSS/assets

## Deployment

This project is configured for optional Cloudflare deployment. See `.github/workflows/deploy.yml` for setup instructions. By default, the workflow is commented out.

To deploy manually, copy the `_site/` directory to your hosting platform (Netlify, GitHub Pages, Cloudflare Pages, etc.).

## Nunjucks Patterns

### Macros for reusable components

```nunjucks
{# src/_includes/components/button.njk #}
{% macro button(text, url, variant='primary') %}
  <a href="{{ url }}" class="btn btn-{{ variant }}">{{ text }}</a>
{% endmacro %}
```

Use in templates:

```nunjucks
{% import 'components/button.njk' as buttons %}
{{ buttons.button('Read More', post.url) }}
```

### Loop through collections

```nunjucks
{% for post in collections.posts %}
  <article>
    <h2>
      <a href="{{ post.url }}">{{ post.data.title }}</a>
    </h2>
    <time datetime="{{ post.data.date | htmlDateString }}">
      {{ post.data.date | readableDate }}
    </time>
  </article>
{% endfor %}
```

### Conditional rendering

```nunjucks
{% if page.url == '/' %}
  <h1>Welcome home</h1>
{% else %}
  <h2>{{ title }}</h2>
{% endif %}
```

## Common Issues

**"Templates not updating on save"** — Restart `pnpm dev`. Sometimes watchers need a restart.

**"Collection not available in template"** — Make sure the collection is defined in `.eleventy.js` and check the spelling.

**"Markdown content not rendering"** — Verify the front matter YAML is valid and the file is in a watched directory.

**"Build fails with template error"** — Check `.eleventy.js` and make sure layouts/includes exist at the paths specified.

## Notes for Future Work

[Add project-specific notes here — known limitations, planned features, content strategy, etc.]
