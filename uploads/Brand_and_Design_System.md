# GGOps Brand Identity & Design System

> **Status:** Brand strategy and the **Precision Console** visual identity are approved. The production package is delivered under [`public/brand/`](../public/brand/); applying it to the existing landing and Flutter products remains platform implementation work.
> **Canonical for:** GGOps brand voice, positioning, visual identity, tokens, typography, logo usage, bilingual and RTL behavior, interaction, accessibility, and brand-asset requirements.
> **Related plans:** [Product Specification](./Product_Specification.md) · [Landing Page Plan](./Landing_Page_Plan.md) · [Flutter POS Implementation Plan](./Flutter_POS_Implementation_Plan.md) · [Roadmap](./Roadmap.md)

This is the source of truth for how GGOps should think, sound, look, and behave across the marketing site, Flutter applications, documents, social artwork, and future product surfaces. Product scope, commercial tiers, and feature behavior belong in the [Product Specification](./Product_Specification.md). Implementation details belong in the platform plans. Work status belongs only in the [Roadmap](./Roadmap.md).

---

## 1. Brand foundation

### Name and category

- The product name is **GGOps**. Use that exact capitalization in prose, navigation, metadata, invoices, app-store listings, and artwork.
- The preferred category description is **gaming-center operations platform** or, when more explanation is useful, **gaming-center management platform**.
- GGOps serves operators of PlayStation cafés, PC lounges, billiards halls, simulator and VR centers, and mixed gaming venues.

### Positioning

GGOps replaces the counter notebook and disconnected spreadsheets with one operational system for sessions, billing, shifts, invoices, products, reporting, and business oversight. Its clearest differentiators are operational reliability, Arabic and English parity, and support for the realities of gaming-center work rather than generic retail abstractions.

The brand should communicate:

- **Control:** the operator understands what is happening now and what happened during each shift.
- **Speed:** common cashier actions feel immediate and uncomplicated.
- **Trust:** money, time, permissions, and historical records are handled carefully.
- **Regional fluency:** Arabic is a first-class experience, not an English interface mirrored at the end.
- **Gaming energy with business discipline:** recognizably built for gaming venues without looking like a game, esports team, or toy.

A new visual identity should express these five qualities. It is not required to reuse any specific color, mood, or motif from earlier work — a different aesthetic direction is acceptable, and encouraged, as long as it still reads as "built for gaming-venue operators" rather than a generic SaaS or generic AI-product look.

### Target audience

- **Primary buyer/operator:** owners and managers of small-to-mid gaming venues (PlayStation cafés, PC lounges, simulator/VR centers, billiards halls, mixed venues), often price-sensitive, time-constrained, and currently running the business on notebooks, spreadsheets, or legacy point-of-sale tools not built for gaming-session billing.
- **Daily user:** cashiers and shift staff who need fast, low-friction, low-error checkout during busy walk-in traffic — the interface must favor speed and clarity over visual flourish.
- **Regional context:** the product must feel equally native to Arabic-speaking and English-speaking operators; neither language experience should read as a secondary or translated afterthought.

### Competitive and industry context

GGOps is positioned against generic retail point-of-sale software (not built for session/time-based billing) and informal tooling (paper, spreadsheets, ad hoc timers) rather than against consumer gaming brands or esports organizations. The visual identity should avoid two failure modes: looking like an undifferentiated business-SaaS dashboard, and looking like a consumer gaming or esports brand. The right territory is operational, credible, and specific to gaming-venue work.

### Voice and copy

- Be direct, useful, and concrete. Prefer "Track every session and close every shift accurately" to abstract claims such as "Revolutionize your business."
- Lead with operator outcomes: faster checkout, accurate billing, controlled shifts, reliable reports, and visibility across the center.
- Avoid exaggerated superlatives, unexplained technical terms, and promises that are not supported by the current product.
- Use short headings and action labels. Buttons should describe the result, such as "Start free" or "See pricing."
- Arabic copy must be professionally written for the intended market. It should preserve meaning and tone rather than follow English word order literally.
- Keep the Latin product name **GGOps** unchanged inside Arabic copy unless an approved Arabic wordmark is introduced later.

