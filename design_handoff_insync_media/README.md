# Handoff: INSYNC MEDIA — Landing Page

## Overview

Full Hungarian-language marketing landing page for **INSYNC MEDIA**, a short-form content agency positioning itself as **"the gateway between the Hungarian and Romanian markets."** Founded by Kádár Hunor-Attila & Kiss Tamás. The page's primary goal is to drive **Discovery Call bookings via Calendly**.

The page is a single long-scroll landing with 13 sections, sticky nav, mobile hamburger, and a runtime Tweaks panel for theme/brand variations.

---

## About the Design Files

The files in `design/` are **design references created as a React + inline-Babel HTML prototype** — they show the intended look, layout, copy, and behavior. They are NOT production code to ship as-is.

Your task is to **recreate these designs in the target codebase's environment** (Next.js, Astro, Remix, or whatever the user's stack is) using its established patterns. If no codebase exists yet, choose the most appropriate framework — **Next.js 14 (App Router) with Tailwind CSS** is the recommended baseline because:

- The design is content-heavy/SEO-critical (marketing site) → SSG/SSR
- The design system uses CSS custom properties → maps cleanly to Tailwind theme tokens
- Self-hosted brand fonts (Poppins, Inter, JetBrains Mono TTFs) → use `next/font/local`

Do NOT copy the inline-Babel `<script type="text/babel">` pattern. Convert each `.jsx` file under `design/components/` into a proper React component file (`.tsx` recommended).

---

## Fidelity

**HIGH-FIDELITY.** All colors, type sizes, spacing, border radii, shadows, animations, and copy are final. Recreate pixel-perfect. The design system tokens are explicit (see "Design Tokens" below) — match them exactly.

---

## Tech Stack Recommendations

| Concern | Recommendation |
|---|---|
| Framework | Next.js 14 (App Router) + TypeScript |
| Styling | Tailwind CSS with CSS variables in `:root` (mirror `design/styles.css`) |
| Fonts | `next/font/local` — TTF files in `design/assets/fonts/` |
| Booking | Calendly inline embed or `react-calendly` (currently a placeholder link) |
| Newsletter | Wire `<form>` to ConvertKit / Mailchimp / Resend (currently no backend) |
| Analytics | GA4 + Meta Pixel (mentioned in copy, not implemented) |
| Animation | CSS transitions + IntersectionObserver (already used). Optionally `framer-motion` for the 3D phone carousel. |
| i18n | The site is Hungarian-only as built. If multilingual needed later, use `next-intl`. |

---

## Page Structure (top → bottom)

1. **Nav** (sticky, glass-blur on scroll) — `components/Nav.jsx`
2. **Hero** + 3D phone carousel + live counter — `components/Hero.jsx`, `components/PhoneCarousel.jsx`
3. **Marquee** ticker — `components/Marquee.jsx`
4. **Problem** (3-column) — `components/ProblemSection.jsx`
5. **Case Studies** (3 tabs: EurocarsCom, Weldmaster, Salento Pizza) — `components/CaseStudies.jsx`
6. **Marquee** (repeat)
7. **Két Srác** (founders, blue ecosystem) — `components/KetSrac.jsx`
8. **Process** (5 steps, oversized stroked numbers) — `components/Process.jsx`
9. **Qualification** (for / not for) — `components/Qualification.jsx`
10. **Services** (4 services accordion) — `components/Services.jsx`
11. **Quote** (founder signature) — `components/QuoteSection.jsx`
12. **Mobile Showcase** (3 tilted phone mockups: TikTok / Reels / FB Reels) — `components/MobileShowcase.jsx`
13. **FAQ** (accordion, 8 items) — `components/FAQ.jsx`
14. **Final CTA** (Calendly booking) + **Footer** (newsletter + sitemap + legal) — `components/FinalCTA.jsx`
15. **Tweaks Panel** (runtime design controls — REMOVE in production build) — `components/Tweaks.jsx`

---

## Design Tokens

### Colors

