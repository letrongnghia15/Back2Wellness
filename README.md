# Back To Wellness Chiropractic — Website

A static, mobile-first site for Back To Wellness Chiropractic in Lynnwood, WA. It's plain HTML/CSS/JS with no build step, so it can be hosted on GitHub Pages, Netlify, Cloudflare Pages, or any web host.

## Pages
| File | Purpose |
|---|---|
| `index.html` | Homepage (all 13 sections from the brief) |
| `auto-accident-pip.html` | Auto Accident / PIP page |
| `services/chiropractic-adjustments.html` | **Service page template**: copy for Massage, Rehab, L&I, etc. |
| `conditions/neck-pain.html` | **Condition page template**: copy for Back Pain, Whiplash, Headaches, Sciatica, Shoulder Pain |
| `assets/site.css`, `assets/site.js` | Shared styles and script |
| `assets/logo.png`, `favicon.ico`, `assets/favicon-32.png`, `assets/apple-touch-icon.png`, `assets/mark-512.png` | Clinic logo (transparent) and icons cut from it |
| `assets/dr-jung.webp` / `.jpg` | Doctor photo (black bars trimmed) |
| `assets/og-image.jpg` | 1200×630 social share image (logo + doctor photo) |
| `sitemap.xml`, `robots.txt` | SEO files (add new pages to the sitemap) |

Still to create from the templates: About, New Patients, FAQ and Contact pages, plus the remaining service and condition pages. For now, the nav links About, New Patients and Contact to sections on the homepage.

## Before launch: find and replace
Search the project for `TODO` and `REPLACE`. Placeholders are HTML comments (`<!-- TODO: ... -->`), so they're invisible to visitors and the site looks finished. Links that still need real URLs contain `REPLACE`.

| Search for | Replace with |
|---|---|
| `https://REPLACE-JANE-URL.janeapp.com` | Jane booking link (used by every Book button) |
| `REPLACE-GOOGLE-BUSINESS-PROFILE-LINK` | Google Business Profile URL |
| `REPLACE-GOOGLE-LEAVE-A-REVIEW-LINK` | Google "write a review" link |
| `REPLACE-FORM-ID` | Formspree (or similar) form ID; until it's set, the form shows "not connected yet" instead of pretending to send |
| `TODO: real hours` | Office hours (also update `openingHoursSpecification` in the JSON-LD) |
| `"latitude": "REPLACE"` | Clinic geo coordinates in the JSON-LD |
| `TODO: add languages` | Languages spoken (top bar) |
| `TODO: add real photo` / `TODO: replace this block` | Real photos of the doctor and office (.webp, under ~200 KB, include `width`/`height` and `loading="lazy"` below the fold) |
| Review slots | **Real** Google reviews only, word for word. Add `aggregateRating` schema only with real numbers (see comment in the JSON-LD). |

### Facts to confirm with the clinic
These came from public provider directories (NPI registry and listings), not from the clinic:
- Address **4629 168th St SW, Suite B, Lynnwood, WA 98037** and phone **(425) 741-0600** (consistent across NPI records)
- Doctor: **Dr. Sungjun Jung, D.C.** (one directory listing at this address)
- In practice since **2011** (same listing)
- Languages: one directory lists English, Spanish, Korean, Chinese
- Domain `backtowellnesschiropractic.com` (set in canonical/OG/sitemap URLs)
- Insurance plans, L&I, self-pay, massage/rehab offered, same-week availability

## Notes
- **HIPAA:** the contact form only asks for name, phone, email, a non-clinical reason and preferred contact method. Clinical intake goes through Jane.
- **Copy rules:** no "best", "#1" or guarantees. The PIP facts follow RCW 48.22 ($10k minimum medical benefits, 3-year window, written rejection) and carry a "not legal advice" note.
- **Map:** the Google Maps embed works on the live site. Sandboxed previews may show only the "Open in Google Maps" fallback.
- **Accessibility:** skip link, one H1 per page, visible focus states, 44px+ tap targets, AA contrast, sticky Call/Book bar on phones.

## Deploy on GitHub Pages
Settings → Pages → Source: *Deploy from a branch* → `main` / root. Then point the domain's DNS at GitHub Pages and add a `CNAME` file containing the domain.

## Brand
Colors are taken from the clinic logo: orange `#D9622F` → red `#C4412C`/`#B53B28` gradient, warm charcoal `#2B2523`, soft peach `#F8EEE7`. Legal name used for NAP everywhere: **Back To Wellness Chiropractic Clinic**.