---

## 2. Precision Console visual identity

**Precision Console** combines technical clarity, gaming familiarity, and operational restraint. It uses a dark console-like foundation, crisp cyan for control, and amber for live or time-sensitive state. The mood is confident and modern without relying on neon spectacle, gradients, glow, or esports imagery.

### Color palette

| Token | Value | Role |
|---|---|---|
| Ops Ink | `#0B1020` | Primary dark foundation; primary text on light surfaces |
| Console | `#111A2E` | Raised dark surface |
| Panel | `#17233B` | Cards and secondary dark panels |
| Line | `#2A3855` | Borders and dividers on dark surfaces |
| Paper | `#F6F8FC` | Primary light surface |
| White | `#FFFFFF` | High-emphasis text on dark surfaces |
| Muted/Dark | `#B7C3D9` | Secondary text on Ops Ink |
| Muted/Light | `#52627C` | Secondary text on Paper |
| Control Cyan | `#28D7E6` | Primary action, selection, active navigation, and focus |
| Signal Amber | `#FFB547` | Live sessions, timers, warning-adjacent emphasis, and rare conversion accents |
| Success | `#2DD4A7` | Confirmed completion or healthy state |
| Warning | `#F6C85F` | Attention required without failure |
| Error | `#FF6B7A` | Destructive, failed, invalid, or critical state |

Control Cyan is the only general primary-action color. Signal Amber must not create a competing second primary action; use it for time, live state, warnings, or a rare marketing accent. Semantic colors always pair with a label, icon, or shape.

Confirmed WCAG contrast pairs include Paper on Ops Ink `17.81:1`, White on Ops Ink `18.93:1`, Muted/Dark on Ops Ink `10.66:1`, Control Cyan with Ops Ink `10.78:1`, Signal Amber with Ops Ink `10.78:1`, Error on Ops Ink `6.88:1`, and Muted/Light on Paper `5.81:1`. Do not infer that every palette combination is safe; use documented semantic pairings.

### Shape, spacing, border, and elevation

- Use an 8-pixel base grid with a 4-pixel half-step. The shared spacing scale is `4, 8, 12, 16, 24, 32, 48, 64, 96`.
- Radius signals hierarchy: `6px` small controls, `10px` cards and fields, `16px` feature surfaces, `24px` major marketing panels, and full rounding only for pills or avatars.
- Default borders are `1px`. Focus indication is a `3px` Control Cyan ring with sufficient separation from the component edge.
- Prefer border and surface changes to diffuse shadows. A raised overlay may use `0 12px 32px rgb(3 8 20 / 24%)`; cashier cards and tables remain flat enough for quick scanning.
- One screen or section has one visually dominant action. Decoration never competes with operational status.

### Functional constraints

- Text and icon color combinations must meet WCAG 2.2 AA contrast for their size and weight, for every pairing a platform introduces.
- Color must never be the only signal for selection, error, availability, sync state, or permission state. Pair it with text, iconography, shape, or another perceivable cue.
- Neutral, primary, destructive/error, success, and warning meanings use their documented tokens consistently.
- Cashier workflows must remain legible under varied ambient light and quick glances. Financial documents use the one-color black identity and remain legible on monochrome thermal hardware.
- Platforms consume the shared values from [`public/brand/tokens/`](../public/brand/tokens/) rather than inventing per-component values. The JSON file is the platform-neutral source; CSS and Dart files are implementation references.

---

## 3. Typography and language

### Approved type system

- **IBM Plex Sans** is the Latin interface and marketing family.
- **IBM Plex Sans Arabic** is the Arabic interface and marketing family.
- Use weights `400` for body copy, `500` for UI emphasis, `600` for headings, and `700` for display headings. Do not synthesize unavailable weights.
- **IBM Plex Mono** is optional for aligned invoice references, device identifiers, and diagnostic values. It is not the default face for prices or totals.
- Obtain the families from the official IBM Plex distribution or Google Fonts and retain their SIL Open Font License files with any redistributed binaries.

