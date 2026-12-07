# Handoff: Case Studies redesign (7 Dec 2026)

## The task
Redesign the EEGNITE case studies so they look like the reference HTML
`C:\Users\ISHAAN\Downloads\EEGNITE_Deepmark_SEO_Case_Study.html`, using the real report screenshots from the Drive
folder "EEGNITE_Case_Study_Screenshots_All_Projects"
(https://drive.google.com/drive/u/0/folders/1CwGbLtvmxJswNHSys-ttK_8shLXWesDP). Check at 375, 1024, 1280 and 1440px on
`npm run dev`, commit locally on a branch, and **never push** (a push to `main` deploys the live site).

## State right now (7 Dec 2026, evening)
- **Built and committed locally** on `case-studies-redesign` (not pushed), using the defaults below for every
  question the SEO team hasn't answered, and site black plus orange tints for colours.
- `/case-studies/` listing (featured card + 3 + 3) and seven study pages `/case-studies/<client>-seo/`, in
  `src/app/case-studies/`. Copy in `src/data/case-studies.data.ts` (verbatim from the doc), layout in
  `src/components/case-studies/` and `src/components/page-content/CaseStudy*PageContent.tsx`.
- `Results.tsx` now shows case-study cards: homepage the 3 newest, Kolkata SRC Farms + P&S Co., Bahrain and Qatar
  Deepmark. Snow Removal removed. Sitemap, HTML sitemap and footer link to `/case-studies/`.
- **Still open before going live:** Q7, client consent to be named and have dashboards shown.

## Where things are today
- There is **no `/case-studies` route**. The only case study is `src/components/Results.tsx`, with one old
  "Snow Removal System" entry (it uses lucide icons). It's used in `src/app/page.tsx`,
  `KolkataLandingPageContent.tsx`, `BahrainLandingPageContent.tsx` and `QatarLandingPageContent.tsx`.
- The site already uses Geist (`geist/font/sans`), the same font as the reference.

## Copy source (100% verbatim, per AGENTS.md)
Google Doc **"EEGNITE- Case Study"**, Drive id `1UVLDPv4dHnLDpl9iIUQzDBgFXUl0sZ5iIL4JFnmkMJ8` (read it with the Drive
connector). It has:
- Listing page: H1 "Growth Stories Backed by Measurable Results", the intro paragraph, the meta title
  "EEGNITE Case Studies | SEO, PPC, Social Media & More", the meta description, and the URL `/case-studies/`.
- Seven studies, each with an H1, Overview, The Client and The Challenges, Key Strategies and Execution, Results
  (table, AEO/GEO note, data notes) and Client Testimonial: SRC Farms, Deepmark, P&S Co., Setav, Chessbazaar,
  PetYu.de and Eshaarya.
- The Deepmark text matches the reference HTML word for word.
- P&S Co. and Chessbazaar say "No testimonials yet". Eshaarya is headed "(Left on July)".

## Reference format, piece by piece
Scoped CSS lives in the reference `<style>`; open it with the base64 stripped, because the file is 540 KB of inline
images.
1. Top line: logo and "EEGNITE", with a small uppercase note "SEO Case Study / Deepmark" and a bottom rule. Inside the
   site, the navbar probably replaces this.
2. Hero: an orange-dot eyebrow ("Six months. Measurable progress."), then an H1 with the client name in a lighter
   weight and line break, the headline numbers in `<mark>` highlighter style, and a meta row
   (dates · regions · sector) separated by dots.
3. A two-column grid (1fr 1fr) that drops to one column under 720px.
   - **Left, sticky:** a gallery card ("The results, in view." / "Campaign reports") holding a screenshot carousel
     (790/640, object-contain on a #f5f6f8 tray), a "View report" zoom tag, a caption and subtitle per slide, pill
     dots, a 01/03 counter, and prev/next arrows. Arrow keys and swipe also move it. Under the card sit two stat
     cards (+431% / +176%) and a comparison-period note.
   - **Right:** the label "Behind the growth", then numbered accordions (01–05, a single panel open at a time,
     +/− circles): Overview, Client and Challenges, Strategies (orange-dot list), Results (metric table with a
     tinted head and orange growth column, an orange-border AEO/GEO callout, italic data notes) and Testimonial
     (big quote mark, blockquote, initials avatar).
4. Footer rule: "Deepmark × EEGNITE · SEO Case Study" and "Strategy. Execution. Growth."
5. A `<dialog>` lightbox for the screenshots, with "Zoom in" / "Fit image" (1400px wide when zoomed).

## Screenshots per project (all in `public/images/case-studies/`)
- deepmark: gsc-all-search, ga4-organic, gsc-ai-features (the same 3 as the reference)
- chessbazaar: gsc-all-search, gsc-nonbranded, gsc-collection-pages, gsc-ai-features, ga4-organic-oct-nov,
  ga4-organic-nov
- petyu: gsc-all-search, gsc-nonbranded
- eshaarya: gsc-all-search, gsc-nonbranded, ga4-traffic-acquisition
- ps-co: gsc-nonbranded, shopify-sales-by-referrer, ga4-organic-channels, gsc-ai-features
- setav: gsc-all-search, gsc-nonbranded, gsc-ai-features, ga4-organic, play-console-acquisitions
- src-farms: gsc-all-search, gsc-nonbranded, gsc-ai-features, ga4-organic, ga4-events, seranking-rankings-summary,
  seranking-keyword-positions, seranking-ai-overview-dec, seranking-ai-overview-jul-dec

## Questions sent to the SEO team (default in brackets if there's no answer)

**Answers (7 Dec 2026):**
- Q1: global URL, `https://www.eegnite.com/case-studies/` (not `/services/seo/case-studies/`).
- Q2: yes, the homepage Results section is replaced by case studies. Kolkata and the other regional pages get them too.
- Q5: yes, delete the Snow Removal System study for now.

1. Where do the pages live? Confirm `/case-studies/` with `/case-studies/<client>-seo/` per study, not
   `/services/seo/case-studies/`. [`/case-studies/<client>-seo/`, which matches the doc's URL]
2. Where are they shown and linked from: homepage Results section, `/services/seo/`, the Kolkata/Bahrain/Qatar pages
   (local studies only?), navbar, footer? [the homepage Results section becomes cards linking to the studies]
3. Meta title and description per study? [written from each H1 and Overview]
4. Eshaarya ("Left on July"): publish it? Spelling Eshaarya or Esharya? [publish it, as "Eshaarya"]
5. Remove the old Snow Removal study? [remove it]
6. Hide the testimonial section for P&S Co. and Chessbazaar? [hide it]
7. Have all 7 clients agreed to be named and to have their dashboards shown?
8. Order on the listing page? [newest first]
9. Show the Trustpilot source links (SRC Farms, Setav)? [yes, opening in a new tab]
10. The short labels the doc lacks for 6 studies (eyebrow, slide captions, highlighted phrases, meta row): write
    them only from figures already in each study? [yes; body copy stays verbatim]

Design call for the user: the colours. My recommendation is site black plus orange tints made from #FF6105 instead of
the reference's brown-black #241b16 and peach tints, to keep to the AGENTS.md palette.

## Next steps
1. Get the SEO team's answers (or the go-ahead to use the defaults).
2. `git switch -c case-studies-redesign`.
3. Put the copy in `src/data/case-studies.data.ts`, with typed studies (slug, meta, hero, stats, slides, sections) and
   rich text for bold, highlight and links.
4. Build a `CaseStudy` component with scoped styles, custom inline SVGs (no lucide) and a client-side carousel,
   accordion and lightbox. Then build `src/app/case-studies/page.tsx` (listing; 7 cards, so balance the grid, e.g.
   one featured card plus 3 + 3) and `src/app/case-studies/[slug]/page.tsx` with `generateStaticParams`
   (static export).
5. Rework `Results.tsx` as teaser cards, if the answer to question 2 says so.
6. Add `/case-studies/` and each study to `src/app/sitemap.ts`.
7. Check at 375/1024/1280/1440 on `npm run dev`, then run `npx tsc --noEmit`, and commit locally. No push.