```css
/* Surfaces */
--surface-deep:     #050810;  /* page bg navy */
--surface-elevated: #080c1a;  /* cards, panels */
--surface-subtle:   #0f1a35;  /* borders / dividers on dark */
--surface-black:    #0A0A0A;  /* alt theme bg */

/* Brand */
--brand-primary: #1e40af;     /* main blue — CTAs, founder section */
--brand-accent:  #3b82f6;     /* hover, accent half of split treatment */
--brand-deep:    #1e3a8a;     /* button outlines, deep brand */
--accent-lime:   #CCFF00;     /* DECLASSIFICATION ONLY — max 1 per screen */

/* Text */
--text-primary:   #FFFFFF;
--text-secondary: rgba(255,255,255,0.65);
--text-tertiary:  rgba(255,255,255,0.40);
--text-muted:     rgba(255,255,255,0.25);

/* Gradients */
--gradient-brand:    linear-gradient(90deg,  #1e40af 0%, #3b82f6 100%);
--gradient-hero:     linear-gradient(135deg, #050810 0%, #0f1a35 100%);
```

### Typography

- **Headings** (`.pb`, h1–h5): **Poppins Black 900** — UPPERCASE, `letter-spacing: -0.04em`, `line-height: 0.92`
- **Body**: **Inter** (24pt optical size) — `line-height: 1.6`
- **Numbers, eyebrows, code-style**: **JetBrains Mono** — `letter-spacing: 1.5px`

Type scale:
```
--text-display: clamp(56px, 8vw, 112px)
--text-h1:      clamp(40px, 5.5vw, 72px)
--text-h2:      clamp(32px, 4vw, 48px)
--text-h3:      clamp(22px, 2.4vw, 28px)
--text-body-lg: 18px
--text-body:    16px
--text-body-sm: 13px
--text-caption: 12px
--text-eyebrow: 11px (letter-spacing: 3px)
--text-mono:    11px
```

### Spacing — 8pt grid

`4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128px`

### Border radii

```
--radius-sm:   6px    (lime block, small badges)
--radius-md:  12px    (rectangular buttons, bonus boxes)
--radius-lg:  16px    (inner cards, tab containers)
--radius-xl:  24px    (outer cards, panels)
--radius-2xl: 28px    (hero feature cards)
--radius-full: 999px  (pill buttons)
```

### Shadows

```
--shadow-button: 0 4px 20px rgba(30, 64, 175, 0.4);
--shadow-card:   0 8px 32px rgba(0, 0, 0, 0.4);
--shadow-lime:   0 4px 24px rgba(204, 255, 0, 0.25);
```

### Motion

```
--motion-fast:    200ms ease
--motion-default: 250ms cubic-bezier(0.4, 0, 0.2, 1)
--motion-slow:    400ms cubic-bezier(0.4, 0, 0.2, 1)
```

---

## Signature Brand Elements

### 1. The "Declassification Block" (lime rotated tag)

```css
.lime-declass {
  display: inline-block;
  background: #CCFF00;
  color: #0A0A0A;
  padding: 0 10px;
  transform: rotate(-1.5deg);
  font-family: Poppins;
  font-weight: 900;
  text-transform: uppercase;
}
```

**Rules:**
- Only ever applied to words of negation/exclusion/boundary: **NEM, NINCS, SOHA, NÉLKÜL, CSAK, KIZÁRÓLAG**
- **Max 1 per screen.** Currently used in: Hero ("Nem"), Problem ("nem"), Qualification ("Nem"), MobileShowcase phones.

### 2. The Eyebrow (lime dash + uppercase blue label)

```html
<div class="eyebrow">
  <span class="dash"></span>
  <span class="label">Short-Form Content Stratégia · 2026</span>
</div>
```
- `.dash`: 24×1px lime line
- `.label`: 11px Inter Bold, letter-spacing 3px, color `var(--brand-accent)`, uppercase
- Used as section eyebrow on every section.

