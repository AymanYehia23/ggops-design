---
name: ggops-design
description: Use this skill to generate well-branded interfaces and assets for GGOps, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

GGOps is a gaming-center operations platform (session billing, checkout, shifts, invoices, reporting for PlayStation cafés, PC lounges, billiards halls, simulator/VR centers). Its visual identity is "Precision Console": a dark console foundation, Control Cyan (#28D7E6) as the only primary-action color, Signal Amber (#FFB547) reserved for live/timed state, IBM Plex Sans / IBM Plex Sans Arabic typography, an 8px spacing grid, and hierarchy-signaling corner radii (6/10/16/24px). Full detail, tone-of-voice rules, and every token live in README.md.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out of `assets/` and reference `styles.css` + `components/` to create static HTML files for the user to view. If working on production code, copy assets and read the rules here to become an expert in designing with this brand.

No UI kit (real product screen recreations) is included — no codebase or Figma file was available when this system was built. If the user needs a real screen (cashier POS, landing page), ask them to attach the product repository or Figma file rather than inventing one from scratch; the brand's own guidelines explicitly warn against fabricating operational screens before a current build exists.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.
