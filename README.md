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

### Hostinger VPS release

Build as the site user on a Node 22+ host with
`bash ops/package-release.sh /absolute/path/to/new-release`. This produces a
standalone server and includes the browser assets. Point the `current` symlink
at the verified release and retain the previous target for rollback.

Use `ops/webcamsexsites.service` as the systemd template. Set its user,
working directory and Node binary to the actual VPS values. Put `PORT` (an
unused internal port) and the provider settings in the root-owned
`/etc/webcamsexsites.env` file. Keep the application bound to loopback and
proxy the CloudPanel site to that port. Keep the live API excluded from any
Cloudflare cache rules. Only enable trusted Cloudflare headers if the origin
rejects requests that bypass Cloudflare or the proxy replaces those headers
with independently verified values.

Before switching DNS, verify homepage, category routes, sitemap and static
assets over the staging origin. Verify the live endpoint through Cloudflare
after cutover, including an unavailable provider and a visitor location that
should exclude a room. Never put AWE secrets in a Git commit or a public
environment variable.
