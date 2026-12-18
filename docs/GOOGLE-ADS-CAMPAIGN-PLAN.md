# Vinyas Interiors: Google Ads campaign plan for ceiling design across Delhi NCR

Prepared 18 December 2026 for the one page site `vinyasinterior.com`. Everything here is for the Google Ads **Search** network. It builds on the older `docs/SEM-KEYWORD-PLAN.md` and replaces it where they differ.

Files that go with this plan:

| File | What it is |
|---|---|
| `docs/google-ads/keywords.csv` | 3,751 keywords, one per row, with campaign, ad group and match type |
| `docs/google-ads/responsive-search-ads.csv` | 48 ready to import responsive search ads (15 headlines, 4 descriptions, 2 paths, final URL, pins). Matches Google Ads Editor column names |
| `docs/google-ads/negative-keywords.csv` | 102 account level negatives plus 14 per campaign negatives |
| `docs/ad-assets/` | 10 landscape (1200x628) and 11 square (1200x1200) ad images cut from your best site images, plus a square logo |


Every headline, description, sitelink, callout and snippet in this plan was checked by script against Google's length limits and for claims the page cannot back up.

## Contents

1. The short answer
2. Fix these before you spend a rupee
3. What the research says (and what it could not find)
4. Campaign structure
5. Locations: every area you asked for
6. Keywords
7. Negative keywords
8. Responsive search ads: the full headline and description bank
9. Ready ads for each ad group
10. Ad assets: sitelinks, callouts, snippets, images
11. Manual analysis: which site assets are best
12. Campaign settings
13. Budget and bidding
14. Launch order
15. Weekly routine and what to test
16. Risks and honest limits
17. Sources

---

## 1. The short answer

- **Build six campaigns, not one.** Four capture people ready to hire (Gurgaon, Delhi, Faridabad + Noida + Ghaziabad, and NCR "near me" plus design searches). One low bid campaign collects the pure "ideas and images" traffic. One later campaign covers interiors, your second priority.
- **Start small.** The full build has 48 ad groups and 3,751 keywords. Phase 1 launches 28 ad groups and about 2,370 keywords. The rest goes live as data comes in (section 14).
- **Optimise for leads, not clicks.** You asked for traffic, and every campaign here sends it to the one page. But a click that never messages you is wasted money, so the goal in the account is a lead: a form submit, a WhatsApp tap or a call tap.
- **The two strongest things the page can say** are "3D views before we build" and "itemised quote". Almost every ad leads with one of them plus the exact service and city the searcher typed.
- **Your best images** are the coffered living room, the coffered wood close up, the living room cove, the master bedroom, the wooden slat ceiling and the kitchen slat ceiling (section 11). Seven of your 23 ceiling pictures are poor ad material, mainly because they are diagrams or blank surfaces.

## 2. Fix these before you spend a rupee

Most of these are on your pending list already. They decide whether ad money turns into leads you can measure.

| # | Blocker | Why it matters | Fix |
|---|---|---|---|
| 1 | **Conversion tracking is not installed** | Without it Google cannot learn which clicks became leads, and you cannot use Maximize Conversions or target CPA. You would be buying clicks blind | Create GA4 and Google Ads conversion actions (lead form, WhatsApp click, call click). Put the IDs into `app.js` (`ga4Id`, `adsId`, `adsLabels`). Test with Tag Assistant |
| 2 | **Form leads may not reach you** | The lead endpoint in `app.js` is still empty. A visitor who submits the form is handed to WhatsApp, and the lead only reaches you if they send that message | Deploy the Google Apps Script receiver, paste the URL into `CONFIG.endpoint`, set `NOTIFY_EMAIL` |
| 3 | **Confirm `vinyasinterior.com` opens the page** | Ads need a working final URL on your own domain. Canonical and sitemap already point there | Open it on mobile data, check the padlock, check `/?svc=gypsum` |
| 4 | **Vercel plan** | Vercel Hobby is for non-commercial use. Paid ads make it commercial | Move to Pro before spending |
| 5 | **Advertise `/interior_work_v2/` only** | v1 has no Ads conversion tracking, no `?svc=` message match and no privacy dialog | Do not send ads to v1 |
| 6 | **Be ready to answer** | Local service leads go cold fast | Decide who replies on WhatsApp and picks up calls between 8 am and 10 pm. Reply within 5 minutes |
| 7 | **Real project photos** | Your site pictures are design visuals, not photos of finished jobs (see section 16) | Photograph two or three completed ceilings and use them in ads and on the page as soon as you can |
| 8 | **Google Business Profile** | Unlocks location assets and local trust. You do not have one yet | Create and verify it. Add reviews later |


## 3. What the research says (and what it could not find)

I checked Google's own help pages and policy pages. Details and links are in section 17.

**Responsive search ads (RSA)**

- Up to **15 headlines** (30 characters each) and **4 descriptions** (90 characters each), plus two optional URL path fields of 15 characters each. Google shows up to 3 headlines and 2 descriptions at a time and tests combinations. Google advises giving as many as you can.
- **Pinning** a headline to a position reduces how many combinations can serve and can lower ad strength. Google does not recommend it for most advertisers, and says that if you must pin, pin several different versions to the same position. This plan pins only three keyword headlines to position 1 in the hire campaigns, so the searched service and city always appear and Google still chooses among three.
- Campaign level headlines and descriptions do not count toward ad strength, so write them in the ads.

**Assets (formerly extensions)**

| Asset | Limit or rule | How this plan uses it |
|---|---|---|
| Sitelink | Link text 25 characters. Two optional description lines, 35 characters each, and both must be filled if you use either. The same link text cannot be used twice. Add at least 4 so they can show | 16 sitelinks with descriptions |
| Callout | 25 characters each. Up to 10 can show | 16 callouts |
| Structured snippet | Header from a fixed list, up to 10 values per header. Google suggests 12 characters or fewer for mobile | 3 snippets (Types, Service catalog, Neighborhoods) |
| Image asset | Landscape 1.91:1 (600x314 minimum, 1200x628 recommended), square 1:1 (300x300 minimum, 1200x1200 recommended), PNG or JPG up to about 5 MB. Keep key content in the centre 80%. Google recommends at least 4 unique images | Ready crops at the recommended sizes in `docs/ad-assets/` |


Image assets are not available to every account on day one. Google lists conditions such as an account open for more than 60 days, a good policy history and active text ads with spend in the last 28 days. Plan to add images in week 5 or later.

**Locations**

- Google's default is **Presence or interest**: people in the area, regularly there, or showing interest in it. **Presence** limits ads to people physically in or regularly in the area. Google generally recommends the broader setting on Search, but also says Presence suits some cases.
- Radius targeting needs at least 1 km. Target types vary by country. Google's examples for India are states and union territories such as Delhi, and the help page does not confirm postal codes for India. Check the picker in your own account (see section 5).

**Match types and bidding**

- Exact gives the most control but the least reach. Phrase sits in the middle. Broad is Google's default and works best with Smart Bidding and conversion tracking. Without conversion data, stay on exact and phrase. This plan uses exact and phrase everywhere except the low bid research campaign.
- For lead generation Google suggests goals such as "qualified lead" or "request a quote", at least 15 conversions of that action in 30 days before leaning on automated bidding, and spam protection such as reCAPTCHA (your form already has a honeypot field).