| Role | Desktop default | Compact default | Weight |
|---|---:|---:|---:|
| Display | `48/56` | `40/48` | 700 |
| H1 | `40/48` | `32/40` | 700 |
| H2 | `32/40` | `28/36` | 600 |
| H3 | `24/32` | `22/30` | 600 |
| Body | `16/24` | `16/24` | 400 |
| Label | `14/20` | `14/20` | 600 |
| Caption | `12/16` | `12/16` | 400 |

### Functional typography requirements

- Select the family from the active locale. Do not use the Arabic face merely as a decorative accent inside an English interface, or vice versa.
- Maintain a semantic hierarchy: one page-level heading, section headings, component headings, body copy, labels, and captions.
- Use weight and size before using color to create hierarchy. Avoid long passages in bold.
- Body text must remain comfortable at common mobile and desktop sizes. Never shrink supporting copy solely to fit a card.
- Prices, dates, times, invoice references, and identifiers require locale-aware formatting. Preserve their meaning when surrounding text changes direction.

### Bilingual parity

- English and Arabic must expose the same product meaning, actions, legal qualifications, and feature scope.
- Shared dictionary or localization schemas must remain structurally identical across locales; a new user-facing key is incomplete until both languages have approved copy.
- Do not concatenate translated fragments to form sentences. Use complete localized messages with parameters.
- Keep product names, plan identifiers, URLs, codes, and technical identifiers stable where translation would make them ambiguous.

### RTL behavior

- Set language and direction at the document or application root: English is `lang="en" dir="ltr"`; Arabic is `lang="ar" dir="rtl"`.
- Prefer logical layout properties and direction-aware alignment. Do not build a separate visual hierarchy for RTL.
- Mirror directional affordances such as previous/next arrows when their meaning follows reading direction. Do not mirror universal or non-directional symbols.
- Isolate embedded Latin identifiers, phone numbers, URLs, currency codes, and invoice references when mixed-direction rendering could reorder them.
- Test Arabic at realistic string lengths. Translation must not be forced into English-sized controls by truncation.

---

## 4. Component principles

These behavioral and UX rules apply to web and Flutter through the Precision Console visual language.

### Actions and navigation

- A view should have one visually dominant action. Secondary actions use a visually subordinate treatment.
- Button labels describe an action or destination. Icon-only controls require an accessible name and a familiar icon.
- Navigation state must be visible without depending only on color.
- Links remain links and buttons remain buttons; do not style one semantic role as the other without preserving correct behavior.

### Forms and feedback

- Labels remain visible; placeholders are examples or hints, not substitutes for labels.
- Validation appears close to the field, explains how to recover, and is announced to assistive technology where supported.
- Loading, empty, permission-denied, offline, failed-sync, and retry states are designed states rather than incidental error strings.
- Destructive and financially consequential actions require clear wording and an appropriate confirmation or authorization step.

### Cards, tables, and data

- Cards group one coherent concept. Avoid nested decoration that obscures hierarchy.
- Financial figures show currency and preserve the distinction between sales, payments, refunds, drawer cash, and estimates.
- Tables need meaningful headers and a small-screen strategy; horizontal clipping without an affordance is not acceptable.
- Statuses use consistent labels and symbols across station, shift, invoice, booking, subscription, and sync surfaces.

### Icons and imagery

- Use one consistent rounded-outline icon family with an optical `2px` stroke. Lucide is approved for the web implementation; Flutter should select one equivalent family and use it consistently.
- Icons support comprehension and do not replace essential text in unfamiliar actions.
- Product imagery shows credible station grids, cashier flows, invoices, and reports with anonymized realistic data. Avoid generic gamer stock photography, RGB-lit portraits, empty device mockups, and staged esports scenes.
- Every meaningful image needs localized alternative text; purely decorative images use empty alternative text or the platform equivalent.

### Tenant invoice branding

Growth and Business may apply organization identity to customer documents: approved organization logo, legal/business name, address, tax identity, and an optional invoice accent color. Tenant branding is confined to exported/printed document surfaces unless a later product decision expands it; it does not recolor the cashier application or replace GGOps navigation identity. The document generator validates contrast, provides a safe fallback, and retains financial legibility in monochrome thermal output.

