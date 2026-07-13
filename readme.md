# GGOps Design System

**GGOps** is a gaming-center operations platform — session billing, checkout, shifts, invoices, products, and reporting for PlayStation cafés, PC lounges, billiards halls, and simulator/VR centers. It replaces the counter notebook and disconnected spreadsheets with one system for the whole venue, built with equal fluency in English and Arabic (RTL).

The visual identity is **Precision Console**, approved 11 July 2026 (v1.0): a dark console foundation, crisp Control Cyan for action/focus, and Signal Amber reserved for live/time-sensitive state. The logo is two nested geometric G forms — the outer G is venue-wide operational control, the inner G is the active game/session inside it.

## Sources provided

This system was built from brand/planning documents only — **no codebase or Figma file was attached**. If you have the product repository or a Figma file, attach it and this system can be extended with real UI kit recreations (see Caveats).

- `uploads/Brand_and_Design_System.md` — canonical brand strategy, Precision Console tokens, typography, logo rules, component/accessibility/motion principles (referenced internally as `plans/Brand_and_Design_System.md`)
- `uploads/Roadmap.md` — delivery status; confirms the Flutter POS app and marketing landing page are the two product surfaces, both largely unbuilt/unstyled with this identity as of 2026-07-11
- `uploads/README.md` — brand asset package index (referenced internally as `public/brand/README.md`)
- `uploads/GGOps_Brand_Guidelines_v1.pdf` — 12-page visual guidelines deck
- `uploads/GGOps_Logo_Quick_Use.pdf` — 1-page quick reference
- `uploads/FONT_AND_ICON_SOURCES.md` — type/icon sourcing notes
- `uploads/ggops-primary-color-3x.png` — the only logo asset file actually delivered to this project (full-color horizontal lockup, transparent PNG)

## Products

1. **Marketing landing page** (web) — public-facing site; positioning, pricing, sign-up.
2. **Flutter POS / cashier app** — station grid, sessions, checkout, shifts, invoices, reports; the primary daily-use surface, English/Arabic parity required.

Neither product's real code or Figma was available to this project, so no UI kit screen recreations are included here — see Caveats.

## Content fundamentals

- **Tone:** direct, concrete, operational. Prefer "Track every session and close every shift accurately" to abstract claims such as "Revolutionize your business."
- **Lead with outcomes**, not features: faster checkout, accurate billing, controlled shifts, reliable reports, and visibility across the center.
- Avoid exaggerated superlatives, unexplained technical terms, and promises that are not supported by the current product.
- **Buttons describe the result**: use short headings and action labels — "Start free," "See pricing."
- **Arabic is a first-class voice, not a translation.** Arabic copy must be professionally written for the intended market, preserving meaning and tone rather than following English word order literally. The Latin product name stays **GGOps** even inside Arabic copy.
- **Brand line:** "Good game. Good operations." — the phrase gamers already know, turned into an operator promise that every session, sale, shift, and report ends cleanly and confidently.
- **No emoji observed or specified anywhere in the brand materials.** Treat copy as emoji-free unless told otherwise.
- **Five qualities every word should carry:** Control, Speed, Trust, Regional fluency, Gaming discipline (energy without looking like a game or esports badge).
- Casing: product name is always exactly `GGOps` — never `GG Ops`, `GGOPS`, or `GgOps`.

## Visual foundations

