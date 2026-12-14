# Vinyas Interiors - lead collector website

Layout: `public/interior_work_v2/` (one-page site, the ad and SEO page), `public/interior_work_v1/` (original two-page design, not indexed by Google), `public/robots.txt`, `public/sitemap.xml`, `docs/SEM-KEYWORD-PLAN.md` (Google Ads plan), `backend/google-apps-script.gs`.
Only the `public/` folder is served by Vercel (see `vercel.json`). Live URLs: `https://vinyasinterior.com/interior_work_v1/` and `https://vinyasinterior.com/interior_work_v2/`.

## 1. Replace the placeholders (5 minutes)
Run once inside the `public/` folder (edit the values first; the WhatsApp number and the domain are already set). Phone and WhatsApp numbers are never printed on the pages, only the buttons carry them, so only the Call link number (`+910000000000`) needs replacing. Works on Mac/Linux; on Windows use find-and-replace in any editor:

    find . -type f \( -name '*.html' -o -name '*.js' \) -exec sed -i 's#+910000000000#+9198XXXXXXXX#g; s#hello@yourdomain.com#you@yourbiz.com#g; s#instagram.com/yourhandle#instagram.com/yourrealhandle#g' {} +

## 2. Make leads land in your Google Sheet + email
Follow the steps at the top of `backend/google-apps-script.gs`, then paste the URL into `CONFIG.endpoint` in `public/interior_work_v2/assets/js/app.js` (and in the v1 copy if you advertise v1).
Even without it, every lead ends on WhatsApp in one tap (the thank-you button) and is backed up in the visitor's browser.
Also in CONFIG: `ga4Id`, `adsId` + `adsLabels` (Google Ads conversions), `metaPixelId`, `catalogueUrl` (see note), `autoOpenWhatsApp`.

## 3. How leads are captured
Hero form, header/bar "Get Quote", every ceiling card, room cards, 30-second ceiling finder quiz, catalogue form, exit-intent / timed popup (once per visit), final form, sticky Call + WhatsApp bar on mobile, floating WhatsApp on desktop. Fields: name + mobile (validated), UTM and source are saved.

## 4. SEO: what is already done
Buying-intent keywords in the title, H1 and every H2 (false ceiling contractor, installation, cost, quote, POP, gypsum, stretch, wooden, Gurgaon, Delhi NCR), meta + Open Graph, canonical, LocalBusiness + Service catalogue + FAQ + Breadcrumb schema, sitemap, robots, alt text on every image, WebP responsive images, lazy loading, fast static pages, mobile-first (cost, design and installation questions answered in the FAQ and cost section).

## 5. SEO: what you must do (nobody can guarantee #1)
1. Publish on your real domain with HTTPS, then submit `sitemap.xml` in Google Search Console.
2. Create and verify a Google Business Profile (biggest factor for "false ceiling in Gurgaon" searches). Add photos, services, hours, same phone number. Ask real clients for reviews.
3. Replace design-reference images with photos of real completed projects as you get them (Google and customers trust them more). Add real reviews; only mark up reviews that are genuine.
4. Get listings/backlinks (Justdial, Sulekha, IndiaMART, Houzz, local directories) with identical name/phone.
5. Check the 'Areas we serve' list (Gurgaon, Delhi, Noida, Greater Noida, Faridabad, Ghaziabad) and delete any city you do not serve.
6. Run Google Ads using `SEM-KEYWORD-PLAN.md`. Use `/interior_work_v2/?svc=gypsum` style links so each ad group lands on a matching headline. UTM, gclid and the variant are saved with each lead.
7. Replace the privacy policy text with your own if you have one (the included text is a plain template, not legal advice).

## Notes
- The catalogue PDF contains unfilled contact placeholders. Fix it, put it in `assets/`, set `CONFIG.catalogueUrl`; until then the catalogue is sent on WhatsApp.
- Images are labelled as design references (as in your brochure). Keep that wording until you use real project photos.

## 8. Legal pages (needed for Google Ads and Meta Ads)
Pages: `/privacy-policy/`, `/terms-and-conditions/`, `/cookie-policy/`, `/disclaimer/`. Use the Privacy Policy URL in Google Ads, Meta Business and any Meta lead form: `https://vinyasinterior.com/privacy-policy/`.
- They are templates, not legal advice. Have a lawyer check them, and add your full legal business name and registered address in the contact block of each page.
- The contact block uses the same placeholders as the site (`+910000000000` behind the Call link, `hello@yourdomain.com`), so the replace command in section 1 fixes them too.
- Keep them in step with reality: the policy and cookie table list Google Analytics, Google Ads, Meta Pixel and Microsoft Clarity. If you add another tool (for example a chat widget or call tracking), add it to the policy and the cookie table first.
- No cookie consent banner is included. Ask a lawyer whether your audience requires one.
