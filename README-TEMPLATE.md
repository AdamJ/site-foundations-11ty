# Site Foundations — Eleventy Edition

Lean, battle-tested template for Brimfield Labs static sites and portfolios. ESLint, Prettier, GitHub Actions, and a clean Nunjucks + Markdown structure.

## What's Inside

**Config & tooling:**
- ESLint (linting JavaScript and Nunjucks)
- Prettier (consistent formatting)
- Eleventy 3 (fast static site generation)
- Nunjucks (reusable template components)

**GitHub Actions:**
- `test.yml` — Lint + build on every PR. Catches issues before merge.
- `deploy.yml` — Optional Cloudflare deployment (commented out by default)

**Documentation:**
- `README.md` template — What the site is, how to run it
- `CLAUDE.md` template — Tech stack, 11ty config, development workflow
- `CHANGELOG.md` template — Tracked by PR using the sync-docs skill
- `.github/PULL_REQUEST_TEMPLATE.md` — Guides contributors

**Project structure:**
- `src/_layouts/` — Base and post layouts
- `src/_includes/` — Reusable Nunjucks components
- `src/posts/` — Blog post markdown files (automatically collected)
- `src/pages/` — Standalone pages
- `src/css/` — Stylesheets
- `src/assets/` — Images, fonts, static files

**Build metadata:**
- `BUILD_METADATA.json` — Tracks commit hash + timestamp for versioning

## Getting Started

### Use as a template

```bash
# Clone the template
git clone https://github.com/AdamJ/site-foundations-11ty.git [project-name]
cd [project-name]

# Install and run
pnpm install
pnpm dev
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

Then replace `[PROJECT_NAME]` and `[PROJECT_DESCRIPTION]` placeholders in:
- `README.md`
- `CLAUDE.md`
- `CHANGELOG.md`
- `package.json`
- `src/index.njk`

### Deploy to Cloudflare (optional)

See `.github/workflows/deploy.yml` for setup instructions. Uncomment when needed.

## Philosophy

**Do less, more intentionally.** This template includes only what actually helps:

- PR testing catches real issues during build
- Config is standard, not magical
- Templates are reusable (Nunjucks macros)
- Workflows don't get in the way
- Collections and filters make blog logic simple

## Documentation workflow

After completing significant work, run the `sync-docs` skill to update docs:

```bash
# Claude Code with the sync-docs skill
# https://github.com/AdamJ/TimeTrackerPro/blob/main/.claude/SKILLS/sync-docs/SKILL.md
```

It'll update README, CLAUDE.md, and CHANGELOG based on your actual changes.

## Scripts reference

```bash
pnpm dev           # Start dev server with live reload
pnpm build         # Build static site to _site/
pnpm lint          # Check code with ESLint
pnpm lint:fix      # Fix linting issues
pnpm clean         # Remove _site/ directory
```

## Versioning

No semver. Track the "latest" using:
- Commit hash (first 7 chars) visible in footer or metadata
- Build timestamp from `BUILD_METADATA.json`
- Check `CHANGELOG.md` for what changed in each merge

## License

MIT