**What I could not find**

- **No usable cost per click figures** for false ceiling or interior design keywords in Gurgaon or Delhi NCR. The searches returned directories (IndiaMART, HomeTriangle, NoBroker, Design Cafe) and a few agency pages, none with CPC data. I did not invent any. Open **Keyword Planner** with Gurgaon and Delhi NCR as the location and read the bid ranges before you set budgets.
- **No search volumes.** Same answer: Keyword Planner.
- Several of those directories rank for ceiling terms, so this is a contested market. The ads are your way past them for now.

## 4. Campaign structure

All six campaigns target the same footprint: Gurugram, Delhi, Faridabad, Noida, Greater Noida and Ghaziabad. The **city in the keyword** decides which campaign serves, so a person in Dwarka searching "false ceiling contractor gurgaon" still sees the Gurgaon ad. Splitting by keyword city gives each city its own budget, its own message and its own numbers.

| Campaign | Catches | Ad groups | Keywords | Bidding | Launch | Budget share |
|---|---|---|---|---|---|---|
| **Ceiling | Gurgaon | Hire** | Hire intent. Searches that name Gurgaon or Gurugram, a locality or a sector | 15 | 1322 | Maximize Conversions after 15+ conversions (manual CPC before) | Phase 1 | 40% |
| **Ceiling | Delhi | Hire** | Hire intent. Searches that name Delhi, New Delhi or a Delhi neighbourhood | 16 | 1222 | Same | Phase 1 | 25% |
| **Ceiling | Faridabad Noida Ghaziabad | Hire** | Hire intent for Faridabad, Noida, Greater Noida, Ghaziabad | 8 | 888 | Same | Phase 1 | 15% |
| **Ceiling | NCR | Near Me & Design Intent** | "Near me", "Delhi NCR", design searches for hall and bedroom, Hindi and Hinglish | 5 | 156 | Same | Phase 1 (Hindi later) | 15% |
| **Ceiling | NCR | Design Research (low bid)** | Ideas, images, catalogue and "types of" searches. Feeds remarketing, not leads | 2 | 80 | Maximize Clicks with a CPC cap | Phase 2 | 5% |
| **Interiors | Gurgaon & NCR** | Interior designers, turnkey, villa and office interiors. Your 20% second priority | 2 | 83 | Manual CPC, then Maximize Conversions | Phase 3 | Carve out of the above once ceilings produce leads |


Ad group naming is `CITY | Topic`: for example `GGN | Gypsum`, `DEL | South Delhi`. Each ad group has one RSA with its own landing variant (`?svc=gypsum` swaps the page headline, intro, form interest and WhatsApp message to match the ad).

**Keep research traffic apart from hire traffic.** The research campaign bids on "images" and "types of" searches. Those words are negatives in the three city hire campaigns (see `negative-keywords.csv`), so the two never compete for the same search.

## 5. Locations: every area you asked for

**In the Google Ads location picker, add these six targets** (search each name, pick the city level):

Gurugram, Delhi, Faridabad, Noida, Greater Noida, Ghaziabad.

Then open **Location options** and choose **Presence: people in or regularly in your targeted locations** for the hire campaigns. You serve on site, and a small budget should not go to people who only searched about Gurgaon from another city. Test "Presence or interest" later if you want flat buyers who live elsewhere. Google's own stat that the broader setting lifts conversions comes from travel, real estate and education, so do not assume it applies to you.

If you also serve Sonipat, Bahadurgarh, Manesar or other towns, add them only when you can actually go there. Your page lists Gurgaon, Delhi, Noida, Greater Noida, Faridabad and Ghaziabad as served areas, so I kept to those.

**Neighbourhood level:** Google's picker does not give you every sector or colony in India as a target. So the neighbourhoods below work through **keywords and ad copy** ("false ceiling contractor sector 57 gurgaon", "false ceiling in vasant vihar delhi"), not through the location picker. You can also drop a radius target (minimum 1 km) around a hot area and raise or lower bids after you have data.

| Area | Neighbourhoods covered by keywords |
|---|---|
| **Gurgaon premium** | DLF Phase 1, DLF Phase 2, DLF Phase 3, DLF Phase 4, DLF Phase 5, Golf Course Road, Golf Course Extension Road, Sushant Lok, South City 1, South City 2, Nirvana Country, Palam Vihar, Cyber City, MG Road, Ardee City, Malibu Towne |
| **Gurgaon new belt** | Sohna Road, Dwarka Expressway, New Gurgaon, Manesar, Badshahpur, Udyog Vihar |
| **Gurgaon sectors** | Sectors 14, 15, 21, 22, 23, 28, 31, 39, 40, 43, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 61, 62, 63, 65, 66, 67, 69, 70, 71, 72, 77, 81, 82, 83, 84, 85, 86, 88, 89, 90, 92, 93, 99, 102, 103, 104, 106, 107, 108, 109, 110, 111, 112, 113, 114 |
| **South Delhi** | Greater Kailash, Vasant Vihar, Vasant Kunj, Defence Colony, Saket, Hauz Khas, Safdarjung Enclave, Lajpat Nagar, Malviya Nagar, Chhatarpur, Mehrauli, Green Park, Panchsheel Park, Friends Colony, Kalkaji, Nehru Place, Jor Bagh, Sundar Nagar |
| **West Delhi** | Dwarka, Janakpuri, Rajouri Garden, Punjabi Bagh, Paschim Vihar, Vikaspuri, Uttam Nagar, Tilak Nagar, Patel Nagar, Kirti Nagar, Moti Nagar, Najafgarh |
| **North Delhi** | Rohini, Pitampura, Model Town, Civil Lines, Shalimar Bagh, Ashok Vihar, Kamla Nagar, Narela |
| **East Delhi** | Preet Vihar, Mayur Vihar, Laxmi Nagar, Vivek Vihar, Patparganj, Anand Vihar, Shahdara, Dilshad Garden |
| **Central Delhi** | Karol Bagh, Connaught Place, Lutyens Delhi, Rajinder Nagar, Chanakyapuri, RK Puram, Lodhi Colony |
| **Faridabad** | Sector 15, Sector 16, Sector 17, Sector 21, Sector 28, Sector 29, Sector 31, Sector 37, Sector 46, Sector 75, Sector 81, Sector 82, Sector 84, Sector 85, NIT, Old Faridabad, Ballabgarh, Greenfield Colony, Neharpar, Surajkund, Charmwood Village, Ashoka Enclave, Sainik Colony, Greater Faridabad |
| **Noida and Greater Noida** | Sector 18, Sector 44, Sector 50, Sector 62, Sector 63, Sector 75, Sector 76, Sector 77, Sector 78, Sector 93, Sector 104, Sector 105, Sector 107, Sector 110, Sector 120, Sector 121, Sector 128, Sector 137, Sector 143, Sector 150, Greater Noida West, Noida Extension, Alpha Greater Noida, Beta Greater Noida, Gamma Greater Noida, Knowledge Park, Gaur City, Jaypee Greens, Techzone 4, Yamuna Expressway |
| **Ghaziabad** | Indirapuram, Vaishali, Vasundhara, Kaushambi, Raj Nagar Extension, Crossings Republik, Sahibabad, Mohan Nagar, Siddharth Vihar, Shipra Suncity, Loni, Govindpuram, Nehru Nagar, Kavi Nagar, Rajendra Nagar |


