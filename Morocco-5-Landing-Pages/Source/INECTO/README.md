# INECTO Golden Ritual

React + TypeScript + Vite, Tailwind CSS, Motion, Lucide.

Run `npm install`, then `npm run dev`. Production: `npm run build`.

All displayed photography now uses 17 independently regenerated campaigns in `public/assets/generated/`, with full-size and 640px WebP variants (34 files). The hero uses a dedicated mobile composition. Original images are preserved in `design-references/originals/`; the website no longer crops the long reference image.

The image model followed the supplied INECTO packaging as reference, but it reinterpreted some label lettering and fine details. These campaign images are illustrative and must not be treated as exact packaging reproductions. Before commercial use, composite approved original packshots or replace product images with verified campaign photography. Before/after images are explicitly illustrative.

No price, delivery promise or unverified INCI list is invented. Comparison visuals are illustrative.

## Orders

The order form has been replaced by WhatsApp click-to-chat. Every order CTA opens `https://wa.me/212662203950` with a French pack-request message prepared in the `whatsappMessage` constant in `src/main.tsx`. Visitors review and send the message themselves in WhatsApp. No order API or contact-data collection form is used.

## Generated assets

Built-in imagegen generated all 17 campaign images. Generation briefs are documented in `design-references/GENERATION-BRIEFS.md`; source master locations in `design-references/generated-sources.json`. `python scripts/convert-campaign-webp.py` converts masters into WebP variants and validates decoding. WebP sizes and dimensions are in `public/assets/generated/manifest.json`.

## Typography

Packaging-inspired type uses Times New Roman / Times / Liberation Serif for the INECTO wordmark, collection headings and editorial accents, paired with Arial / Helvetica for labels and body copy. This approximates the supplied classic Roman packaging lettering; no original brand font file was supplied. No external font download is required.
