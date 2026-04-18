# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install       # install deps
npm run dev       # Vite dev server
npm run build     # production build to /dist
```

There is **no test runner, no lint script, and no typecheck script** configured in `package.json`. TypeScript is configured with `noEmit` (see [tsconfig.json](tsconfig.json)) and strict mode + `noUnusedLocals`/`noUnusedParameters` — type-check manually with `npx tsc --noEmit` when needed. There is no CI.

## High-Level Architecture

Static React 18 + TypeScript single-page app scaffolded from **Figma Make** and extended into a cinematic filmmaker portfolio ("ReelDreams"). Purely frontend — no API / backend / data layer.

### Composition chain

1. [src/main.tsx](src/main.tsx) mounts `<App/>` into `#root` (`index.html`).
2. [src/app/App.tsx](src/app/App.tsx) wraps the router in two global providers:
   - `SoundProvider` — a Web-Audio-based UI-sfx context ([SoundEngine.tsx](src/app/components/SoundEngine.tsx)) exposing `playHover`, `playClick`, `playTransition`, etc. **Every page calls `useSound()`**; the provider MUST stay above the router.
   - `PageLoader` — first-paint overlay.
3. [src/app/routes.tsx](src/app/routes.tsx) defines a single `createBrowserRouter` tree with `RootLayout` as the parent.
4. [src/app/components/RootLayout.tsx](src/app/components/RootLayout.tsx) wraps `<Outlet/>` in `ThemeProvider`, mounts global chrome (`Navbar`, `Footer`, `CustomCursor`, `BackToTop`, `ScrollToTop`), initializes Lenis smooth-scroll via `useLenis()`, and drives route transitions through `AnimatePresence` + `PageTransition`.

### Routes (all children of `RootLayout`)

`/` · `/work` · `/work/:projectId` · `/about` · `/contact` · `/bandhos-land` · `*` (404). See [src/app/routes.tsx](src/app/routes.tsx).

### Global providers — the rules

- `ThemeProvider` ([ThemeContext.tsx](src/app/components/ThemeContext.tsx)) exposes `{ theme, colors, toggleTheme }`. The app is **permanently dark** — `toggleTheme` is a no-op and both `daylight`/`darkroom` themes have identical values. Pages style themselves via inline `style={{ color: colors.accent }}` rather than Tailwind color classes. If adding a new page, follow that pattern so the theme remains swappable in the future.
- `SoundProvider` relies on `AudioContext`, which browsers won't start until a user gesture. Assume sounds silently no-op on first paint — don't add defensive guards.

### Styling system

Four CSS files loaded in order from [src/styles/index.css](src/styles/index.css):
- `tailwind.css` — Tailwind v4 (loaded via `@tailwindcss/vite`, not PostCSS)
- `theme.css` — base design tokens
- `grunge-theme.css` — **the aesthetic layer**: defines palette CSS variables (`--grunge-cream`, `--grunge-rust`, etc.) and utility classes (`film-grain`, `vinyl-card`, `btn-grunge`, `text-grunge`, `text-distorted`). Pages reference these classes directly.
- `fonts.css` — Bebas Neue / Oswald / Space Grotesk

When adding visual elements, prefer the existing grunge utility classes + `colors` from `useTheme()` over introducing new ad-hoc styles.

### Data model

**There is no data layer.** Project lists, bios, client lists, etc. are hard-coded as arrays inside the page files (e.g., the `projects` array in [WorkPage.tsx](src/app/pages/WorkPage.tsx)). Editing content means editing TSX. Project detail routing (`/work/:projectId`) relies on the `id` field in those arrays.

### UI kit

[src/app/components/ui/](src/app/components/ui/) is a **complete shadcn/ui Radix-based component library (~50 files)** inherited from the Figma Make scaffold. Most of it is unused by the current pages. Before adding new UI primitives, check whether one already exists in `ui/`. Don't prune the kit wholesale without confirming — some pieces may be referenced indirectly.

### Animation

All motion uses `motion/react` (Framer Motion v12, repackaged as `motion`). Common patterns:
- `AnimatePresence` + `key={location.pathname}` on page transitions (in `RootLayout`).
- `useScroll` + `useTransform` for hero parallax.
- Shared reveal primitives in [TextReveal.tsx](src/app/components/TextReveal.tsx): `TextRevealByWord`, `LineReveal`, `CharReveal`, `MagneticWrap`, `ParallaxWrap` — use these instead of hand-rolling entrance animations.
- `useMotionValue` + `useSpring` for cursor-follow effects (see `WorkPage` list view).

### Vite specifics

[vite.config.ts](vite.config.ts) has two things to know:
- A custom `figma-asset-resolver` plugin rewrites `figma:asset/<filename>` imports to `src/assets/<filename>`. This is a Figma Make holdover — don't remove it, some legacy imports still use it.
- `@` is aliased to `src/`.
- `assetsInclude` is limited to `.svg` and `.csv`. The config comment explicitly warns: **never add `.css`, `.tsx`, or `.ts`** to `assetsInclude`.
- React and Tailwind Vite plugins are both required even if Tailwind features aren't actively used — per the in-file comment.

## Repo-Specific Conventions

- Page files own their own data, sub-components, and animation state. They regularly exceed 250 lines; that's intentional given the one-off cinematic layouts.
- Images come from Unsplash URLs baked into project arrays, plus local files in [src/imports/](src/imports/).
- Figma-origin components live under [src/app/components/figma/](src/app/components/figma/) (notably `ImageWithFallback`) — use `ImageWithFallback` rather than raw `<img>` for remote images so fallbacks work.
- The repo includes a `PROJECT_INFO.md` (original Figma brief) and `REPO_OVERVIEW.md` (structural walkthrough) at the root — consult them for design intent and file-by-file descriptions before large refactors.
- MCP servers are pre-wired in [.mcp.json](.mcp.json) and [opencode.json](opencode.json): `figma`, `github`, `21st-dev`.