**Languages:** target English and Hindi. A real share of ceiling searches are typed in Hinglish ("false ceiling kitna kharcha", "pop design hall") or Devanagari. Those sit in the `NCR | Hindi & Hinglish` ad group, which is Phase 2 so you can first confirm that your team can reply in Hindi.

## 6. Keywords

**3,751 keywords** in `docs/google-ads/keywords.csv`. Columns: Campaign, Ad group, Keyword, Criterion Type. The file imports into Google Ads Editor (Account > Import > Paste text or from file).

How they are built:

- **Services**: contractor, installer, designer, company, work, installation, cost, price, rate per sq ft, quote, estimate.
- **Materials**: gypsum, POP, stretch, wooden and slat, PVC and WPC panels, acoustic, grid, cassette, baffle, metal, cove and LED lighting.
- **Rooms and spaces**: living room, hall, drawing room, bedroom, kids room, kitchen, pooja room, dining, bathroom, office, clinic, showroom, shop, restaurant, cafe, salon, gym, school, banquet.
- **Cities and neighbourhoods** from section 5, written as "service city" and "service in city" so both word orders match.
- **Near me, NCR and design intent**: "false ceiling near me", "pop design for hall", "modern false ceiling design", "false ceiling design for 2bhk flat".
- **Hindi and Hinglish** plus Devanagari terms.
- **Interiors** as the second priority.

**Match types.** Phrase for everything. Exact is added only to the highest intent groups (contractor, cost, near me, interiors). The research campaign uses phrase and broad because it runs on a low CPC cap and exists to learn what people search.

**Do not load all of it at once.** Start with the Phase 1 ad groups and read the search terms report after two weeks.

<details><summary>Ad group list with keyword counts and launch phase</summary>

| Campaign | Ad group | Keywords | Launch |
|---|---|---|---|
| Ceiling | Gurgaon | Hire | GGN | Contractor & Work | 128 | Phase 1 |
| Ceiling | Gurgaon | Hire | GGN | Cost & Quote | 98 | Phase 1 |
| Ceiling | Gurgaon | Hire | GGN | Gypsum | 32 | Phase 1 |
| Ceiling | Gurgaon | Hire | GGN | POP | 40 | Phase 1 |
| Ceiling | Gurgaon | Hire | GGN | Stretch | 36 | Phase 1 |
| Ceiling | Gurgaon | Hire | GGN | Wooden | 40 | Phase 1 |
| Ceiling | Gurgaon | Hire | GGN | Cove & LED | 44 | Phase 1 |
| Ceiling | Gurgaon | Hire | GGN | Living Room | 32 | Phase 1 |
| Ceiling | Gurgaon | Hire | GGN | Bedroom | 28 | Phase 1 |
| Ceiling | Gurgaon | Hire | GGN | Kitchen | 20 | Phase 2 |
| Ceiling | Gurgaon | Hire | GGN | Pooja Room | 20 | Phase 2 |
| Ceiling | Gurgaon | Hire | GGN | Office & Commercial | 68 | Phase 2 |
| Ceiling | Gurgaon | Hire | GGN | Premium localities | 192 | Phase 1 |
| Ceiling | Gurgaon | Hire | GGN | New Gurgaon & Sohna Road | 72 | Phase 1 |
| Ceiling | Gurgaon | Hire | GGN | Sectors | 472 | Phase 2 |
| Ceiling | Delhi | Hire | DEL | Contractor & Work | 128 | Phase 1 |
| Ceiling | Delhi | Hire | DEL | Cost & Quote | 98 | Phase 1 |
| Ceiling | Delhi | Hire | DEL | Gypsum | 32 | Phase 1 |
| Ceiling | Delhi | Hire | DEL | POP | 40 | Phase 1 |
| Ceiling | Delhi | Hire | DEL | Stretch | 36 | Phase 2 |
| Ceiling | Delhi | Hire | DEL | Wooden | 40 | Phase 2 |
| Ceiling | Delhi | Hire | DEL | Cove & LED | 44 | Phase 2 |
| Ceiling | Delhi | Hire | DEL | Living Room | 32 | Phase 1 |
| Ceiling | Delhi | Hire | DEL | Bedroom | 28 | Phase 1 |
| Ceiling | Delhi | Hire | DEL | Kitchen | 20 | Phase 2 |
| Ceiling | Delhi | Hire | DEL | Pooja Room | 20 | Phase 2 |
| Ceiling | Delhi | Hire | DEL | Office & Commercial | 68 | Phase 2 |
| Ceiling | Delhi | Hire | DEL | South Delhi | 216 | Phase 1 |
| Ceiling | Delhi | Hire | DEL | West Delhi | 144 | Phase 1 |
| Ceiling | Delhi | Hire | DEL | North & East Delhi | 192 | Phase 2 |
| Ceiling | Delhi | Hire | DEL | Central Delhi | 84 | Phase 2 |
| Ceiling | Faridabad Noida Ghaziabad | Hire | FBD | Contractor & Work | 202 | Phase 1 |
| Ceiling | Faridabad Noida Ghaziabad | Hire | FBD | Cost & Quote | 38 | Phase 1 |
| Ceiling | Faridabad Noida Ghaziabad | Hire | NOI | Contractor & Work | 226 | Phase 1 |
| Ceiling | Faridabad Noida Ghaziabad | Hire | NOI | Cost & Quote | 38 | Phase 1 |
| Ceiling | Faridabad Noida Ghaziabad | Hire | GNO | Contractor & Work | 142 | Phase 1 |
| Ceiling | Faridabad Noida Ghaziabad | Hire | GNO | Cost & Quote | 38 | Phase 2 |
| Ceiling | Faridabad Noida Ghaziabad | Hire | GZB | Contractor & Work | 166 | Phase 1 |
| Ceiling | Faridabad Noida Ghaziabad | Hire | GZB | Cost & Quote | 38 | Phase 2 |
| Ceiling | NCR | Near Me & Design Intent | NCR | Near me | 66 | Phase 1 |
| Ceiling | NCR | Near Me & Design Intent | NCR | Design for hall & living room | 20 | Phase 1 |
| Ceiling | NCR | Near Me & Design Intent | NCR | Design for bedroom | 12 | Phase 1 |
| Ceiling | NCR | Near Me & Design Intent | NCR | Latest & modern designs | 35 | Phase 2 |
| Ceiling | NCR | Near Me & Design Intent | NCR | Hindi & Hinglish | 23 | Phase 2 |
| Ceiling | NCR | Design Research (low bid) | RES | Ideas & images | 40 | Phase 2 |
| Ceiling | NCR | Design Research (low bid) | RES | Catalogue & styles | 40 | Phase 2 |
| Interiors | Gurgaon & NCR | INT | Interior designers | 43 | Phase 3 |
| Interiors | Gurgaon & NCR | INT | Turnkey & villa | 40 | Phase 3 |

</details>

## 7. Negative keywords

**Account level (102 phrase match negatives)**, in a shared list on all campaigns. The full file is `negative-keywords.csv`. Groups:

