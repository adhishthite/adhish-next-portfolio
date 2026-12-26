# Repository Guidelines

## Project Structure & Module Organization

- `src/app`: Next.js App Router (routes, `layout.tsx`, `page.tsx`, global CSS).
- `src/components`: Shared components (site header/footer, MDX renderers, mermaid, theme toggle).
- `src/components/home`: Homepage sections and `home-motion.tsx`, which attaches the motion to them. `src/components/blog`: blog index/post pieces (TOC, reading progress, prev/next).
- `src/lib`: Utilities (`utils.ts`, `og.ts`, colour and date helpers, remark/rehype plugins). `src/lib/motion`: hero drawing and scroll motion.
- `src/data`: Typed content feeds (`blog.ts`, `resume.tsx`, `medium.ts` for off-site Medium posts).
- `content`: MDX posts/articles.
- `public`: Static assets (images, icons).
- Config: `src/app/tokens.css` (colour tokens), `src/app/globals.css` (Tailwind v4 theme, CSS-first), `postcss.config.mjs`, `biome.json`, `next.config.mjs`, `pnpm-workspace.yaml`, `Makefile`.

## Build, Test, and Development Commands

**IMPORTANT:** Always use the Makefile commands for consistency across all agents and developers.

- `make install` — Install dependencies.
- `make dev` — Start local dev server (Next.js).
- `make build` — Production build.
- `make lint` — Lint with Biome (includes autofix).
- `make format` — Format code with Biome.
- `make check` — Run format and lint checks without autofix.
- `make clean` — Clean build artifacts and dependencies (.next, node_modules, .turbo, out).

Alternative: Use pnpm directly (see `packageManager`):

- `pnpm install`, `pnpm dev`, `pnpm build`, `pnpm biome lint --write .`, `pnpm biome format --write .`

## Coding Style & Naming Conventions

- Language: TypeScript + React (function components), Next.js App Router.
- Indent 2 spaces; use semicolons and double quotes.
- Components: PascalCase files (e.g., `ProjectCard.tsx`); hooks/utilities: camelCase.
- TailwindCSS for styling; keep class lists readable and cohesive by concern.
- Prefer colocating component-specific styles and keeping logic in `src/lib` when shared.
- Run `make check` before pushing to verify formatting and linting.

## Testing Guidelines

- No formal test suite present. If adding tests, prefer:
  - Unit: Vitest + React Testing Library.
  - E2E: Playwright for basic route and MDX rendering checks.
- Place tests next to sources: `component.test.tsx`; name with `.test.` suffix.
- Aim for smoke coverage on pages and critical components.

## Commit & Pull Request Guidelines

- Commit style: Conventional where possible (`feat:`, `fix:`, `chore:`). Keep messages imperative and scoped.
- PRs should include:
  - Summary, screenshots/GIFs for UI changes, and steps to verify.
  - Linked issue (if applicable) and notes on accessibility/SEO impacts.
  - Checklist: `make check` passes; builds locally via `make build`.

## Security & Configuration Tips

- Environment variables: configure via platform secrets; avoid committing `.env`.
- Deployment: Vercel. Typical settings — Build: `make build` or `pnpm build`; Node 20.9+.
- Content safety: sanitize or trust-only MDX sources; keep dependencies updated.

## Architecture Overview

