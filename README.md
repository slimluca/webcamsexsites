# WebcamSexSites.com

Next.js affiliate review hub for live webcam platforms.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000

### Live directory

Live cards load after the age confirmation. Provider errors are isolated by platform.

- BongaCams uses campaign 777506 by default. Override with `BONGACAMS_CAMPAIGN`.
- Chaturbate uses campaign LnrJ2 by default. Override with `CHATURBATE_WM`.
- LiveJasmin requires `AWE_PS_ID` and `AWE_ACCESS_KEY` as server-side settings.
- Set `TRUST_CLOUDFLARE_HEADERS=1` only when requests must pass through a trusted proxy that removes spoofed visitor headers. Forward visitor IP, country and region code. Chaturbate uses visitor IP, and LiveJasmin applies the provider's country and US state exclusions.
- Put the approved per-category editorial paragraphs in the `editorial` array in `src/lib/categories.ts`. Remove the category's `draft` flag once its copy is ready. Draft categories remain browseable but are excluded from the sitemap and marked noindex.
- Provider tags are available as filters when present in the returned batch. Provider result limits and visitor filtering affect available listings.