---

## 5. Accessibility and motion

### Accessibility baseline

- Target WCAG 2.2 AA for public web and core application workflows.
- All functionality must be available from a keyboard or the platform's non-pointer input model.
- Focus order follows the visual and reading order. Focus indicators remain highly visible regardless of the chosen background treatment.
- Use semantic headings, landmarks, labels, lists, tables, and native controls before adding ARIA or custom gestures.
- Menus, accordions, dialogs, toggles, and disclosure controls expose their name, role, state, and relationships.
- Interactive targets should be at least 44 by 44 CSS pixels or the platform-equivalent touch target unless spacing provides an equally usable target.
- Zoom, larger text, and longer Arabic strings must not hide actions or information.

### Motion principles

- Motion explains hierarchy or state; it is never required to read content or complete a task.
- Use `120ms` for direct feedback, `180ms` for standard state transitions, and `260ms` for deliberate panel or dialog transitions. Avoid simultaneous decorative motion across the whole viewport.
- Scroll reveals run once and do not delay access to content.
- Any continuous decorative motion must be subtle and stop when reduced motion is requested.
- Web implementations must respect `prefers-reduced-motion`. Flutter implements the equivalent platform accessibility setting.
- Reduced-motion mode removes nonessential translation, scale, parallax, autoplay, and stagger effects while preserving immediate state feedback.

---

<a id="logo-development-brief"></a>

## 6. Logo and production assets

### Logo concept

The Precision Console mark contains two nested geometric G forms. The outer G represents the operational system: venue-wide control, continuity, and oversight. The inner G represents the active game or session inside that controlled system. Their terminal bars evoke station lanes and console navigation without using a literal controller.

The custom outlined wordmark preserves the exact capitalization **GGOps** and shares the monoline, rounded-terminal construction of the symbol. It must never be re-typeset with a font.

### Approved logo forms

- The **primary horizontal lockup** is the default for navigation, marketing headers, documents, and partner placement.
- The **standalone symbol** is for application icons, favicons, avatars, compact navigation, and places where the brand name is already visible.
- The **wordmark-only form** is for narrow horizontal contexts where the symbol would become too small.
- The **one-color black form** is mandatory for monochrome, fax, stamp, and thermal-receipt output. The white form is for approved dark fields.
- The full-color mark uses Control Cyan for the outer G, Signal Amber for the inner G, and Ops Ink or White for the wordmark. The symbol remains recognizable when both G forms use one color.
- The approved Arabic-context descriptor is **منصة إدارة مراكز الألعاب**. It accompanies but never replaces or translates the Latin GGOps wordmark.

### Clear space and minimum size

- Define `x` as the height of the inner G terminal. Keep at least `1x` of clear space on every side of a lockup or symbol.
- Minimum horizontal lockup width is `112 CSS px` on screen or `30 mm` in print.
- Minimum standalone symbol width is `20 CSS px` on screen or `6 mm` in print.
- At `16px`, use the one-color symbol and avoid the two-color distinction. The favicon exports are optically checked for that size.
- Do not place the logo on busy photography. Use a solid Ops Ink, Console, Paper, White, or comparably quiet approved field.

### Prohibited modifications

- Do not stretch, compress, rotate, crop, redraw, outline, add glow, add shadow, or place the mark in another container shape.
- Do not swap Control Cyan and Signal Amber, recolor the inner G arbitrarily, apply gradients, or lower part of the mark's opacity.
- Do not separate the two G forms as independent decorative marks.
- Do not write `GG Ops`, `GGOPS`, `GgOps`, or an Arabic transliteration in place of the approved wordmark.
- Do not place tenant branding beside GGOps in a way that implies a shared or replacement brand. Tenant identity remains inside the documented invoice area.

### Delivered package

The package root is [`public/brand/`](../public/brand/). [`README.md`](../public/brand/README.md) is the operational asset index.

