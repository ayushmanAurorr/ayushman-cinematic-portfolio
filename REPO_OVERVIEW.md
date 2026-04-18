# Repo Overview — Ayushman Cinematic Portfolio

## What This Repo Is

A single-page React application that serves as a cinematic filmmaker / cinematographer portfolio website (branded **"ReelDreams"** in internal docs). The aesthetic is a psychedelic 80s/90s grunge / vintage-vinyl look — film grain overlays, rust/cream/mustard pastel palette, bold retro typography, custom cursor, VHS-style lightbox, and animated page transitions.

Originally scaffolded from a Figma Make export (see [README.md](README.md)) and now extended with a full React Router multi-page experience, Motion/Framer animations, a Lenis smooth-scroll layer, a Radix-based UI kit, and a custom Web-Audio "sound engine".

Build tooling is **Vite + React 18 + TypeScript + Tailwind CSS v4**. No backend — purely a static frontend.

---

## Top-Level Layout

```
ayushman-cinematic-portfolio/
├── index.html                 # Vite entry, mounts #root
├── package.json               # Scripts: dev / build (Vite)
├── vite.config.ts             # React + Tailwind plugins, custom figma:asset/ resolver, @ → src alias
├── tsconfig.json              # TS config
├── postcss.config.mjs         # Tailwind v4 via @tailwindcss/vite
├── .mcp.json / opencode.json  # Tooling config (MCP servers, opencode)
├── config/mcporter.json       # MCP porter config
├── guidelines/Guidelines.md   # AI / design guidelines (template, mostly empty)
├── ATTRIBUTIONS.md            # Third-party credits
├── PROJECT_INFO.md            # Original Figma-generated project brief
├── README.md                  # Quick-start (npm i, npm run dev)
└── src/                       # All application code
```

### Key Config Notes
- [vite.config.ts](vite.config.ts) defines a custom `figma-asset-resolver` plugin that rewrites `figma:asset/<name>` imports to `src/assets/<name>` — a holdover from the Figma Make export.
- `@` is aliased to `src/` for clean imports.
- Only `.svg` and `.csv` are registered as raw-importable assets.

---

## `src/` Structure

```
src/
├── main.tsx                   # React 18 createRoot, StrictMode, mounts <App/>
├── vite-env.d.ts
├── app/
│   ├── App.tsx                # Wraps RouterProvider in <SoundProvider> + <PageLoader/>
│   ├── routes.tsx             # React Router v7 browser router
│   ├── pages/                 # Route-level screens
│   └── components/            # Shared components (incl. /ui shadcn-style kit)
├── styles/                    # Global CSS (theme tokens, grunge theme, fonts, tailwind)
└── imports/                   # Image assets (hero bg, logo, neon sign)
```

### Entry & Composition
- [src/main.tsx](src/main.tsx) boots the React tree and imports `styles/index.css`.
- [src/app/App.tsx](src/app/App.tsx) wraps everything in a `SoundProvider` (custom Web-Audio context) and a global `PageLoader`, then hands off to React Router.
- [src/app/routes.tsx](src/app/routes.tsx) uses `createBrowserRouter` with a single `RootLayout` parent and page children.
- [src/app/components/RootLayout.tsx](src/app/components/RootLayout.tsx) is the chrome: `ThemeProvider` → `Navbar` → `AnimatePresence` page transition → `<Outlet/>` → `Footer`, plus global overlays (`CustomCursor`, `BackToTop`, `ScrollToTop`, Lenis smooth-scroll init, film-grain background).

---

## Routes & Pages

Defined in [src/app/routes.tsx](src/app/routes.tsx):

| Path                  | Component                                                                   | Purpose |
|-----------------------|-----------------------------------------------------------------------------|---------|
| `/`                   | [HomePage](src/app/pages/HomePage.tsx)                                      | Cinematic hero with parallax, showreel modal trigger, featured work accordion, color-grading showcase, text-reveal animations. |
| `/work`               | [WorkPage](src/app/pages/WorkPage.tsx)                                      | Filterable project gallery (category sort). |
| `/work/:projectId`    | [ProjectDetailPage](src/app/pages/ProjectDetailPage.tsx)                    | Individual project page — credits, stills gallery, prev/next nav. |
| `/about`              | [AboutPage](src/app/pages/AboutPage.tsx)                                    | Bio, skills, tools, clients, awards. |
| `/contact`            | [ContactPage](src/app/pages/ContactPage.tsx)                                | Contact form + social links + availability. |
| `/bandhos-land`       | [BandhosLandPage](src/app/pages/BandhosLandPage.tsx)                        | One-off custom landing (likely a specific project/client). |
| `*`                   | [NotFoundPage](src/app/pages/NotFoundPage.tsx)                              | Custom 404. |

---

## Components

### App-Specific Components ([src/app/components/](src/app/components/))