### 3. Eyebrow on blue (KetSrac section)
When eyebrow appears on `--brand-primary` background, the label flips to lime. Add `.on-blue` modifier.

---

## Interactions & Animations

### Nav scroll behavior
Initially transparent. On `window.scrollY > 24`: adds `.scrolled` class → `background: rgba(5,8,16,0.85)` + `backdrop-filter: blur(12px)` + bottom border.

### Reveal animation
`IntersectionObserver` (threshold 0.12) on `.reveal` elements → adds `.in` class → fade + 12px translateY transition (600ms cubic-bezier).
Component-level `useReveal()` hook in every component returns a ref.

### Hero glow pulse
Two radial blur circles (`.hero-glow.a` top-right, `.hero-glow.b` bottom-left) with 8s `heroPulse` keyframe — opacity 0.5→0.85 + scale 1→1.05.

### Live counter (hero)
Shows "LIVE · N PROJEKT FUT" with pulsing dot. Random drift between 5–11 every 4.2s. **For production: replace with real data or remove.**

### Marquee
Pure CSS `@keyframes marquee` — translateX 0 → -50% over 50s linear infinite. Track contains items duplicated for seamless loop.

### Case Studies tabs
3 tabs (EurocarsCom / Weldmaster / Salento Pizza). Clicking swaps the active card. The whole card re-renders with a `key` change for fade-in.

### FAQ accordion
Single-open. `max-height` 0 → 400px transition (350ms), `+ → ×` chevron rotation 45°. Click on item to toggle; click on already-open closes.

### Phone Carousel (Hero right side)
3D perspective carousel of 4 short-form video mockups:
- `perspective: 1400px`, `transformStyle: preserve-3d`
- Offset-based transforms: `translateY(offset*38px) translateZ(-abs*180px) rotateX(offset*-8deg) scale(1 - abs*0.12)`
- Opacity falloff: focus=1, ±1=0.5, ±2=0.18
- Blur falloff: 0 / 1.5 / 4px
- Up/down circular nav buttons + auto-cycle every 5.5s (pauses on hover)
- Keyboard: ↑↓←→ arrows
- Bottom pill indicators
- Side counter "01 / 04" rotated 90°

### Mobile Hamburger
< 880px → hamburger replaces nav links and CTA. Full-screen sheet with oversized Poppins Black links.

### FAQ Accordion
Standard expand/collapse on click, single-item-open pattern.

### Tweaks Panel
**REMOVE in production.** This is a dev-only runtime controls panel for theme/hue/marquee toggles. Living in `components/Tweaks.jsx`.

---

## Copy / Content (Hungarian — preserve exactly)

The site is fully in Hungarian. Do NOT translate. Key copy locations:

- **Hero headline:** "Nem tartalmat gyártunk. / Növekedést szállítunk."
- **Hero lede:** mentions "kapu a magyar és román piac között" (this is the brand positioning — preserve)
- **Founders:** Kádár Hunor-Attila (founder/strategy), Kiss Tamás (production/creative)
- **Case study clients:** EurocarsCom (autókereskedelem, 12X ROAS, 42 leads/hó), Weldmaster (B2B ipari, 1.8M views, +312% traffic), Salento Pizza (F&B, 3.2M views, +187% followers, +62% revenue)
- **Contact:** info@insyncmedia.eu · +40 759 465 388
- **Social:** @insyncmedia_agency (Instagram), @insync_media (TikTok)
- **Footer legal links:** Adatkezelési, ÁSZF, Cookie, Impresszum (placeholder URLs — wire to real pages)

Full copy is in the JSX files — extract verbatim.

---

## Production Checklist

Before launch:

