# MEATME – SEO / AEO / GEO / AIO / SXO / LLMO / VSO / ASO / Local / E-commerce playbook

What is already built in code ✅, and what only the owner can do 👤.

| Type | ✅ Done in the project | 👤 You do |
|---|---|---|
| **SEO** | 70+ static pages, unique title/description/canonical, `sitemap.xml`, `sitemap.txt`, `robots.txt`, internal links, breadcrumbs, 2000-keyword list (`seo/keywords-2000.csv`) | Set `NEXT_PUBLIC_SITE_URL`; submit sitemap in Google Search Console + Bing Webmaster; earn backlinks (local directories, Justdial, Sulekha, food bloggers) |
| **AEO** (answer engines) | Short "Quick answers" Q&A blocks + `FAQPage` schema on category, product and area pages, `/faq`; direct-answer lead paragraphs | Keep answers accurate (prices, hours); add new questions customers ask on WhatsApp |
| **GEO** (generative engines) | `/llms.txt`, `/llms-full.txt`, `/catalog.json`, AI crawlers allowed in robots.txt, entity schema (`LocalBusiness`, `WebSite`, `@id` links) | Get mentioned/cited on third-party sites (reviews, local articles) – AI tools trust external mentions |
| **AIO / LLMO** | Consistent brand facts (name, phone, area, delivery radius) repeated in schema, llms files and copy; `knowsAbout`, `hasOfferCatalog` | Use the same name/phone/address everywhere online (NAP consistency); fill `sameAs` links in `src/lib/site.ts` |
| **SXO** | Fast static pages, mobile sticky Call/WhatsApp bar, skip link, table of contents on guides, 95% layout, clear CTAs | Check Core Web Vitals in Search Console after launch; compress images if LCP is slow |
| **VSO** (voice) | Natural-language questions ("Where can I buy fresh chicken near Noida Sector 150?"), `speakable` markup | Claim Google Business Profile – voice assistants read from it |
| **ASO** (app stores) | PWA `manifest.webmanifest` + app icons so the site is installable | ASO needs a real Play Store / App Store app. If you build one: keyword-rich title (30 chars), short description, screenshots, ratings |
| **Local SEO** | `LocalBusiness` + `FoodEstablishment` schema, 22 locality pages, `areaServed`, geo/hasMap/hours/sameAs supported | **Biggest win:** create/verify Google Business Profile, add exact address, hours, photos; collect genuine Google reviews; fill `geo`, `hasMap`, `openingHours`, `sameAs` in `src/lib/site.ts` |
| **E-commerce SEO** | `Product` + `Offer` schema (price, INR, shipping 0, condition), category pages, `/merchant-feed.xml` for Google Merchant Center, product-level FAQs | Create Merchant Center account → add `/merchant-feed.xml` as scheduled fetch; add real `aggregateRating` only when you have genuine reviews |

Never fake reviews or ratings in schema – Google penalises it.