- **Colors:** dark console foundation (Ops Ink `#0B1020` → Console `#111A2E` → Panel `#17233B`, Line `#2A3855` borders) with a light counterpart (Paper `#F6F8FC`). Control Cyan `#28D7E6` is the *only* general primary-action color — one dominant action per view/section. Signal Amber `#FFB547` is reserved for live sessions, timers, and rare marketing conversion accents; it must never compete as a second primary. Success/Warning/Error are distinct from both. Semantic color is always paired with a label or icon, never color alone.
- **Type:** IBM Plex Sans (Latin) / IBM Plex Sans Arabic (Arabic), same weight scale (400/500/600/700) and same type scale in both scripts for equal hierarchy. IBM Plex Mono only for aligned invoice references and diagnostic identifiers — never for prices/totals. Body text floor is 16/24; never shrunk to fit a card.
- **Spacing:** 8px base grid with a 4px half-step: `4, 8, 12, 16, 24, 32, 48, 64, 96`.
- **Radius signals hierarchy:** 6px small controls → 10px cards/fields → 16px feature surfaces → 24px major marketing panels → full pill for chips/avatars.
- **Backgrounds:** flat solid fields only (Ink/Console/Panel/Paper/White). No gradients, no photographic full-bleed hero treatment specified, no hand-drawn illustration or repeating texture/pattern in the source material.
- **Elevation:** border/surface-color change is preferred over shadow. Cashier cards and tables stay flat for fast scanning; only a raised overlay (dialog, popover) gets `0 12px 32px rgb(3 8 20 / 24%)`.
- **Borders:** 1px default; focus indication is a distinct 3px Control Cyan ring, not a border-color swap.
- **Animation:** purposeful only — 120ms direct feedback, 180ms standard transitions, 260ms deliberate panel/dialog transitions. No motion is required to understand state; any continuous decorative motion must be subtle and must stop under `prefers-reduced-motion`. No bounce/spring easing specified — use the standard ease curve.
- **Hover/press states:** hover lightens Cyan slightly (primary buttons) or raises to the next surface tone (ghost/ghost-on-panel); press darkens/deepens. No opacity-fade press effect or scale-shrink press effect is specified — states are communicated by surface and border color, consistent with "prefer border/surface changes to diffuse shadows."
- **Transparency/blur:** not specified in the source material — avoid glass/blur effects; they read as decoration competing with operational status, which the brand explicitly warns against.
- **Imagery color vibe:** the brand explicitly avoids "neon gamer stock photography," RGB-lit portraits, and empty device mockups. Product imagery should show credible, calm, anonymized station grids/cashier flows/invoices/reports — not moody or oversaturated gaming aesthetics. No production photography was supplied to this project.
- **Cards:** flat panel, 10px radius, 1px Line border, Panel background on dark or White on light — no colored left-border accent, no drop shadow at rest.
- **Layout rule:** one visually dominant action per screen/section; decoration never competes with operational status.
- **RTL:** Arabic sets `dir="rtl"` at the root; use logical CSS properties; mirror only reading-direction arrows (never universal symbols or the logo); isolate embedded Latin identifiers (invoice numbers, URLs, currency codes) so bidi reordering can't scramble them.

## Iconography

- **System:** one consistent rounded-outline family, 2px optical stroke weight. **Lucide** (ISC License) is explicitly approved for web and is what this system links via CDN in component demos.
- **No proprietary icon font, sprite sheet, or custom SVG icon set was supplied** — nothing to copy in beyond the single logo PNG.
- Icons support comprehension; they don't replace essential text for unfamiliar actions. Icon-only controls (see `IconButton`) require an accessible name.
- **No emoji, no unicode glyphs as icons** — not specified anywhere in the brand materials as an approach.
- Flutter should pick one equivalent rounded-outline family and use it exclusively — never mix icon sets on one platform.

## Fonts — sourcing note

