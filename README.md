# Adhish Thite's Portfolio

Personal portfolio website showcasing my work in AI/ML engineering, product development, and technical leadership. Built with modern web technologies and deployed on Vercel.

**Live Site:** [adhishthite.com](https://adhishthite.com)

## Tech Stack

- **Framework:** Next.js 16 (App Router) with React 19
- **Language:** TypeScript
- **Styling:** Plain CSS with cascade layers and OKLCH colour tokens
- **Motion:** CSS scroll timelines, three.js for the hero drawing, Lenis
- **Content:** MDX with syntax highlighting (Shiki)
- **Code Quality:** Biome (linting + formatting)
- **Deployment:** Vercel

## Key Features

- **Single-config Setup** — All personal data lives in [`src/data/resume.ts`](./src/data/resume.ts)
- **MDX Blog** — Write posts in Markdown with React components
- **Hero drawing**: One set of curves for the server SVG, the live canvas and the share cards
- **Responsive Design** — Optimized for mobile, tablet, and desktop
- **Dark Mode** — System-aware theme switching
- **Production-Ready** — Type-safe, linted, and optimized for Vercel

## Local Development

```bash
# Clone the repository
git clone https://github.com/adhishthite/adhish-next-portfolio
cd adhish-next-portfolio

# Install dependencies
make install
# or: pnpm install

# Start dev server
make dev
# or: pnpm dev

# Open http://localhost:3000
```

## Customization

1. **Edit Personal Data** — Update [`src/data/resume.ts`](./src/data/resume.ts) with your info
2. **Add Blog Posts** — Create `.mdx` files in the `content/` directory
3. **Modify Styling** — Change the colours in [`src/app/tokens.css`](./src/app/tokens.css) and the shared styles in [`src/app/globals.css`](./src/app/globals.css)

## Available Commands

```bash
make install   # Install dependencies
make dev       # Start development server
make build     # Build production bundle
make lint      # Lint with Biome (autofix)
make format    # Format code with Biome
make check     # Check formatting and linting (CI-friendly)
make clean     # Remove build artifacts and dependencies
make help      # Show all commands
```

Or use `pnpm` directly: `pnpm dev`, `pnpm build`, etc.

## Project Structure

```text
├── src/
│   ├── app/          # Next.js App Router (pages, layouts)
│   ├── components/   # React components (home sections, blog, MDX)
│   ├── data/         # Content configuration (resume, blog)
│   └── lib/          # Utilities and helpers
├── content/          # MDX blog posts
├── public/           # Static assets (images, icons)
└── Makefile          # Development commands
```

## Deployment

Deployed on **Vercel** with automatic builds from the `main` branch.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/adhishthite/adhish-next-portfolio)

Vercel handles the build configuration automatically for Next.js projects. Manual settings:

- **Build command:** `make build` or `pnpm build`
- **Output directory:** `.next`
- **Node version:** 20.9+

## License

MIT License — feel free to fork and customize for your own portfolio!

---

Built with ☕ by [Adhish Thite](https://github.com/adhishthite)
