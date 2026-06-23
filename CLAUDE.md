# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Marketing landing page for **INSYNC MEDIA**, a Hungarian-language short-form content/marketing agency positioned as "the gateway between the Hungarian and Romanian markets." Built with Next.js 14 (App Router) + TypeScript + Tailwind. All visible copy is Hungarian — do not translate it.

## Commands

```bash
npm run dev      # start dev server (localhost:3000)
npm run build    # production build
npm run start    # serve production build
npm run lint     # next lint
```

There is no test suite or test runner configured in this repo.

## Route structure — three independent entry points

- `app/page.tsx` (`/`) — a standalone **"coming soon"** placeholder page (the live public site). It does NOT import anything from `components/`; it has its own inline copy/styles and its own `Lang` (`hu`/`ro`/`en`) switcher for the eyebrow/headline/CTA text.
- `app/preview/page.tsx` (`/preview`) — the full landing page, "v1", composed from the shared section components in `components/` with `version="v1"`.
- `app/preview-v2/page.tsx` (`/preview-v2`) — the full landing page, "v2", composed from the same shared components with `version="v2"`, plus two sections only used here: `CaseStudies` and `KetSrac`.

When asked to change "the landing page" copy/layout, clarify which surface is meant — the live coming-soon page, `/preview`, or `/preview-v2` — since they don't share markup.

## The version-variant pattern (core architecture)

Every shared section component in `components/` (`Hero`, `Marquee`, `ProblemSection`, `Process`, `Qualification`, `Services`, `QuoteSection`, `MobileShowcase`, `FAQ`, `FinalCTA`/`Footer`, plus v2-only `CaseStudies`/`KetSrac`) follows the same shape:

```tsx
export type Version = "v1" | "v2";
const COPY: Record<Version, SomeCopyType> = { v1: {...}, v2: {...} };
export function SectionName({ version = "v1" }: { version?: Version }) {
  const c = COPY[version];
  // branches JSX internally on `version === "v1" ? ... : ...`
}
```

Implications for edits:
- A/B copy or layout differences between v1 and v2 live **inside the same component file**, not in separate files. Add new variant content to the `COPY`/`CONTENT` record and branch the JSX — don't fork the component.
- Many sections have identical copy in both versions (marked `[SHARED]` in `PREVIEW-COPY.md`) but still accept the `version` prop for consistency/type-checking even if they don't branch visually.
- `app/page.tsx` is the one exception — it has its own local `Lang`/`Translation` pattern (hu/ro/en) unrelated to the v1/v2 system.

## Styling system

Tailwind is configured (`tailwind.config.ts`) but components rarely use Tailwind utility classes directly. The actual styling approach is a hybrid:
1. **CSS custom properties** defined in `app/globals.css` `:root` (`--surface-deep`, `--brand-primary`, `--accent-lime`, `--text-secondary`, `--gradient-hero`, `--shadow-button`, etc.) — these are mirrored from `design_handoff_insync_media/design/styles.css` / `colors_and_type.css` and also exposed as Tailwind theme tokens.
2. **Hand-written utility/component classes** in `globals.css` (`.container`, `.btn`/`.btn-primary`/`.btn-ghost`, `.eyebrow`, `.pb` (heading type primitive), `.mono`, `.lime-declass`, `.reveal`/`.in`, `.hide-mobile`/`.show-mobile`, plus per-section grid classes like `.hero-grid`, `.problem-grid`) and the responsive `@media` breakpoints (880px, 640px, 480px, 380px).
3. **Inline `style` objects** (typed `Record<string, CSSProperties>` named `styles`, defined at the bottom of each component file) for most one-off layout/positioning, referencing the CSS variables above (e.g. `color: "var(--brand-accent)"`).

When editing a component's look, check all three layers — globals.css classes, the local `styles` object, and any CSS vars being referenced — rather than assuming Tailwind classes will apply.

`.lime-declass` (the rotated lime highlight tag) is a brand rule, not just a style: it's only ever applied to negation/exclusion words (Nem, Nincs, Soha, Nélkül, Csak, Kizárólag) and is capped at **one per screen**.

## Other architectural notes

- **Fonts**: self-hosted TTFs loaded via `next/font/local` in `app/fonts.ts` (Poppins → `--font-heading`, Inter 24pt → `--font-body`, JetBrains Mono → `--font-mono`), applied as CSS variables on `<html>` in `app/layout.tsx`.
- **Reveal-on-scroll**: `hooks/useReveal.ts` is a small `IntersectionObserver` hook (threshold 0.12) used by most section components — add `.reveal` to an element wrapped with the returned ref to get the fade/translateY-in effect on scroll.
- **`PlasmaBackground`** (`components/PlasmaBackground.tsx`): a raw WebGL/GLSL shader background ("plasma" fluid noise effect) rendered to a `<canvas>`, used behind the Hero and the coming-soon page. It self-pauses via `IntersectionObserver` when off-screen. Edits to the visual effect happen in the GLSL `FRAG` shader string, not via CSS.
- **`PhoneCarousel`**: 3D CSS-transform carousel of short-form video mockups in the Hero. Expects video files dropped into `public/videos/` (see `public/videos/README.txt`); currently only `salento-pizza.mp4` is present, other slots use placeholder gradients.
- Path alias `@/*` maps to the repo root (see `tsconfig.json`), e.g. `@/components/Hero`, `@/hooks/useReveal`.

## Content reference files (not application code)

- `PREVIEW-COPY.md` — a copy-editing scratchpad mapping every section's text to its source file/component, tagged `[V1-RENDERED]` vs `[SHARED]`. Predates the `/preview-v2` split, so treat it as a useful copy reference for `/preview` (v1) rather than ground truth for current routing.
- `design_handoff_insync_media/` — the original design handoff package (a non-production Babel/JSX prototype under `design/`, plus a detailed `README.md` covering design tokens, motion specs, and a production checklist). Excluded from the TS build (`tsconfig.json` `exclude`). Useful for pixel-spec lookups (exact spacing/radius/shadow/motion values) but not meant to be imported or shipped.
- `email-signature/` — an unrelated standalone deliverable (HTML email signature + PowerShell build script), not part of the Next.js app.