IBM Plex Sans / IBM Plex Sans Arabic / IBM Plex Mono are the officially specified families (not a substitution). No local font binaries were included in the upload, so `tokens/fonts.css` loads them from Google's official hosted CDN (`fonts.googleapis.com`) rather than vendored `.woff2` files. This is functionally identical for any consumer with network access. **If you'd rather vendor the binaries** (for fully offline builds or stricter asset control), pull the SIL-licensed files from the [official IBM Plex repository](https://github.com/IBM/plex) or their Google Fonts family pages and swap `tokens/fonts.css` for local `@font-face` rules — flag this to the design system owner if you make that change.

## Logo

Only one asset was actually delivered into this project: `assets/logos/ggops-primary-color.png` (full-color horizontal lockup, transparent background). The brand package documentation (`uploads/README.md`) describes a much larger delivered set — SVG variants (light/dark/symbol/wordmark/one-color/Arabic-context), favicons, app icons, social artwork, and editable masters under a `public/brand/` folder in the product repository — but none of those files were included in this upload. Do not attempt to recreate them; ask for the actual files if you need a dark-optimized SVG, a favicon, or a monochrome print variant.

Non-negotiable rules (see `guidelines/brand-logo*.card.html` for visual specimens): never stretch, rotate, recolor, outline, add glow/shadow, or place on busy imagery; the wordmark is always exactly `GGOps`; the approved Arabic descriptor (منصة إدارة مراكز الألعاب) accompanies but never replaces the Latin wordmark; minimum lockup width 112px screen / 30mm print, minimum symbol width 20px screen / 6mm print (use the one-color symbol at 16px).

## Components

Standard set, since no codebase or Figma inventory was supplied for this brand (per design-system authoring rules, a from-scratch set was built and sized to GGOps' described needs — a cashier/dashboard product plus a marketing site). Grouped by concern:

- **core/** — `Button`, `IconButton`
- **forms/** — `Input`, `Select`, `Checkbox`, `Radio`, `Switch`
- **feedback/** — `Badge`, `Tag`, `StatusPill`, `Toast`, `Tooltip`
- **navigation/** — `Tabs`
- **overlay/** — `Dialog`
- **data-display/** — `Card`

### Intentional additions

- `StatusPill` (dot + label) — not named in the brand doc, but directly implements its explicit rule that "color must never be the only signal for selection, error, availability, sync state, or permission state" and that "statuses use consistent labels and symbols across station, shift, invoice, booking, subscription, and sync surfaces."
- `IconButton` — a thin wrapper enforcing the brand's accessible-name requirement for icon-only controls; not a distinct visual concept but worth isolating so it isn't skipped.

## Caveats — please read

- **No codebase or Figma was attached to this project.** Everything here comes from planning/brand documents. There is no UI kit (no Flutter cashier screens, no landing page recreation) because the source material explicitly instructs against fabricating operational screens before a real build exists, and this system's own rules forbid inventing UI kit screens without a source to copy. **If you attach the product repository or a Figma file, I can build real UI kit recreations of the cashier app and marketing site next.**
- The component set is a standard/from-scratch inventory (Button, Input, Card, etc.) — not verified against real product code, since none exists to check against yet.
- Only one logo file (the full-color PNG) was actually uploaded; the documented SVG/icon/social asset package was not included. Attach `public/brand/` (or equivalent) if you'd like those brought in.
- Fonts are CDN-loaded (Google Fonts), not vendored locally — see the Fonts section above if you need offline binaries.
- Arabic type and RTL specimens are illustrative; they haven't been reviewed by a native Arabic speaker for the sample copy shown.

**Ask:** tell me what to prioritize next — attach the Flutter/web codebase or a Figma file for real UI kit recreation, or point me at specific screens/flows to design fresh against these foundations. I can also tighten any of the foundation cards (colors, type, motion) if something here doesn't match your intent.

## Index

- `styles.css` — root stylesheet; `@import`s everything below
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `radius.css`, `shadow.css`, `motion.css`, `fonts.css`
- `components/components.css` — shared component styles (referenced by className, tokens only)
- `components/core/` — Button, IconButton
- `components/forms/` — Input, Select, Checkbox, Radio, Switch
- `components/feedback/` — Badge, Tag, StatusPill, Toast, Tooltip
- `components/navigation/` — Tabs
- `components/overlay/` — Dialog
- `components/data-display/` — Card
- `guidelines/` — foundation specimen cards: colors (base/semantic/text-pairings), type (display/body/Arabic), spacing, radius, shadow, motion, brand logo (light/dark), iconography
- `assets/logos/ggops-primary-color.png` — the one delivered logo asset
- `SKILL.md` — portable skill definition for use in Claude Code
# ggops-design
