# NexLayer Private Limited — Company Website

Next.js (App Router) · TypeScript (strict) · Tailwind CSS v4 · Framer Motion · Lucide React.

White and black theme built around the official silver logo, set in DM Sans. There is **no purple or violet**
anywhere in the design tokens.

## Run it

```bash
npm install
cp .env.example .env.local     # optional for local development
npm run dev                    # http://localhost:3000
npm run build && npm start     # production check
```

Requires Node.js 20.9 or newer.

## Pages

`/` Home · `/about` · `/services` · `/industries` · `/products` (+ detail) · `/projects` (+ detail) ·
`/leadership` · `/careers` · `/contact` · `/privacy-policy` · `/terms-and-conditions`

## Where to edit content (no code changes needed)

Everything lives in `src/data/`:

| File | What it controls |
| --- | --- |
| `site.ts` | Company name, tagline, navigation, contact details, **social links** (empty until you add official URLs), `showPlaceholderNotices` switch |
| `reviews.ts` | Google rating, review count, review link, and real customer reviews (empty until you paste them in) |
| `faq.ts` | Home page questions and answers |
| `team.ts` | The 8 people (5 leadership + 3 partners). Add `photo: "/team/name.jpg"` to show an approved portrait |
| `projects.ts` | Portfolio. The 3 entries are **labelled placeholders** — replace with real projects |
| `products.ts` | NexLayer's own products with honest status (Concept / In Development / Beta / Launched). 3 **placeholder** concepts |
| `services.ts`, `industries.ts` | Service and industry content |
| `technologies.ts` | The technology-expertise list |
| `careers.ts` | Open roles (empty = "no open positions" state) |
| `process.ts` | Process steps, principles, core values |

Design tokens (colours, type, buttons) are in `src/app/globals.css`.

## Brand assets (`public/brand/`)

* `logo-mark.svg` — the ribbon mark, traced as vector from your logo image (used for header, footer, favicon).
* `logo-mark-original.png` — the mark cut directly from your original image (transparent PNG), for exact-pixel use.
* `hero-texture.jpg` — the black grain + light-beam background from your image, with the logo removed.
* `nexlayer-logo-reference.jpg` — your original image. `og.jpg` — social share image.

> The SVG is a close hand-trace, not the designer's master file. If you have the original vector logo
> (AI/SVG/PDF), replace `logo-mark.svg` and the paths in `src/components/brand/LogoMark.tsx`.

## Contact form — configure before launch

The form posts to `/api/contact`. It is **not** connected to anything until you set environment variables.
Until then it shows an honest "not available" message (HTTP 503) instead of pretending to send.

1. **Email (Resend):** set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (a sender on a domain verified in Resend), `CONTACT_TO_EMAIL`.
2. **Database (Supabase, optional):** run `supabase/schema.sql` in the SQL editor, then set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
3. Set `NEXT_PUBLIC_SITE_URL` to your real domain.
4. Submit a real test message and confirm it arrives before announcing the form as live.

## Deploy to Vercel

Push to GitHub, import the repo in Vercel, add the environment variables above, deploy.

## Before going live — checklist

- [ ] Replace placeholder **projects** and **products** with real ones (or delete them), then set `showPlaceholderNotices: false` in `site.ts`.
- [ ] Add real email/phone/address (env vars / `site.ts`) and official social URLs.
- [ ] Add approved team portraits to `public/team/` and reference them in `team.ts`.
- [ ] Have a lawyer review the **Privacy Policy** and **Terms** (drafts only) and set governing law.
- [ ] Confirm every technology in `technologies.ts` is genuinely used by the team.
- [ ] Confirm the small "DAAAV" line under the name in the footer logo lockup (from your logo image); set `logoSubline` to `""` in `site.ts` to hide it.
- [ ] Configure and test the contact form (see above).
