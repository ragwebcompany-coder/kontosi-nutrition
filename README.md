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
| `/diaitologos-larisa`, `/diaitologos-tyrnavos` | One local page per real office (`src/app/[area]`, data in `src/lib/areas.ts`) |
| `/perioxes` | Nearby towns with the closest office and straight-line distance |

`sitemap.xml` and `robots.txt` are generated from the same route list, so a new
service in `content.ts` shows up in both without extra work. `NEXT_PUBLIC_SITE_URL`
overrides the canonical host once a real domain exists.

## SEO

- `src/lib/seo.ts`: canonical host, `pageMeta()` for every page, the JSON-LD
  graph (Person + one MedicalBusiness per office + WebSite).
- `src/lib/faq.ts`: visible FAQ and FAQPage come from the same list.
- `sitemap.ts`: bump `SITE_UPDATED` when the text changes.
- `public/googlef2a2b41062114684.html`: Search Console verification
  (info@astramarketing.gr). Do not delete.
- `public/f10eb74e604f4520954b6fb65075d75c.txt`: IndexNow key (Bing, Yandex; Bing feeds
  ChatGPT search and Copilot). After a content change, submit the sitemap URLs to
  https://api.indexnow.org/indexnow with this key. Do not delete.
- Check before every push: `python3 ~/.claude/skills/seo-geo-playbook/scripts/seo_audit.py out` → 0 errors.

## Where things live

- `src/lib/content.ts` holds every business fact (addresses, phones, hours,
  services, credentials). Edit there, never inside components.
- `public/photos/` are the client's own photos, resized and re-encoded from the
  intake folder. The `tyrnavos-*.jpg` set came later (2026-09-17) and is
  colour-balanced and cropped by `tools/prepare-photos.py`. `public/logo.png` is
  the client logo with the background keyed out by `tools/prepare-logo.py`.
- `src/app/icon.png` and `apple-icon.png` are generated from the logo.

## Design lock

- One light theme for the whole page, taken from the logo: paper and warm beige
  grounds, deep green-black type, the apple-heart green (`--color-accent`) on
  labels and rules, and the kidney gold (`--color-gold`) reserved for the single
  primary action. Every text pair clears WCAG AA on the surface it sits on.
- Cards are white on paper or beige, lifted with a shadow tinted to the page hue
  rather than a black drop shadow.
- Manrope for display, Commissioner for body. Both were chosen because they
  carry a proper Greek subset.
- Radius rule: panels and media 24px, pills for anything clickable.
- On small screens `MobileCallBar` pins the phone CTA to the bottom once the
  hero scrolls away; the footer reserves room for it.
- Every animation honours `prefers-reduced-motion`.

## Still missing from the client

- Domain: marialenakontosidiet.gr (Papaki DNS), served by GitHub Pages.
- No online booking (the form said no), so every call to action is a phone call.
- No social profiles, no Google Business listing, no testimonials, no brand
  colours beyond the logo, no video.
- No corporate email address, so there is no contact form; the personal address
  from the form is linked instead.

## Deploy

Static export (`output: "export"`) published to GitHub Pages by
`.github/workflows/pages.yml` on every push to `main`. `public/CNAME` holds the
custom domain.
