# Dev Tools Hub

A collection of free, fast, privacy-first developer utilities that run entirely in your browser.

Live site: **[dev-tools-hub.website](https://dev-tools-hub.website)**

## Tools

14 client-side tools — no data sent anywhere:

- **JSON Formatter** — format, validate, minify
- **JWT Decoder** — decode header, payload, expiry
- **UUID Generator** — UUID v4, single or bulk
- **Base64 Encoder/Decoder** — text ↔ Base64
- **URL Encoder/Decoder** — percent encoding
- **Timestamp Converter** — Unix ↔ date
- **JSON to YAML / TypeScript** — format conversion
- **Regex Tester** — live match highlighting
- **Text Diff Checker** — line-by-line compare
- **SQL Formatter** — beautify queries
- **Hash Generator** — MD5, SHA-1, SHA-256, SHA-384, SHA-512
- **Color Converter** — HEX ↔ RGB ↔ HSL ↔ HSV
- **Markdown Preview** — live Markdown → HTML

## Stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS 3
- Deployed on Vercel

## Local development

```bash
npm install
npm run dev
```

Opens at [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run start
```

## Environment variables

All are optional. Create `.env.local`:

```
NEXT_PUBLIC_SITE_URL=https://dev-tools-hub.website

# Analytics (choose one or both)
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=dev-tools-hub.website
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Google Search Console verification
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=your-verification-code

# AdSense (once approved)
NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-xxxxxxxxxxxxxxxx
NEXT_PUBLIC_ADSENSE_SLOT_BELOW_TOOL=xxxxxxxxxx
NEXT_PUBLIC_ADSENSE_SLOT_BELOW_FAQ=xxxxxxxxxx
NEXT_PUBLIC_ADSENSE_SLOT_GENERIC=xxxxxxxxxx
```

## Architecture

Tools are config-driven. To add a new tool:

1. Add entry to [lib/tools.js](lib/tools.js)
2. Create `app/<slug>/page.js` using `ToolPageLayout`
3. Create `components/<tool>/<Tool>.js` as the interactive component

The navbar, footer, homepage grid, and sitemap pick it up automatically.

## License

MIT — build whatever you want from this. No attribution required.