- **Not buying work**: free, diy, how to make, tutorial, video, youtube, jobs, vacancy, hiring, salary, course, training, institute, internship
- **Material only or trade buyers**: wholesale, manufacturer, manufacturers, supplier, suppliers, dealer, dealers, distributor, factory, material only, material price, gypsum board price, pop powder, pop bags
- **Other meanings of ceiling, repairs, second hand, rental**: ceiling fan, ceiling fans, ceiling light, ceiling lights, ceiling paint, ceiling repair, ceiling leakage, ceiling seepage, ceiling crack, ceiling water leakage, waterproofing, ceiling cleaning, second hand, used, rental, rent
- **Marketplaces and directories**: amazon, flipkart, olx, indiamart, justdial, sulekha, urbanclap, urban company
- **Unrelated products and trades**: tiles, wallpaper, curtain, furniture, sofa, painting contractor, plumber, electrician
- **Cities and countries you do not serve**: mumbai, pune, bangalore, bengaluru, hyderabad, chennai, kolkata, ahmedabad, jaipur, lucknow, chandigarh, indore, bhopal, nagpur, kerala, surat, dubai, uae, usa, uk, canada, australia, pakistan, nepal
- **Documents, drawings, software and noise**: ppt, pdf download, project report, thesis, wikipedia, meaning, definition, autocad, cad block, dwg, sketchup, revit, software, app download, game, cartoon, minecraft, sims

**Interiors campaign:** apply the account list but remove furniture, sofa, curtain, wallpaper, tiles and painting contractor from it first, because interior searches can contain those words.

