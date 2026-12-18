# Vinyas Interiors: Google Ads (SEM) + SEO keyword plan

A starting plan for the single page. Check volumes and competition in Google Keyword Planner before spending; do not assume there is no competition.

## 1. One page, many ad groups (message match = better Quality Score)
The page headline, intro, form and WhatsApp message change to match the ad group when you add `?svc=` to the ad's final URL. Search engines still see one page (the canonical tag points to the clean page URL).

| Ad group | Final URL | Headline the visitor sees |
|---|---|---|
| Core: contractor / quote / cost | `https://www.vinyasinterior.com/interior_work_v2/` or `/interior_work_v2/?svc=cost` | False Ceiling Contractors & Designers / False Ceiling Cost & Quote |
| Gypsum | `/interior_work_v2/?svc=gypsum` | Gypsum False Ceiling Contractors |
| POP | `/interior_work_v2/?svc=pop` | POP False Ceiling Work & Design |
| Stretch | `/interior_work_v2/?svc=stretch` | Stretch Ceiling Installation |
| Wooden | `/interior_work_v2/?svc=wooden` | Wooden False Ceiling Work |
| Cove / LED lighting | `/interior_work_v2/?svc=cove` | Cove Lighting False Ceiling Design |
| Living room | `/interior_work_v2/?svc=living` | Living Room False Ceiling Design |
| Bedroom | `/interior_work_v2/?svc=bedroom` | Bedroom False Ceiling Design |
| Kitchen | `/interior_work_v2/?svc=kitchen` | Kitchen False Ceiling Work |
| Pooja room | `/interior_work_v2/?svc=pooja` | Pooja Room Ceiling Design |
| Office / clinic / shop | `/interior_work_v2/?svc=office` | Office False Ceiling Contractors |

Use Google Ads auto-tagging (gclid) and add `utm_term={keyword}` to the URL suffix. The page stores gclid, UTM and the variant with every lead, so you know which keyword produced each enquiry.

## 2. Keywords (start with phrase and exact match; avoid broad until you have conversion data)
**Core (highest intent):** false ceiling contractor in gurgaon, false ceiling contractors near me, false ceiling work in gurgaon, false ceiling installation gurgaon, false ceiling designer gurgaon, false ceiling company gurgaon, false ceiling contractor delhi ncr, ceiling contractor gurgaon, false ceiling quote, false ceiling cost gurgaon, false ceiling price per sq ft gurgaon, false ceiling rate gurgaon

**Gypsum:** gypsum false ceiling contractor gurgaon, gypsum ceiling installation gurgaon, gypsum board ceiling work, gypsum false ceiling cost

**POP:** pop false ceiling gurgaon, pop ceiling work near me, pop false ceiling contractor, pop false ceiling cost

**Stretch:** stretch ceiling installation gurgaon, stretch ceiling cost, stretch ceiling contractor

**Wooden:** wooden false ceiling gurgaon, wooden ceiling contractor, wooden slat ceiling installation

**Cove / lighting:** cove lighting false ceiling, false ceiling with led lights gurgaon, cove ceiling design contractor

**By room:** living room false ceiling design gurgaon, bedroom false ceiling design, kitchen false ceiling work, pooja room ceiling design

**Commercial:** office false ceiling contractor gurgaon, grid ceiling contractor, clinic false ceiling, showroom false ceiling, restaurant false ceiling design

**Other cities (only if you really serve them):** false ceiling contractor in noida / delhi / faridabad / ghaziabad

**Second priority (separate campaign, lower budget):** interior designers in gurgaon, interior design company gurgaon, home interior designer gurgaon

## 3. Negative keywords (add at account level)
free, diy, how to, tutorial, video, youtube, pdf, images, wallpaper, jobs, vacancy, hiring, course, training, wholesale, manufacturer, supplier, dealer, distributor, material only, gypsum board price, pop powder, ceiling fan, ceiling light, ceiling paint, ceiling repair, leakage, seepage, waterproofing, cleaning, second hand, rental

## 4. Responsive search ad (character limits checked)
**Headlines (max 30 characters):**

1. False Ceiling Contractor  (24)
2. False Ceiling in Gurgaon  (24)
3. False Ceiling Designers NCR  (27)
4. Get a False Ceiling Quote  (25)
5. Gypsum & POP Ceiling Work  (25)
6. Design + Installation, 1 Team  (29)
7. 3D Views Before We Build  (24)
8. Itemised Quotes, No Surprises  (29)
9. Cove, Wood & Stretch Ceilings  (29)
10. Ceilings for Homes & Offices  (28)
11. Quote on WhatsApp Today  (23)
12. Gurgaon & Delhi NCR Ceilings  (28)
13. Ceiling Designs for Every Room  (30)
14. Lighting & AC Planned In  (24)
15. Send Room Details, Get Quote  (28)

**Descriptions (max 90 characters):**

1. Gypsum, POP, cove, wooden & stretch false ceilings. Design and installation by one team.  (88)
2. See your ceiling in 3D before we build. Itemised quote with no hidden lines.  (76)
3. Homes, offices, clinics & shops in Gurgaon & Delhi NCR. Get a quote on WhatsApp or call.  (88)
4. Lighting, AC ducts and sprinklers planned in. Paint-ready finish. Send room details.  (84)

Pin headline 1 or 2 to position 1 so the core keyword always shows. Swap the specific service into headline 1 per ad group (for example "Gypsum False Ceiling Work", "Stretch Ceiling Installation"). Avoid claims you cannot prove: best, number one, cheapest, lowest price, years of experience, or "free", unless they are true and you can back them.

## 5. Extensions
Call (your number); sitelinks (Ceiling Designs `/#ceilings`, Services `/#services`, Cost `/#cost`, FAQ `/#faq`); callouts (Design + Installation, 3D Before We Build, Itemised Quotes, One Team Start To Finish); structured snippet "Types": Cove, Tray, Coffered, Stretch, POP, Wooden Slat, Backlit. Add Location once your Google Business Profile is verified.

## 6. Conversion tracking (do this before you scale spend)
1. In Google Ads, Goals > Conversions, create three website actions: Lead form submit, WhatsApp click, Call click. Copy the conversion ID (AW-xxxxxxxxx) and each label.
2. Put them in `assets/js/app.js`: `adsId` and `adsLabels: { lead, whatsapp, call }`. Also add `ga4Id` and link GA4 to Google Ads.
3. Test with Tag Assistant: submit the form, tap WhatsApp, tap Call, and confirm each fires once.
Treat a WhatsApp click as a lead, but judge campaigns by real conversations and site visits; note lead quality in your sheet.

## 7. Campaign settings that protect budget
Location: Gurgaon and the specific NCR areas you serve, with the option "Presence" (people in the location). Ad schedule: when someone can answer calls and WhatsApp. Start with Maximize Conversions or manual CPC, then move to target CPA after about 30 conversions. Check the Search Terms report weekly and add negatives. Reply fast: speed decides lead value.

## 8. Quality Score checklist (what the page already does)
Keyword in the H1 and first paragraph (changes per ad group), the same words in the form and WhatsApp message, one clear action (get a quote), mobile-first layout with a sticky Call / WhatsApp bar, fast-loading images, privacy policy link, visible contact details (replace the placeholders first), and content that answers cost, design, materials, process and areas.