- Routing: Next.js App Router in `src/app` with server components by default; client components opt-in via `"use client"`.
- Content pipeline: MDX in `content/` rendered via `next-mdx-remote`, `remark-gfm`, `rehype-slug` (heading ids for the table of contents), a local image-size rehype plugin (markdown images go through `next/image`), and `rehype-pretty-code` with Shiki dual themes. Supports Mermaid diagrams via `src/components/mermaid.tsx` (theme-aware; fixed node fills set in a post keep their hue and take their lightness from the `--diagram-*` tokens).
- UI & Theming: Tailwind CSS v4 (there is no `tailwind.config.*`): `@theme` for fonts and colours, `@plugin` for typography, `@custom-variant dark` for the `.dark` class in `src/app/globals.css`. shadcn `components.json` is kept so `pnpm dlx shadcn@latest add` still works. The design is lilac paper, ultramarine for actions and coral as the second accent. DM Sans sets everything (DM Mono for code), both via `next/font`. Dark mode via `next-themes` (class-based, follows system by default).
- Colour: every colour is written once, in OKLCH, in `src/app/tokens.css` (with a Display P3 boost). Do not add hex, `rgb()` or `hsl()` styling anywhere in `src`. Things that cannot read `oklch()` (share cards, Mermaid, WebGL, `theme-color`) convert through `src/lib/color.ts` and `src/lib/tokens.ts`. `browserslist` in `package.json` stops the CSS minifier from downgrading `oklch()`.
- Motion: the hero drawing (`src/lib/motion/geometry.ts` builds both the SVG and the particle positions; `particles.ts` is raw WebGL2 and loads on demand), scroll depth, project media and the Experience line. The server renders every section complete and settled; motion is layered on after hydration and switches off under reduced motion, without JavaScript, on data saving or weak devices, and (particles only) on software rendering, where setting `window.__allowSoftwareWebGL` before load overrides the check to record the scene on a machine without a GPU. Animate transform and opacity only, read layout on resize only, never hide text waiting for a script, and add no animation libraries beyond Lenis (fine pointers, home page only).
- Page transitions: React `<ViewTransition>` with names from `src/lib/morph.ts`. A name may appear only once per page. Titles morph from any list; pictures only from the writing index's pinned cards, because a picture whose target is below the fold has nowhere to go. Back and forward are not animated (React skips transitions on `popstate`).
- In-page links: `src/components/hash-links.tsx` scrolls on every click and moves focus to the target; write them as ordinary links.
- Data model: Structured data in `src/data/*` feeds components/pages; shared helpers in `src/lib`. Components hold no copy about the owner; put it in `src/data/resume.tsx`. `src/data/blog.ts` returns posts with `content`, `readingTime` and `headings`; `BlogMetadata` supports pinned posts (`pinned`, `pinnedOrder`), page artwork (`image`) and share cards (`ogImage`).
- SEO: `src/app/sitemap.ts`, `robots.ts`, `rss.xml/route.ts`, and generated Open Graph cards under `src/app/og/` (site card + one per post, used when a post has no `ogImage`).
- Deployment: Built output served by Vercel.
- Code Quality: Uses Biome for linting and formatting (replaced ESLint); accessible via Makefile commands.

## Blog Post Guidelines

MDX files in `content/` use frontmatter for metadata. Required and optional fields:

```yaml
---
title: "Post Title"           # Required
publishedAt: "YYYY-MM-DD"     # Required
summary: "Brief description"  # Required (used for OG description)
image: "/blog/slug/image.png" # Optional: artwork shown on the page (hero, index card)
ogImage: "/blog/slug/social.jpg" # Optional: share card for Open Graph, Twitter, JSON-LD and RSS
pinned: true                  # Optional: Feature in pinned section
pinnedOrder: 1                # Optional: Priority (1-3, lower = higher)
---
```

- Store blog images in `public/blog/<slug>/` directory
- `ogImage` must be 1200×630px (1.91:1) and under 300 KB (JPEG). Make it with a crop of the artwork, never a stretch
- Without `ogImage` the post is shared with the generated title card (`/og/blog/<slug>.png`). `image` is never used for sharing, because artwork can be several MB and any shape

## Writing Voice

Blog posts must read like a human wrote them, not a model. Drafts (often from Codex/Claude) carry recognizable AI-writing tells; strip them before publishing. The signature tell is **rhythm and shape**, not vocabulary.

**Cut these patterns:**

- **The "X. Not Y." cadence** — assert-then-correct / balanced antithesis: "I wanted a glance, not a relationship.", "Not the files. The architecture.", "Technically working. Practically useless.", "It's not X. It's Y." This is the #1 tell. Rewrite as plain prose; keep at most one or two of the best per post.
- **Section-ending "bows"** — a tidy aphorism that "lands a point" at the close of nearly every section ("That's the whole point.", "earned its keep"). Let sections end on substance, or just stop.
- **Clichés / meta-signposting** — "earned its keep", "paid off", "the best part is", "turns out", "the magic is", "here's the thing", "that's exactly the kind of X I love", "there's something poetic about".
- **Forced keyword motifs** repeated to feel thematic (e.g. leaning on "boring" or "just works").
- **Staccato fragment stacks** used for drama ("Three tables. That's the whole backend.", "Done.").
- **Marketing fluff** (mainly older tutorial/launch posts) — "powerful capabilities", "seamlessly", "unleash", reader-flattery ("Whether you're a seasoned dev or a curious newcomer"), exclamatory cheer ("Happy syncing!").

**Keep / prefer:**

- **Descriptive "no X, no Y, no Z" lists** are fine — listing what something *lacks* reads human. It's the rhetorical *reversal* ("…, not Y") that's the tell, not negation itself.
- **Varied** sentence and paragraph length — real writing isn't a metronome.
- **Real lived specifics** — exact hardware, timings, actual error messages, dead-ends, parenthetical asides, an honest "what I'd still change." This is what actually makes copy feel human.

**Hard rule:** never invent facts, numbers, names, or quotes to sound more human — use real detail or leave it out. When editing existing copy, preserve all code, frontmatter, links, and facts unchanged.

See `.agents/skills/humanize-blog-copy/` for the editing + verification workflow, and `.agents/skills/new-blog-post/` for scaffolding new posts.
