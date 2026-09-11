# Μαριαλένα Κοντόση, Διαιτολόγος - Διατροφολόγος

Site for the practice in Λάρισα and Τύρναβος, built from the CLINICBRAIN intake
form of 2026-09-07.

## Stack

Next.js 16 (App Router, fully static) + Tailwind v4 + Motion. Greek-only UI.

## Pages

| Route | What it holds |
| --- | --- |
| `/` | Hero, credentials, the approach, the four service pillars, both offices |
| `/viografiko` | Bio, the three qualifications in full, teaching and affiliations |
| `/ypiresies` | The four pillars as an overview, plus how a session is structured |
| `/ypiresies/[slug]` | One pillar: intro, everything it covers, the session flow |
| `/grafeia` | Both offices with addresses, phones, hours and map links |
| `/epikoinonia` | Phone, email, addresses and the opening hours per office |

`sitemap.xml` and `robots.txt` are generated from the same route list, so a new
service in `content.ts` shows up in both without extra work. `NEXT_PUBLIC_SITE_URL`
overrides the canonical host once a real domain exists.

## Where things live

- `src/lib/content.ts` holds every business fact (addresses, phones, hours,
  services, credentials). Edit there, never inside components.
- `public/photos/` are the client's own photos, resized and re-encoded from the
  intake folder. `public/logo.png` is the client logo with the background keyed
  out by `tools/prepare-logo.py`.
- `src/app/icon.png` and `apple-icon.png` are generated from the logo.

## Design lock

- One dark forest theme for the whole page, sampled from the logo. Gold
  (`--color-accent`) is the only accent; the green lives in the logo itself.
- Manrope for display, Commissioner for body. Both were chosen because they
  carry a proper Greek subset.
- Radius rule: panels and media 24px, pills for anything clickable.
- Every animation honours `prefers-reduced-motion`.

## Still missing from the client

- No domain yet, so the site runs on its Vercel URL.
- No online booking (the form said no), so every call to action is a phone call.
- No social profiles, no Google Business listing, no testimonials, no brand
  colours beyond the logo, no video.
- No corporate email address, so there is no contact form; the personal address
  from the form is linked instead.

## Deploy

    npm run build
    vercel --prod --yes

