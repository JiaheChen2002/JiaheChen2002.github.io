# Jiahe Chen — Homepage

Personal homepage of **Jiahe Chen**, built with [Astro 7](https://astro.build/) on the
[Astro AntfuStyle Theme](https://github.com/lin-stephanie/astro-antfustyle-theme), and
deployed to GitHub Pages by GitHub Actions.

**Live site:** https://jiahechen2002.github.io/

## What's on the site

| Route          | Source                                | What it shows                                    |
| -------------- | ------------------------------------- | ------------------------------------------------ |
| `/`            | `src/content/home/index.md`           | About, news, education, honors, contact links     |
| `/blog`        | `src/content/blog/*.{md,mdx}`         | Post list grouped by year                         |
| `/blog/<slug>` | same files                            | Post page with TOC, reading time, per-post OG     |
| `/publications`| `src/content/publications/data.json`  | Papers grouped by year, with venue and CCF badges |
| `/projects`    | `src/content/projects/data.json`      | Projects grouped by category                      |

Site identity (title, description, nav, social links, feature switches) lives in
`src/config.ts`. Content is plain JSON/Markdown, so updating the site never requires
touching layout code.

## Local development

```bash
pnpm install
pnpm dev        # http://localhost:4321
```

The build has **no network dependency**: fonts are self-hosted in `public/fonts/` and
OG images are rendered from the bundled `inter-400.ttf`, so `pnpm build` works offline
and in restricted networks.

```bash
pnpm check      # astro check (types + content schema)
pnpm lint       # eslint
pnpm build      # static build into dist/
pnpm preview    # preview the built site
```

## CI/CD

| Workflow                     | Trigger                        | Does                                                     |
| ---------------------------- | ------------------------------ | -------------------------------------------------------- |
| `.github/workflows/ci.yml`    | push / PR to `main`            | `pnpm check` → `pnpm lint` → `pnpm build` on Ubuntu, macOS, Windows |
| `.github/workflows/deploy.yml`| push to `main`, or manual run  | Builds on Ubuntu, uploads the Pages artifact, deploys to GitHub Pages |

Deployment requires **Settings → Pages → Source: GitHub Actions** to be enabled once.
No repository secrets are needed: the theme's GitHub/Bluesky/RSS loaders were removed,
so CI never talks to the GitHub API.

## Editing content

- **Blog posts** — drop a `.md`/`.mdx` file into `src/content/blog/`. The filename
  becomes the URL (`my-post.md` → `/blog/my-post/`). Frontmatter:

  ```yaml
  ---
  title: 'Post title'        # required, max 60 chars
  pubDate: 2026-11-28        # required
  description: 'One-liner shown in the list and meta tags'
  tags: [research, notes]    # optional
  draft: false               # true = hidden in production builds
  toc: true                  # false = no table of contents
  cover: ./cover.png         # optional cover image
  ---
  ```

  Drafts are visible in `pnpm dev` but excluded from production builds and RSS.
  `src/content/blog/hello-world.md` is a sample you can delete.

- **Publications** — add an object to `src/content/publications/data.json`:
  `id`, `title`, `authors`, `venue`, `year`, optional `kind`, `ccf`, `note`, `link`.
  Your own name (`Jiahe Chen`) is bolded automatically.
- **Projects** — add an object to `src/content/projects/data.json`:
  `id`, `link`, `desc`, `icon` (any [Iconify](https://icones.js.org/) name such as
  `i-ph-robot-duotone`), `category`.
- **About / news** — edit `src/content/home/index.md` (Markdown + a little HTML).

The previous Jekyll academic homepage is kept at
[JiaheChen2002/acad-homepage-legacy](https://github.com/JiaheChen2002/acad-homepage-legacy).

## Credits

Theme by [Stephanie Lin](https://github.com/lin-stephanie), design inspired by
[antfu.me](https://antfu.me/). Licensed under MIT (see `LICENSE`).
