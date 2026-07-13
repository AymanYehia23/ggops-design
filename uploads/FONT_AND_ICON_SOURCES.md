# Typeface and icon sources

The GGOps Precision Console system specifies these open-source families:

- IBM Plex Sans for Latin interface and marketing typography.
- IBM Plex Sans Arabic for Arabic interface and marketing typography.
- IBM Plex Mono for selected aligned identifiers and diagnostic values only.

Obtain current font binaries and the SIL Open Font License from the [official IBM Plex repository](https://github.com/IBM/plex) or their Google Fonts family pages. Do not commit a subset without retaining its license and confirming that every required Arabic and Latin glyph is present.

The web implementation may use [Lucide](https://lucide.dev/) as its consistent rounded-outline icon family under the ISC License. Flutter should select one equivalent family and use it consistently; it must not combine unrelated icon sets on one platform.

The custom GGOps wordmark is outlined geometry. It is not IBM Plex Sans text and must never be recreated by typing `GGOps` in a font.
