# Ribat · رباط

**Run your stable like a command post.** A complete bilingual (English/Arabic,
full RTL) stable-management studio for small boarding stables and riding
schools that runs entirely in the browser — no backend, no build step, no
accounts, no tracking.

**Live canonical URL:** https://2mzya.github.io/Ribat/
**Version:** 2026.12.01 · **BY MOHAMAD Z**

**Who it is for:** owners and managers of small boarding stables and riding
schools (roughly 3–60 horses) who today run on paper, memory and WhatsApp
threads. Their problem: missed vaccinations and farrier visits, feed guessed
by the scoop, boarding invoices argued over chat, and school horses quietly
overworked. Ribat closes each of those gaps in one studio.

## The 9 modules

1. **Command dashboard** — horses in stable, stall occupancy, overdue and
   due-this-week health items, unpaid invoices, collected revenue, weekly
   lessons and daily feed cost, plus needs-attention and next-7-days lists.
2. **Horse registry** — name, owner, breed, sex, age, weight, stall, status,
   temperament, workload and monthly board; live search, status filter,
   add / edit / remove.
3. **Health calendar** — vaccination, deworming, farrier, dental, vet check
   and blood-test records with type-aware default intervals, automatic
   next-due dates, overdue badges and one-tap "done today" rescheduling.
4. **Feeding studio** — transparent ration model from body weight and five
   workload levels: total feed, hay/concentrate split, per-meal amounts and
   daily/monthly cost, with editable feed prices.
5. **Feed-room shopping list** — hay and concentrate aggregated across the
   whole stable per day, week and 30 days, with copy-to-clipboard.
6. **Boarding & billing** — monthly board plus itemised extras turned into a
   clean printable invoice; paid/unpaid tracking, collected, outstanding and
   this-month summaries.
7. **Lessons & arena timetable** — weekly grid by day with rider, instructor,
   horse and duration; clash warnings and a configurable maximum
   working-hours-per-day guardrail for school horses.
8. **Daily rounds** — morning/evening checklists generated from the actual
   horses, stalls and due health items, with progress tracking and printing.
9. **Weight & condition** — heart-girth/body-length weight estimator,
   1–9 body-condition scoring with plain-language verdicts, measurement
   history and a canvas weight-trend chart.

Plus: sample stable on first load, JSON backup export/import, full EN/AR
toggle with RTL switching, a 9-card stablekeeping guide, FAQ, two clearly
marked ad slots, SEO meta / Open Graph / JSON-LD, `sitemap.xml`,
`robots.txt`, responsive and keyboard-accessible UI. All data stays in
localStorage on the user's device.

## Tech

Vanilla HTML/CSS/JS only — zero dependencies, no build step, no backend.
Google Fonts (Fraunces, Manrope, IBM Plex Sans Arabic — all SIL OFL) are
the only external assets. User data never leaves the device.

## Run locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Deploy

Push to `main` and enable GitHub Pages with **GitHub Actions** as the
source. `.github/workflows/pages.yml` checks out the repo, configures
Pages, uploads the site artifact and deploys it.

## Files

- `index.html` — page shell, SEO/OG/JSON-LD
- `assets/style.css` — design system (deep green, brass, cream, RTL aware)
- `assets/app.js` — all 9 modules, sample stable, i18n, ration/health models
- `sitemap.xml`, `robots.txt` — canonical `https://2mzya.github.io/Ribat/`
- `.github/workflows/pages.yml` — Pages deployment
- `LICENSE` — proprietary, all rights reserved (see sale exception)
- `SALES_LISTING.md` — sale details

## License

Proprietary — see `LICENSE`. Upon completed purchase, full ownership of
the codebase transfers to the buyer under the sale exception in `LICENSE`.

BY MOHAMAD Z