**Layout & navigation**
- [RootLayout.tsx](src/app/components/RootLayout.tsx) — page shell.
- [Navbar.tsx](src/app/components/Navbar.tsx) — top nav with animated states.
- [Footer.tsx](src/app/components/Footer.tsx) — social / contact footer.
- [PageTransition.tsx](src/app/components/PageTransition.tsx) — Framer Motion route transitions.
- [PageLoader.tsx](src/app/components/PageLoader.tsx) — initial-load overlay.
- [ScrollToTop.tsx](src/app/components/ScrollToTop.tsx) — route-change scroll reset.
- [BackToTop.tsx](src/app/components/BackToTop.tsx) — floating back-to-top button.
- [SmoothScroll.tsx](src/app/components/SmoothScroll.tsx) — Lenis smooth-scroll hook.
- [CustomCursor.tsx](src/app/components/CustomCursor.tsx) — custom blend-mode cursor (desktop).

**Theming / audio**
- [ThemeContext.tsx](src/app/components/ThemeContext.tsx) — React context exposing color tokens.
- [SoundEngine.tsx](src/app/components/SoundEngine.tsx) — Web-Audio-based `SoundProvider` / `useSound` hook for UI sfx.

**Content / showcase**
- [ShowreelModal.tsx](src/app/components/ShowreelModal.tsx) — fullscreen showreel player modal.
- [ColorGradingShowcase.tsx](src/app/components/ColorGradingShowcase.tsx) — large interactive before/after color-grade demo (~570 lines).
- [VHSLightbox.tsx](src/app/components/VHSLightbox.tsx) — VHS-styled image lightbox.
- [ProjectCard.tsx](src/app/components/ProjectCard.tsx), [MubiProjectCard.tsx](src/app/components/MubiProjectCard.tsx), [VinylAlbumCard.tsx](src/app/components/VinylAlbumCard.tsx), [AccordionVinylCard.tsx](src/app/components/AccordionVinylCard.tsx), [TiltCard.tsx](src/app/components/TiltCard.tsx) — variants of project/card components for different sections.

**Primitives / utilities**
- [TextReveal.tsx](src/app/components/TextReveal.tsx) — `TextRevealByWord`, `LineReveal`, `MagneticWrap`, `ParallaxWrap` motion helpers.
- [GrungeButton.tsx](src/app/components/GrungeButton.tsx) — styled button.
- [SectionDivider.tsx](src/app/components/SectionDivider.tsx), [LoadingSpinner.tsx](src/app/components/LoadingSpinner.tsx).
- [figma/ImageWithFallback.tsx](src/app/components/figma/ImageWithFallback.tsx) — image component with fallback (Figma-generated).

### UI Kit ([src/app/components/ui/](src/app/components/ui/))

A full **shadcn/ui-style Radix-based component library** — ~50 files covering buttons, dialogs, dropdowns, forms, carousels, charts, calendars, sidebars, etc. Mostly unused by the current pages; included wholesale from the Figma Make scaffold.

---

## Styles

[src/styles/](src/styles/) contains:
- `index.css` — entry, pulls the others together.
- `tailwind.css` — Tailwind v4 directives.
- `theme.css` — design tokens (colors, radii, etc.).
- `grunge-theme.css` — the grunge-specific overlay: CSS variables for the cream/rust/mustard palette (see [PROJECT_INFO.md](PROJECT_INFO.md)), `film-grain`, `vinyl-card`, `btn-grunge`, `text-grunge`, `text-distorted` utility classes.
- `fonts.css` — imports for Bebas Neue, Oswald, Space Grotesk.

---

## Tech Stack Summary

| Layer        | Choice |
|--------------|--------|
| Build        | Vite 6 |
| Framework    | React 18 + TypeScript |
| Routing      | react-router v7 (browser router) |
| Styling      | Tailwind CSS v4 (via `@tailwindcss/vite`) + custom CSS |
| Animation    | `motion` (Framer Motion v12) |
| Smooth scroll| `lenis` |
| UI primitives| Radix UI + shadcn-style kit |
| Icons        | `lucide-react`, `@mui/icons-material` |
| Forms        | `react-hook-form` |
| Misc         | `canvas-confetti`, `embla-carousel-react`, `sonner`, `recharts`, `react-slick`, `react-responsive-masonry`, `vaul` |
| Backend      | None — static site |

---

## Running It

```bash
npm install
npm run dev      # Vite dev server
npm run build    # Production build
```

There is no test script, no linter config, and no CI configuration checked in.

---

## Notable Observations

- **Figma Make origin**: the `figma:asset/` virtual import scheme, the `ImageWithFallback` component under a `figma/` subfolder, and most of the `ui/` kit come from the original Figma export — not all of it is actually consumed by the pages.
- **Heavy dependency footprint** relative to what the pages use: most Radix packages and chart/dnd libraries are unused by current screens and could be pruned if desired.
- **Global audio**: `SoundProvider` wraps the whole app — every page can call `useSound()` for UI sfx.
- **No API / data layer**: project data is hard-coded inside the page files (e.g., `projects` arrays in `WorkPage.tsx`). Editing content means editing the TSX.
