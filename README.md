# Vinyas_Interior_desiging

Lead-generation websites for Vinyas Interiors (false ceiling work in Gurgaon and Delhi NCR).

| URL | Folder | What it is |
|---|---|---|
| `/interior_work_v1/` | `public/interior_work_v1` | Original two-page design (home + false ceiling guide). Set to noindex. |
| `/` and `/interior_work_v2/` | `public/interior_work_v2` | One-page site built for Google Ads and SEO. This is the indexed page (canonical is the root). |
| `/interior_work_v3/` | `public/interior_work_v3` | Editorial redesign (dark, serif, large imagery). Reuses v2 images. Quote form sends the enquiry to WhatsApp. Set to noindex until it replaces the homepage. |

Legal pages (shared by both, noindex, linked from every footer and form):
`/privacy-policy/`, `/terms-and-conditions/`, `/cookie-policy/`, `/disclaimer/` (folders in `public/`, style in `public/assets/legal.css`).

To make v3 the homepage, point the rewrite in `vercel.json` to `/interior_work_v3/index.html` and remove its noindex tag.

The root URL `/` shows the v2 page directly (a rewrite in `vercel.json`, no redirect). v2's canonical tag points to `https://www.vinyasinterior.com/`, so Google treats the root as the homepage. `/interior_work_v2/` still works and is used for ad links.

## Deploy on Vercel
Framework Preset: Other. Build Command: empty. Output Directory: `public` (already set in `vercel.json`).

## Docs
- `docs/README-SETUP.md`: placeholders, lead capture setup, SEO checklist
- `docs/SEM-KEYWORD-PLAN.md`: Google Ads ad groups, keywords, negatives, ad copy
- `docs/GOOGLE-ADS-CAMPAIGN-PLAN.md`: full Delhi NCR Google Ads campaign plan (campaigns, areas, keywords, ad bank, assets, image analysis). Files in `docs/google-ads/` and `docs/ad-assets/`
- `backend/google-apps-script.gs`: receiver that saves leads to a Google Sheet and emails you