| Asset family | Delivered output |
|---|---|
| Vector logo system | Light/dark horizontal, symbol, wordmark, black, white, one-color, and Arabic-context SVG files |
| Editable and print masters | Outlined editable SVG, vector print-master PDF, full guidelines PDF, and one-page usage PDF |
| Raster logo system | Transparent horizontal, symbol, and wordmark PNGs at 1x/2x/3x plus 2x Arabic-context PNGs |
| Browser icons | Multi-size `favicon.ico`; 16, 32, and 48px PNGs; 180px Apple touch icon |
| App icons | 1024px master, practical iOS size suite, and Android adaptive foreground/background assets for five densities |
| Social media | English and Arabic 1200x630 Open Graph artwork, 1024px avatar, 1500x500 cover, and editable screenshot-frame templates |
| Design tokens | Platform-neutral JSON, CSS custom properties, and Flutter/Dart reference values |

Flutter should copy the approved master assets into its own documented asset root rather than exporting visually different variants. Generated files are derivatives; update the sources in [`scripts/`](../scripts/) and regenerate them instead of editing an export by hand.

### Asset status

| Asset | Status | Current interpretation |
|---|---|---|
| Palette, type system, and interface tokens | Approved and delivered | Precision Console v1.0; application adoption is pending |
| Primary logo, symbol, and wordmark | Approved and delivered | Production SVG, PNG, and PDF masters are under `public/brand/` |
| Favicon and application-icon suite | Approved and delivered | Browser, iOS, and Android adaptive variants are ready for platform integration |
| Open Graph and social artwork | Approved and delivered | English and Arabic art plus avatar and cover are ready for integration |
| Product screenshots | Awaiting product captures | The existing marketing image remains provisional; do not fabricate operational screens before a current build exists |
| Landing and Flutter adoption | Not implemented in this package phase | Replace legacy tokens, fonts, placeholders, metadata, and app assets in platform-scoped work |

Task ownership, sequencing, and completion evidence for unfinished assets live in the [Roadmap](./Roadmap.md); this table records design maturity, not execution status.

---

## 7. Governance

### Authority boundaries

- This document owns brand strategy, approved visual tokens, logo behavior, and functional/accessibility design rules.
- The [Product Specification](./Product_Specification.md) owns product positioning details, feature availability, plan entitlements, and commercial decisions.
- The [Landing Page Plan](./Landing_Page_Plan.md) owns the web implementation contract.
- The [Flutter POS Implementation Plan](./Flutter_POS_Implementation_Plan.md) owns Flutter architecture and delivery sequencing.
- The [Roadmap](./Roadmap.md) owns all action status and completion evidence.

### Change process

Any token, typeface, logo, or shared interaction change must be treated as a system change:

1. State the user or brand problem and the surfaces affected.
2. Validate English, Arabic, LTR, RTL, contrast, keyboard, and reduced-motion behavior as applicable.
3. Update this document and every affected platform token or shared component in the same delivery unit.
4. Replace or deprecate old assets explicitly; do not leave unnamed alternatives for teams to choose between.
5. Record implementation work and completion evidence in the Roadmap rather than adding task checklists here.

Precision Console v1.0 is the canonical visual identity. A future identity change must replace the affected canonical values and derivatives explicitly rather than adding a parallel optional theme.

### Asset control

- Preserve editable vector masters; generated PNG, WebP, ICO, and store exports are derivatives.
- Filenames include purpose and variant, not subjective labels such as `logo-final-final`.
- Never stretch, recolor, outline, rotate, crop, or add effects to the logo outside approved variants.
- Third-party agencies and AI-generated explorations are proposals until a human owner approves the final geometry, rights, and source files.
- Photograph and screenshot releases must be checked for customer data, personal information, and licensed third-party content before publication.

---

## 8. Definition of design-system completeness

The design system is healthy when a new web or Flutter screen can be built without inventing a new color, type hierarchy, radius, button hierarchy, status treatment, or RTL convention; when English and Arabic expose equivalent behavior; and when the approved logo and asset package works from a 16-pixel favicon through store and social media artwork.

Implementation-specific examples may live beside platform components, but any rule intended to apply across platforms belongs here.