**Added to the three city hire campaigns only** (they are the research campaign's keywords): images, photos, pictures, pinterest, ideas, catalogue, what is, types of, vs, advantages, disadvantages, meaning in hindi, wallpaper, hd.

Check the **Search terms** report every week for the first month and add what you find. Treat this list as a start, not the finish.

## 8. Responsive search ads: the full headline and description bank

Enter these when you build ads. Numbers in brackets are character counts. The limit is 30 for headlines and 90 for descriptions.

**Rules the bank follows**

- No exclamation marks, no "best", "cheapest", "lowest price", "free", "guarantee" or years of experience. Google can disapprove unprovable claims, and you cannot back them up yet.
- No phone number in the text (the call asset handles it).
- Every claim exists on the page: 3D views, itemised quote, one team, lighting and AC planned in, paint-ready finish, the 30 second quiz, WhatsApp quote.
- No em dashes. Capitalisation is title case, which Google accepts.

**Service and material headlines** (46)

1. False Ceiling Contractor  (24)
2. False Ceiling Contractors  (25)
3. False Ceiling Work  (18)
4. False Ceiling Installation  (26)
5. False Ceiling Designers  (23)
6. False Ceiling Company  (21)
7. False Ceiling Services  (22)
8. False Ceiling Design Ideas  (26)
9. False Ceiling Near Me  (21)
10. False Ceiling Near You  (22)
11. Ceiling Contractor Near Me  (26)
12. Gypsum False Ceiling Work  (25)
13. Gypsum Board Ceiling Work  (25)
14. POP False Ceiling Work  (22)
15. POP Ceiling Design & Work  (25)
16. Stretch Ceiling Installation  (28)
17. Stretch Ceiling Contractor  (26)
18. Wooden False Ceiling Work  (25)
19. Wooden Slat Ceiling Design  (26)
20. PVC False Ceiling Panels  (24)
21. Cove Lighting Ceiling Design  (28)
22. LED Cove False Ceiling  (22)
23. Living Room False Ceiling  (25)
24. Hall False Ceiling Design  (25)
25. Bedroom False Ceiling Design  (28)
26. Kitchen False Ceiling Work  (26)
27. Pooja Room Ceiling Design  (25)
28. Dining Room Ceiling Design  (26)
29. Bathroom Ceiling Design  (23)
30. Office False Ceiling Work  (25)
31. Showroom False Ceiling  (22)
32. Clinic False Ceiling Work  (25)
33. Restaurant Ceiling Design  (25)
34. Grid Ceiling Contractor  (23)
35. Acoustic Ceiling Panels  (23)
36. Modern Ceiling Designs  (22)
37. Coffered Ceiling Design  (23)
38. Tray Ceiling Design  (19)
39. Backlit Ceiling Design  (22)
40. Beamed Ceiling Design  (21)
41. Dome Ceiling Design  (19)
42. Floating Ceiling Design  (23)
43. Jaali CNC Ceiling Design  (24)
44. Curved Ceiling Design  (21)
45. Cassette Ceiling Contractor  (27)
46. Baffle Ceiling Installation  (27)

**Location headlines** (25)

1. False Ceiling in Gurgaon  (24)
2. False Ceiling in Gurugram  (25)
3. Gurgaon False Ceiling Work  (26)
4. Ceiling Contractor Gurgaon  (26)
5. False Ceiling in Delhi  (22)
6. Delhi False Ceiling Work  (24)
7. Ceiling Contractor in Delhi  (27)
8. False Ceiling in Delhi NCR  (26)
9. Delhi NCR False Ceiling  (23)
10. False Ceiling in Faridabad  (26)
11. Faridabad False Ceiling  (23)
12. False Ceiling in Noida  (22)
13. Noida False Ceiling Work  (24)
14. False Ceiling Greater Noida  (27)
15. False Ceiling in Ghaziabad  (26)
16. Serving Gurgaon & Delhi NCR  (27)
17. Gurgaon, Delhi & NCR Ceilings  (29)
18. Noida, Faridabad, Ghaziabad  (27)
19. South Delhi False Ceiling  (25)
20. Golf Course Road Ceilings  (25)
21. Sohna Road False Ceiling  (24)
22. Dwarka Expressway Ceilings  (26)
23. DLF False Ceiling Work  (22)
24. Indirapuram False Ceiling  (25)
25. Dwarka False Ceiling Work  (25)

**Benefit headlines (what makes you different)** (19)

1. See Your Ceiling in 3D  (22)
2. 3D Views Before We Build  (24)
3. Itemised Quotes, No Surprises  (29)
4. Design + Installation, 1 Team  (29)
5. Lighting & AC Planned In  (24)
6. Paint-Ready Clean Finish  (24)
7. Ceiling Plan & 3D Design  (24)
8. Homes, Offices & Shops  (22)
9. Residential & Commercial  (24)
10. Ceilings for Every Room  (23)
11. Cove, Tray & Coffered Styles  (28)
12. Gypsum, POP, Wood & Stretch  (27)
13. Site Measurement & 3D Plan  (26)
14. One Team, Start to Finish  (25)
15. Skilled Installation Crew  (25)
16. Wiring & Lights Coordinated  (27)
17. Find Your Style in 30 Secs  (26)
18. Take Our 30-Second Quiz  (23)
19. 12 Interior Styles Available  (28)

**Call to action headlines** (12)

1. Get a False Ceiling Quote  (25)
2. Quote on WhatsApp Today  (23)
3. Send Room Details, Get Quote  (28)
4. Call or WhatsApp Us Today  (25)
5. Chat on WhatsApp Now  (20)
6. Get Your Ceiling Quote Today  (28)
7. Request a Ceiling Quote  (23)
8. Share Your Room, Get a Plan  (27)
9. Get Your 3D Ceiling Plan  (24)
10. Plan Your Ceiling With Us  (25)
11. Start With a WhatsApp Message  (29)
12. Get Your Quote in a Few Taps  (28)

**Cost intent headlines** (10)

1. False Ceiling Cost Guide  (24)
2. False Ceiling Rate per Sq Ft  (28)
3. Know Your Ceiling Cost  (22)
4. Price Based on Your Room  (24)
5. Get Cost for Your Room  (22)
6. What Decides Ceiling Price  (26)
7. Itemised Ceiling Estimate  (25)
8. False Ceiling Price Guide  (25)
9. Cost by Material & Design  (25)
10. Transparent Ceiling Estimates  (29)

**Design and research headlines** (12)

1. Browse False Ceiling Designs  (28)
2. Ceiling Design Ideas  (20)
3. Latest False Ceiling Designs  (28)
4. Modern False Ceiling Designs  (28)
5. Simple False Ceiling Designs  (28)
6. See Designs for Every Room  (26)
7. Ceiling Designs for Hall  (24)
8. Ceiling Designs for Bedroom  (27)
9. Find Your Ceiling Style  (23)
10. Ceiling Ideas With Lighting  (27)
11. Cove, Tray & Wooden Ceilings  (28)
12. Match a Design to Your Room  (27)

**Interior design headlines (second priority)** (14)

1. Interior Designers Gurgaon  (26)
2. Home Interior Design NCR  (24)
3. Turnkey Interior Design  (23)
4. Complete Home Interiors  (23)
5. Luxury Home Interiors  (21)
6. Office Interior Design NCR  (26)
7. Villa Interior Design  (21)
8. Apartment Interiors Gurgaon  (27)
9. Kitchen & Wardrobe Design  (25)
10. Wall Panelling & Joinery  (24)
11. Interiors & Signature Ceilings  (30)
12. 3D Design Before You Pay More  (29)
13. Design to Handover, 1 Team  (26)
14. Residential & Retail Interiors  (30)

**Descriptions: general** (12)

1. Gypsum, POP, cove, wooden & stretch false ceilings. Design and installation by one team.  (88)
2. See your ceiling in 3D before we build. Itemised quote with no hidden lines.  (76)
3. Homes, offices, clinics & shops across Gurgaon & Delhi NCR. Get a quote on WhatsApp.  (84)
4. Lighting, AC ducts and sprinklers planned in. Paint-ready finish. Send your room details.  (89)
5. Tell us the room. We measure, show 3D options and give an itemised quote.  (73)
6. One team for ceiling design, lighting coordination and clean installation.  (74)
7. Send room size and photos on WhatsApp and get a ceiling plan with an itemised quote.  (84)
8. Cove, tray, coffered, wooden slat, stretch and more. Pick a style, we plan the rest.  (84)
9. Not sure which ceiling suits your room? Take our 30-second quiz and message us.  (79)
10. From site measurement to handover, one team handles your false ceiling end to end.  (82)
11. Get a clear, line by line estimate for your false ceiling. Call or WhatsApp us today.  (85)
12. Residential and commercial false ceilings with built-in lighting and a clean finish.  (84)

**Descriptions: cost** (4)

1. Ceiling cost depends on design, material, area, lighting and site. Get an itemised quote.  (89)
2. Share your room size and design choice. We reply with a line by line ceiling estimate.  (86)
3. Compare gypsum, POP, wooden and stretch ceiling costs for your room. Quote on WhatsApp.  (87)
4. No guesswork on price: every item listed, from frame and board to lights and finish.  (84)

**Descriptions: design and research** (4)

1. Browse cove, tray, coffered, wooden slat and stretch ceiling designs for every room.  (84)
2. Find a false ceiling design for your hall, bedroom, kitchen or office. Then get a quote.  (88)
3. Compare ceiling styles with lighting built in. Message us and see yours in 3D.  (78)
4. Not sure where to start? Take the 30-second ceiling quiz and get matched to a design.  (85)

**Descriptions: interiors** (4)

1. Complete home and office interiors with signature ceilings, lighting and joinery.  (81)
2. Interior design and turnkey execution in Gurgaon & Delhi NCR. See your plan in 3D first.  (88)
3. Kitchens, wardrobes, wall panelling and ceilings from one design team. Get a quote.  (83)
4. Residential and commercial interiors, designed in 3D and built by one team.  (75)

Beyond this bank, each ad group has its own location and service headlines and descriptions, which are in `responsive-search-ads.csv`. In total the 48 ads use 172 different headlines and 76 different descriptions.

**URL path (the two 15 character fields after the domain).** Examples used: `False-Ceiling` / `Gurgaon`, `Ceiling-Cost` / `Delhi`, `Gypsum-Ceiling` / `Noida`, `Hall-Ceiling` / `Delhi-NCR`, `Ceiling-Designs` / `Delhi-NCR`, `Interior-Design` / `Gurgaon`. They are display only and do not change where the click lands.

## 9. Ready ads for each ad group

All 48 are in `responsive-search-ads.csv`. Three examples so you can see how one is built:

**Ceiling | Gurgaon | Hire  >  GGN | Contractor & Work**

Final URL: `https://www.vinyasinterior.com/interior_work_v2/`  |  Paths: `False-Ceiling` / `Gurgaon`

| # | Headline | Pin |
|---|---|---|
| 1 | False Ceiling in Gurgaon (24) | Position 1 |
| 2 | Gurgaon False Ceiling Work (26) | Position 1 |
| 3 | Ceiling Contractor Gurgaon (26) | Position 1 |
| 4 | False Ceiling Contractor (24) |  |
| 5 | False Ceiling Installation (26) |  |
| 6 | False Ceiling Designers (23) |  |
| 7 | False Ceiling Company (21) |  |
| 8 | False Ceiling Services (22) |  |
| 9 | False Ceiling in Gurugram (25) |  |
| 10 | Gurgaon, Delhi & NCR Ceilings (29) |  |
| 11 | 3D Views Before We Build (24) |  |
| 12 | Itemised Quotes, No Surprises (29) |  |
| 13 | Design + Installation, 1 Team (29) |  |
| 14 | Quote on WhatsApp Today (23) |  |
| 15 | Lighting & AC Planned In (24) |  |

| # | Description |
|---|---|
| 1 | False ceiling contractors in Gurgaon. Design, lighting and installation by one team. (84) |
| 2 | Looking for a false ceiling contractor in Gurgaon? Send room details and get a quote. (85) |
| 3 | Gypsum, POP, cove, wooden & stretch false ceilings. Design and installation by one team. (88) |
| 4 | See your ceiling in 3D before we build. Itemised quote with no hidden lines. (76) |

**Ceiling | Delhi | Hire  >  DEL | South Delhi**

Final URL: `https://www.vinyasinterior.com/interior_work_v2/`  |  Paths: `False-Ceiling` / `Delhi`

| # | Headline | Pin |
|---|---|---|
| 1 | South Delhi False Ceiling (25) | Position 1 |
| 2 | GK & Vasant Vihar Ceilings (26) | Position 1 |
| 3 | Defence Colony False Ceiling (28) | Position 1 |
| 4 | Saket False Ceiling Work (24) |  |
| 5 | False Ceiling in Delhi (22) |  |
| 6 | False Ceiling Contractor (24) |  |
| 7 | Ceiling Plan & 3D Design (24) |  |
| 8 | Itemised Quotes, No Surprises (29) |  |
| 9 | 3D Views Before We Build (24) |  |
| 10 | Design + Installation, 1 Team (29) |  |
| 11 | Quote on WhatsApp Today (23) |  |
| 12 | Lighting & AC Planned In (24) |  |
| 13 | Send Room Details, Get Quote (28) |  |
| 14 | Paint-Ready Clean Finish (24) |  |
| 15 | Get a False Ceiling Quote (25) |  |

| # | Description |
|---|---|
| 1 | False ceilings for South Delhi homes: GK, Vasant Vihar, Defence Colony, Saket, Hauz Khas. (89) |
| 2 | Design, lighting and installation by one team. Send room details for a quote. (77) |
| 3 | Lighting, AC ducts and sprinklers planned in. Paint-ready finish. Send your room details. (89) |
| 4 | Tell us the room. We measure, show 3D options and give an itemised quote. (73) |

**Ceiling | NCR | Near Me & Design Intent  >  NCR | Design for hall & living room**

Final URL: `https://www.vinyasinterior.com/interior_work_v2/?svc=living`  |  Paths: `Hall-Ceiling` / `Delhi-NCR`

| # | Headline | Pin |
|---|---|---|
| 1 | Hall False Ceiling Design (25) |  |
| 2 | Living Room False Ceiling (25) |  |
| 3 | POP Design for Hall (19) |  |
| 4 | Modern Hall Ceiling Design (26) |  |
| 5 | Cove & Tray for Living Rooms (28) |  |
| 6 | False Ceiling in Delhi NCR (26) |  |
| 7 | See Your Ceiling in 3D (22) |  |
| 8 | Get a False Ceiling Quote (25) |  |
| 9 | Itemised Quotes, No Surprises (29) |  |
| 10 | Design + Installation, 1 Team (29) |  |
| 11 | Quote on WhatsApp Today (23) |  |
| 12 | Lighting & AC Planned In (24) |  |
| 13 | Send Room Details, Get Quote (28) |  |
| 14 | Paint-Ready Clean Finish (24) |  |
| 15 | Homes, Offices & Shops (22) |  |

| # | Description |
|---|---|
| 1 | Find a false ceiling design for your hall, bedroom, kitchen or office. Then get a quote. (88) |
| 2 | Lighting, AC ducts and sprinklers planned in. Paint-ready finish. Send your room details. (89) |
| 3 | Tell us the room. We measure, show 3D options and give an itemised quote. (73) |
| 4 | One team for ceiling design, lighting coordination and clean installation. (74) |


**How the ads are built**

1. The first three headlines are the searched service and city. In the hire campaigns they are pinned to position 1 (three versions, so Google still chooses).
2. Headlines 4 to 8 widen the service wording. They help matching and ad strength.
3. Headlines 9 to 15 are the proof and the action: 3D first, itemised quote, one team, WhatsApp.
4. Two descriptions are written for the ad group, two are shared proof points that rotate between ads.

Expect ad strength of "Good" or "Excellent". Do not chase "Excellent" by adding filler. Replace a headline only after a few weeks of impressions.

## 10. Ad assets: sitelinks, callouts, snippets, images

**Sitelinks** (add all at account level; each goes to a different `?svc=` variant of the same page, so the visitor sees matching text)

| Link text (25) | Description line 1 (35) | Description line 2 (35) | Final URL |
|---|---|---|---|
| Get a Ceiling Quote | Share room size, get a quote | Itemised, line by line | `/interior_work_v2/?svc=cost#contact` |
| False Ceiling Cost Guide | What decides your price | Design, material, lights, site | `/interior_work_v2/?svc=cost#cost` |
| Ceiling Designs | Cove, tray, coffered and more | Pick a style for your room | `/interior_work_v2/#ceilings` |
| Find Your Ceiling Style | Take the 30-second quiz | Matched to your room | `/interior_work_v2/#quiz` |
| Gypsum Ceiling Work | Clean, paint-ready finish | Design and installation | `/interior_work_v2/?svc=gypsum#services` |
| POP Ceiling Work | Ornate and custom designs | See it in 3D first | `/interior_work_v2/?svc=pop#services` |
| Stretch Ceilings | Seamless, glossy or matte | Installation by our team | `/interior_work_v2/?svc=stretch#services` |
| Wooden Slat Ceilings | Warm look with LED lines | Veneer, slat and panel | `/interior_work_v2/?svc=wooden#services` |
| Cove Lighting Ceilings | Indirect LED glow | Lighting planned in | `/interior_work_v2/?svc=cove#ceilings` |
| Living Room Ceilings | Cove, tray and coffered | For halls and drawing rooms | `/interior_work_v2/?svc=living#rooms` |
| Bedroom Ceilings | Soft, layered lighting | Round and tray designs | `/interior_work_v2/?svc=bedroom#rooms` |
| Kitchen Ceilings | Slat and light-led designs | Built for kitchens | `/interior_work_v2/?svc=kitchen#rooms` |
| Office Ceilings | Offices, clinics and shops | Grid, baffle and acoustic | `/interior_work_v2/?svc=office#rooms` |
| Our Process | From visit to handover | Measure, 3D, quote, build | `/interior_work_v2/#process` |
| Areas We Serve | Gurgaon and Delhi NCR | Delhi, Noida, Faridabad | `/interior_work_v2/#areas` |
| Ceiling FAQs | Cost, material and timing | Answers before you ask | `/interior_work_v2/#faq` |


**Callouts** (account level): 3D Views Before We Build | Itemised Quotes | Design + Install, 1 Team | Lighting Planned In | Homes & Commercial Spaces | Gurgaon & Delhi NCR | Quote on WhatsApp | Clean Paint-Ready Finish | Gypsum, POP & Stretch | AC & Services Coordinated | Site Measurement Done | Cove, Tray & Coffered | Ceiling Plan in 3D | Call or WhatsApp Us | 30-Second Style Quiz | Skilled Install Crew

**Structured snippets**

- **Types**: Gypsum, POP, Stretch, Wooden Slat, PVC & WPC, Cove, Tray, Coffered, Backlit, Baffle
- **Service catalog**: False Ceiling Work, Ceiling Design, 3D Design, Lighting Design, Kitchens & Wardrobes, Wall Panelling
- **Neighborhoods**: Gurgaon, Delhi, Noida, Greater Noida, Faridabad, Ghaziabad

**Other assets, and my recommendation on each**

| Asset | Recommendation | Reason |
|---|---|---|
| Call asset | **Add it, with a decision first** | It shows the phone number inside the ad. You told me you do not want the number visible on the page. A call asset is a call button but the number can still appear in the ad on desktop. Decide whether that is fine. Skip it if not |
| Lead form asset | Skip at first | Your page already has a better form and a WhatsApp hand off. Add Google lead forms later as a test |
| Price asset | Skip | You have no published prices. Add only when you have real figures |
| Promotion asset | Skip | Use only for a real, dated offer |
| Location asset | Add after the Google Business Profile is verified | Shows your area and helps local searches |
| Image assets | Add from week 5 | Eligibility rules above. Files are ready in `docs/ad-assets/` |
| Business name and logo | Add now | Name: Vinyas Interiors. Logo: `docs/ad-assets/logo-square-1200x1200.png` |


## 11. Manual analysis: which site assets are best

I reviewed all 36 distinct pictures in the image folder by eye (62 files once you count the small copies and logos) and measured sharpness, colour and brightness by script. Each ceiling picture is scored 1 to 5 on five things that matter in a search ad, so the maximum is 25:

- **Ceiling hero**: is the ceiling the main thing you see?
- **Stop power**: would it stop a thumb on a phone?
- **Crop**: does it survive both a wide 1.91:1 crop and a square crop?
- **Trust**: does it look like a real, believable room?
- **Keyword fit**: does it match what people searched (cove, tray, coffered, wooden, room type)?

| Image | Ceiling | Stop | Crop | Trust | Fit | Total /25 | Verdict | Best use |
|---|---|---|---|---|---|---|---|---|
| Coffered ceiling in living room (hero image) | 5 | 4 | 5 | 4 | 5 | **23** | Use | Landscape + square. Shows ceiling and room together |
| Coffered wood ceiling, close up | 5 | 5 | 4 | 4 | 5 | **23** | Use | Landscape (abstract, premium) and square |
| Living room cove ceiling with feature light | 4 | 5 | 5 | 4 | 5 | **23** | Use | Living room, cove, hall ad groups |
| Master bedroom round tray ceiling | 4 | 5 | 5 | 4 | 5 | **23** | Use | Bedroom ad groups |
| Wooden slat ceiling with LED lines | 5 | 5 | 5 | 4 | 4 | **23** | Use | Wooden, kitchen, modern design ad groups |
| Kitchen with wooden slat ceiling | 4 | 5 | 5 | 4 | 4 | **22** | Use | Kitchen ad groups |
| Dining room geometric ceiling | 4 | 5 | 4 | 4 | 4 | **21** | Use | Luxury, DLF and Golf Course ad groups |
| Classic moulding dining room | 4 | 5 | 4 | 4 | 4 | **21** | Use | POP and classic style ad groups |
| Tray / layered ceiling | 5 | 3 | 4 | 4 | 5 | **21** | Use (square) | Tray, gypsum ad groups. Too zoomed in as landscape |
| Backlit skylight ceiling | 5 | 4 | 5 | 3 | 4 | **21** | Test | Highest scroll-stopper, but the sky can look fake. Test it |
| Executive office coffered ceiling | 4 | 4 | 4 | 4 | 4 | **20** | Use | Only image for the office and commercial group. Dark |
| Round cove ceiling with track lights (wide banner) | 5 | 4 | 3 | 4 | 4 | **20** | Backup | Landscape only. Too short for a square |
| Dome ceiling with chandelier | 5 | 3 | 5 | 4 | 3 | **20** | Backup | Luxury homes. Plain on thumbnails |
| Floating island ceiling | 5 | 3 | 4 | 4 | 4 | **20** | Backup | Floating, modern ad groups |
| 3D textured panel, study | 4 | 4 | 4 | 4 | 3 | **19** | Backup | Dark and similar to the office image |
| Peripheral cove (plain) | 5 | 2 | 3 | 4 | 5 | **19** | Skip for ads | Mostly blank. Keep on the page, not in ads |
| Beamed ceiling, double height living | 3 | 5 | 3 | 4 | 3 | **18** | Backup | Busy scene, ceiling is small. Weak at small sizes |
| Bathroom ceiling | 3 | 4 | 4 | 4 | 3 | **18** | Backup | Only if you target bathroom queries |
| Curved / S-type ceiling | 5 | 3 | 4 | 3 | 3 | **18** | Skip for ads | Pink tint is off brand and low detail |
| Stretch ceiling | 4 | 1 | 3 | 4 | 5 | **17** | Skip for ads | Glossy blank surface, no visual hook |
| L-type / linear ceiling | 5 | 2 | 3 | 3 | 3 | **16** | Skip for ads | Grey and low contrast |
| Jaali / CNC pattern | 3 | 2 | 1 | 2 | 2 | **10** | Skip for ads | Flat graphic, not a room. Looks like a pattern tile |
| Grid & cassette ceiling | 3 | 1 | 1 | 2 | 3 | **10** | Skip for ads | Diagram, not a photo |
| Baffle & open cell ceiling | 2 | 1 | 2 | 2 | 2 | **9** | Skip for ads | Diagram on black |


**Result.**

- **Best six** (22 to 23 out of 25): the coffered living room, the coffered wood close up, the living room cove, the master bedroom, the wooden slat ceiling, the kitchen slat ceiling. They have warm light, a clear ceiling feature and read well on a phone.
- **Weakest** (9 to 19): the baffle and grid diagrams, the jaali graphic, the stretch ceiling (a blank glossy surface), the plain cove and the grey linear ceiling. They are fine on the page, where text explains them. They are poor in an ad, where the picture has to do the work alone.
- **Commercial gap.** You have only one office image. Offices, clinics and shops are a real part of your keywords, so get real photos of a commercial ceiling.
- **Interior style set** (12 rooms at 659x514, below Google's recommended 1200 px): the best for ads are *Indian traditional*, *modern Indian*, *art deco* and *contemporary*. Skip *industrial* (too dark). They are too small for ad image assets as they stand, so use them only for the interiors campaign after re-exporting at higher resolution.

**Ready crops** (`docs/ad-assets/`): 1200x628 landscape and 1200x1200 square for each recommended image. Upload at least 4 unique images per campaign (section 10). Assign by ad group: bedroom ad groups get the bedroom, kitchen ad groups get the kitchen, and so on.

**Text and proof assets on the page, ranked for ad use**

| Rank | Asset on the page | Why it is strong | Where to use it in ads |
|---|---|---|---|
| 1 | **3D design before work starts** | The clearest difference from a typical contractor. It lowers the risk of choosing a ceiling you cannot picture | Headline in every ad, sitelink "Find Your Ceiling Style", callout |
| 2 | **Itemised quote** | Answers the fear of hidden cost, which is the main worry in ceiling work | Headline in every cost and contractor ad |
| 3 | **Design and installation by one team** | Removes the chase between designer, electrician and carpenter | Headline and callout |
| 4 | **Lighting and AC planned in** | A specific detail that generic contractors do not state. Strong for cove and premium ad groups | Description line |
| 5 | **30-second ceiling quiz** | A low effort first step. Good for design searchers who are not ready to ask for a quote | Research and design campaigns, sitelink |
| 6 | **Quote on WhatsApp** | Matches how people in NCR prefer to enquire | Call to action headline |
| 7 | **"Cost" section and FAQ** | Answers the exact cost searches and supports the `?svc=cost` landing view | Cost ad groups, sitelink "False Ceiling Cost Guide" |
| 8 | **Areas we serve** | Confirms Delhi, Noida, Faridabad and Ghaziabad are in range | Location headlines, sitelink |


**Do not use yet:** "years of experience", "projects completed", ratings or reviews (the page has none), prices per sq ft, or "free" anything. Add each when you can prove it.

## 12. Campaign settings

| Setting | Choose | Why |
|---|---|---|
| Campaign type | Search, goal "Leads" | Fits the goal. Use "Website traffic" only on the research campaign |
| Networks | Google Search on. Search partners **off**. Display Network **off** | Partners and Display give cheaper, lower intent clicks. Test partners later once you have data |
| Locations | Gurugram, Delhi, Faridabad, Noida, Greater Noida, Ghaziabad. **Presence** | Section 5 |
| Languages | English and Hindi | Section 5 |
| Ad schedule | 8 am to 10 pm daily to start | Calls and WhatsApp messages need an answer. Widen if night leads still convert |
| Devices | All devices | Most searches are on mobile. Page is mobile first. Adjust after 30 days of data |
| Bidding | See section 13 |  |
| Ad rotation | Optimize | Let Google favour the best combinations |
| Auto-applied assets and recommendations | Turn off auto-apply. Review recommendations weekly instead | Keeps wording under your control |
| Final URL expansion | Not applicable to standard Search. Keep each ad on its own `?svc=` page | Message match raises Quality Score |
| URL suffix (campaign level) | `utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_adgroup={adgroupid}&utm_term={keyword}&utm_matchtype={matchtype}` | Your page already stores UTM values, gclid and the variant with each lead |
| Auto-tagging | On | Required for the gclid your page captures |
| Conversion actions | Lead form submit, WhatsApp click, Call click (from `app.js`) | Later add an offline "qualified lead" action from your sheet |


## 13. Budget and bidding

**I have no budget from you and no CPC data, so here is the method, not a made up number.**

1. Open Keyword Planner and enter your core keywords with Gurgaon and Delhi NCR. Note the **top of page bid, high range** for contractor, cost and near me terms. That is the real price in the auction.
2. Work out your break-even cost per lead: *average gross profit on a ceiling job x the share of enquiries that become jobs*. Example only, with invented numbers: ₹30,000 profit x 1 in 10 enquiries = ₹3,000 per enquiry before overhead. Use your own.
3. Daily budget = *cost per click x clicks you need*. Each campaign needs roughly 10 to 20 clicks a day to learn anything. Multiply that by your CPC to get the minimum per campaign.
4. Give the hire campaigns about 95% of the money at first (shares in section 4). Phase 1 does not need all six campaigns live.

**Bidding path**

| Stage | Bid strategy | Switch when |
|---|---|---|
| Weeks 1 to 2 | Manual CPC (or Maximize Clicks with a CPC cap) on phrase and exact. Set bids near the Keyword Planner first page bid | Tracking tests pass and conversions appear in the account |
| After 15 conversions in 30 days | Maximize Conversions | Google's lead generation guidance on conversion volume for automated bidding |
| After about 30 conversions | Target CPA at 10 to 20% above your recent average, then lower in steps | Cost per lead is stable for 2 weeks |
| Research campaign | Maximize Clicks with a low CPC cap | Never moves to conversion bidding |


**Match type and bidding together.** Do not add broad match keywords to the hire campaigns until you have at least 30 conversions and a clean search terms report.

## 14. Launch order

| Phase | When | What goes live |
|---|---|---|
| 0. Setup | Before day 1 | Section 2 fixes. Conversion actions tested. Negatives loaded. Sitelinks, callouts and snippets added. Logo and business name added |
| 1. Core | Day 1 | 28 ad groups, about 2,370 keywords: contractor, cost, each material, each main room, premium and new Gurgaon, South and West Delhi, each city's core, "near me" and hall and bedroom design |
| 2. Widen | Week 3 to 4 | Gurgaon sectors, kitchen, pooja and office groups, North, East and Central Delhi, Hindi and Hinglish, stretch and wooden for Delhi, the research campaign |
| 3. Images and interiors | Week 5 or later | Image assets (once eligible), interiors campaign, location asset after the Google Business Profile is verified |


## 15. Weekly routine and what to test

**Every week for the first month**

1. **Search terms report.** Add negatives for any irrelevant term. Add good terms as exact match.
2. **Check leads against the sheet.** Mark each as qualified, quote sent, won or lost. This is the real result, not clicks.
3. **Response time.** Aim for under 5 minutes. Slow replies waste the most money.
4. Pause ad groups with plenty of clicks and no leads. Raise bids on groups with leads and low impression share.

**Tests worth running, one at a time, each for 3 to 4 weeks**

| Test | A | B |
|---|---|---|
| Lead hook | "3D Views Before We Build" | "Itemised Quotes, No Surprises" |
| Action | "Quote on WhatsApp Today" | "Send Room Details, Get Quote" |
| Image | Room with ceiling (living room cove) | Ceiling close up (coffered wood) |
| Landing | `?svc=` message match page | Plain page with no variant |
| Location setting | Presence | Presence or interest |
| Pinning | Three pinned keyword headlines | No pins |


**Rough health checks** (rules of thumb, not from the research above, so replace them with your own data): click-through rate above about 5% on exact and phrase hire keywords, a search impression share above about 50% on your core terms, and a cost per lead under your break-even number.

## 16. Risks and honest limits

- **Your site pictures are design visuals, not photos of completed jobs.** In ads, a picture that suggests a finished job you did can breach Google's misleading-content policy and damage trust when a customer asks to see the work. Use the images as design inspiration ("see your ceiling in 3D", "ceiling designs"), avoid words like "our work" or "our projects", and replace the pictures with real project photos as soon as you have them.
- **No competitor intelligence.** I did not find usable CPC data or competitor ads. Use **Auction insights** after two weeks to see who you meet.
- **Number of ad groups.** 48 ad groups is a lot for a small budget. If money is tight, launch only the first ten per campaign and merge the rest into broader groups.
- **The "2016" footer** says the company has existed since 2016. Do not use "since 2016" or "years of experience" in ads unless it is true and you can show it.
- **Policy review.** Google reviews every ad. If one is disapproved, fix the wording instead of creating many copies.
- **This is a plan, not a result.** No benchmark in this file promises a lead count or cost. Your first 30 days of data replace every assumption here.

## 17. Sources

- [About responsive search ads (Google Ads Help)](https://support.google.com/google-ads/answer/7684791)
- [About Ad Strength for responsive search ads](https://support.google.com/google-ads/answer/9921843)
- [About responsive search ads campaign level text assets](https://support.google.com/google-ads/answer/13548268)
- [Create effective Search ads (assets)](https://support.google.com/google-ads/answer/12073962)
- [About callout assets](https://support.google.com/google-ads/answer/6079510)
- [About sitelink assets](https://support.google.com/google-ads/answer/2375416)
- [Sitelink asset requirements (policy)](https://support.google.com/adspolicy/answer/1054210)
- [Sitelink asset (Google Ads API reference)](https://developers.google.com/google-ads/api/reference/rpc/v22/SitelinkAsset)
- [About image assets for Search campaigns](https://support.google.com/google-ads/answer/9566341)
- [Image assets format requirements (policy)](https://support.google.com/adspolicy/answer/10347108)
- [About advanced location options](https://support.google.com/google-ads/answer/1722038)
- [Target ads to geographic locations](https://support.google.com/google-ads/answer/1722043)
- [Location target types by country](https://support.google.com/google-ads/answer/1722075)
- [About keyword matching options](https://support.google.com/google-ads/answer/7478529)
- [Best practices for generating high-quality leads](https://support.google.com/google-ads/answer/13489421)
- [Keyword match types guide (Semrush, August 2025)](https://www.semrush.com/blog/keyword-match-types)
- [Google Ads for Interior Design: Campaign Structure (Graphed)](https://www.graphed.com/blog/google-ads-for-interior-design)
- [False ceiling rates (NoBroker guide), used only for market context](https://www.nobroker.in/interiors/design-guides/false-ceiling-rates/)

Google's help pages change. Before you rely on a limit or a threshold, check the page again. I could not confirm a minimum sitelink count in Google's own text (one third party guide says 6, Google says add at least 4).
