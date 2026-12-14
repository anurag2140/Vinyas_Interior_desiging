# Vinyas_Interior_desiging

Lead-generation websites for Vinyas Interiors (false ceiling work in Gurgaon and Delhi NCR).

| URL | Folder | What it is |
|---|---|---|
| `/interior_work_v1/` | `public/interior_work_v1` | Original two-page design (home + false ceiling guide). Set to noindex. |
| `/interior_work_v2/` | `public/interior_work_v2` | One-page site built for Google Ads and SEO. This is the indexed page. |

Legal pages (shared by both, noindex, linked from every footer and form):
`/privacy-policy/`, `/terms-and-conditions/`, `/cookie-policy/`, `/disclaimer/` (folders in `public/`, style in `public/assets/legal.css`).

The root URL `/` redirects (307) to `/interior_work_v2/`.

## Deploy on Vercel
Framework Preset: Other. Build Command: empty. Output Directory: `public` (already set in `vercel.json`).

## Docs
- `docs/README-SETUP.md`: placeholders, lead capture setup, SEO checklist
- `docs/SEM-KEYWORD-PLAN.md`: Google Ads ad groups, keywords, negatives, ad copy
- `backend/google-apps-script.gs`: receiver that saves leads to a Google Sheet and emails you