- [ ] Replace Calendly placeholder URL: `https://calendly.com/insyncmedia/discovery` → real link
- [ ] Wire newsletter `<form>` to provider (ConvertKit / Mailchimp / Resend)
- [ ] Replace case study stats with audited numbers, or add "*illustrative" footnote
- [ ] Replace abstract SVG founder portraits with real B&W photos
- [ ] Replace 3D phone carousel placeholders (gradient + silhouette) with real video thumbnails or embedded `<video>` posters
- [ ] Replace MobileShowcase mockups with real video thumbnails
- [ ] Add real legal pages (Adatkezelési, ÁSZF, Cookie, Impresszum) — currently `#` placeholders
- [ ] Add GA4 + Meta Pixel
- [ ] **REMOVE** `components/Tweaks.jsx` and `tweaks-panel.jsx` — dev-only
- [ ] **REMOVE** Live counter or wire to real data
- [ ] Add OpenGraph + Twitter meta tags (currently only description + favicon)
- [ ] Set canonical URL
- [ ] Add `robots.txt`, `sitemap.xml`
- [ ] Test on real iOS Safari + Android Chrome (the 3D carousel uses `perspective` + `preserve-3d` — verify mobile perf)

---

## Assets

In `design/assets/`:
- `insync-media-white-trimmed.png` — main wordmark (light-on-dark)
- `insync-media-black-trimmed.png` — wordmark (dark-on-light)
- `fonts/` — Poppins (5 weights), Inter (7 weights, 24pt optical), JetBrains Mono (3 weights). All self-hosted TTFs.
- `colors_and_type.css` — original token reference

---

## Files Reference

```
design/
├── INSYNC MEDIA Landing.html       — entry point (Babel + React from CDN)
├── styles.css                       — global tokens + utility classes
├── tweaks-panel.jsx                 — dev panel framework (remove in prod)
├── components/
│   ├── Nav.jsx                      — sticky nav, mobile hamburger
│   ├── Hero.jsx                     — headline + lede + CTAs + carousel + live counter
│   ├── PhoneCarousel.jsx            — 3D 4-phone carousel
│   ├── Marquee.jsx                  — infinite-scroll number ticker
│   ├── ProblemSection.jsx           — 3-column problem statement
│   ├── CaseStudies.jsx              — tabbed case studies
│   ├── KetSrac.jsx                  — founders (blue ecosystem)
│   ├── Process.jsx                  — 5-step process w/ oversized numbers
│   ├── Qualification.jsx            — for / not-for split
│   ├── Services.jsx                 — 4-service accordion
│   ├── QuoteSection.jsx             — founder quote card
│   ├── MobileShowcase.jsx           — 3 phone mockups (TikTok/Reels/FB)
│   ├── FAQ.jsx                      — accordion FAQ
│   ├── FinalCTA.jsx                 — Calendly CTA + Footer
│   └── Tweaks.jsx                   — dev tweaks (REMOVE in prod)
└── assets/
    ├── insync-media-white-trimmed.png
    ├── insync-media-black-trimmed.png
    └── fonts/
        ├── Poppins-{Regular,Medium,SemiBold,Bold,Black}.ttf
        ├── Inter_24pt-{Regular,Italic,Medium,SemiBold,Bold,Black}.ttf
        └── JetBrainsMono-{Regular,Medium,Bold}.ttf
```

---

## Open Questions for the Developer to Resolve with the Client

1. **Calendly URL** — what's the real booking link?
2. **Newsletter ESP** — ConvertKit? Mailchimp? Resend? Custom backend?
3. **Case study numbers** — are these audited or directional? Add a footnote if directional.
4. **Founder photos** — placeholder SVG glyphs are used. Need real B&W portraits.
5. **Video thumbnails** — need 4 short-form video thumbnails (TikTok/Reels) for the hero carousel, and 3 for MobileShowcase. Or replace with real embeds (TikTok oEmbed, Instagram embed).
6. **Live counter** — keep as decorative random drift, or wire to real "currently running projects" count?
7. **Legal pages** — are Adatkezelési / ÁSZF / Cookie / Impresszum written? If not, who drafts them?
8. **Analytics** — GA4 measurement ID? Meta Pixel ID?
9. **Domain** — `insyncmedia.eu` confirmed?
10. **i18n** — Hungarian-only at launch, or Romanian variant planned (given the "HU↔RO gateway" positioning)?
