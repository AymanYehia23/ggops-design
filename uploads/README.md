# GGOps brand package - Precision Console

Version 1.0, approved direction 11 July 2026.

The identity uses two nested geometric G forms. The outer G represents operational control across the venue; the inner G represents the active game or session. Their terminal bars suggest station lanes and console navigation. The mark is deliberately recognizable in one color before cyan and amber are applied.

## Choose the right asset

| Need | Preferred file |
|---|---|
| Light navigation or document | `svg/ggops-primary-color-light.svg` |
| Dark navigation | `svg/ggops-primary-color-dark.svg` |
| Small UI, favicon, avatar | `svg/ggops-symbol-color.svg` |
| Single-color print or thermal receipt | `svg/ggops-primary-black.svg` |
| Reversed single-color use | `svg/ggops-primary-white.svg` |
| Wordmark without symbol | `svg/ggops-wordmark-ink.svg` |
| Arabic descriptor context | `svg/ggops-arabic-context-light.svg` or `-dark.svg` |
| Editable construction master | `source/ggops-logo-master-editable.svg` |
| English/Arabic link preview | `social/og-en-1200x630.png` / `og-ar-1200x630.png` |
| Apple/iOS application icon | `icons/ios-app-icon-*.png` |
| Android adaptive icon | foreground PNG for density + `#0B1020` background |

Transparent raster exports are supplied at 1x, 2x, and 3x in `png/`. SVG remains the preferred delivery format wherever supported.

## Non-negotiable rules

- Preserve clear space equal to the inner G terminal height, defined as `x` in the guidelines.
- Minimum horizontal lockup width: 112 CSS px on screen or 30 mm in print.
- Minimum symbol width: 20 CSS px on screen or 6 mm in print. Use the simplified one-color symbol at 16 px.
- Never recolor the inner G independently except with Signal Amber on an approved Ink/Console or light neutral background.
- Never rotate, stretch, outline, add glow, add a drop shadow, or place the mark on a noisy image.
- The name is always `GGOps`. Do not use `GG Ops`, `GgOps`, `GGOPS`, or an Arabic transliteration as the wordmark.
- The approved Arabic descriptor is `منصة إدارة مراكز الألعاب`; it does not replace the Latin GGOps wordmark.

## Package structure

- `svg/`: production vector lockups and variants.
- `png/`: transparent horizontal, symbol, and wordmark exports.
- `icons/`: favicon, Apple/iOS, and Android adaptive assets.
- `social/`: English/Arabic Open Graph art, avatar, and cover.
- `source/`: editable outlined source master.
- `tokens/`: platform-neutral JSON plus CSS and Flutter token references.
- `docs/`: full guidelines and one-page quick-use PDF.

The generation source is `scripts/generate-brand-assets.mjs`. Generated assets should not be hand-edited; update the source geometry and regenerate the package.

