// Case studies: listing page and one page per study.
//
// Copy source: Google Doc "EEGNITE- Case Study" (Drive id 1UVLDPv4dHnLDpl9iIUQzDBgFXUl0sZ5iIL4JFnmkMJ8).
// Every heading, paragraph, list item, table cell, note and testimonial below is verbatim from that doc
// (AGENTS.md: 100% word retention). Only these are written for the layout, from figures already in each
// study or visible in its screenshots: eyebrow, meta row, stat cards, comparison note, slide captions and
// alt text, page meta for the six studies the doc gives none for, and which phrases are highlighted.
//
// Rich-text markup used in strings (rendered by components/case-studies/RichText.tsx):
//   **bold**   ==highlight==   [link text](https://url)
// Straight quotes and apostrophes are turned into typographic ones when rendered.

export interface CaseStudySlide {
    src: string;
    width: number;
    height: number;
    /** Lightbox heading and button label, e.g. "Google Search Console report". */
    title: string;
    caption: string;
    subtitle: string;
    alt: string;
}

export interface CaseStudyStrategy {
    title: string;
    text: string;
}

export interface CaseStudyTableRow {
    metric: string;
    before: string;
    after: string;
    growth: string;
    /** Before and after are withheld in the doc (sales and revenue shown as percentages only). */
    withheld?: boolean;
}

export interface CaseStudyTestimonial {
    quote: string;
    name: string;
    role?: string;
    /** Rich text, e.g. "Source: Trustpilot review, 29 May 2026: [link](url)". */
    source?: string;
}

export interface CaseStudy {
    slug: string;
    client: string;
    service: string;
    meta: { title: string; description: string };
    /** Short label above the H1. */
    eyebrow: string;
    /** H1 = titleLead + titleHeadline (verbatim from the doc; headline may carry ==highlight== marks). */
    titleLead: string;
    titleHeadline: string;
    period: string;
    regions: string;
    sector: string;
    stats: { value: string; label: string }[];
    comparison: string;
    slides: CaseStudySlide[];
    overview: string[];
    client_challenges: string[];
    strategies: CaseStudyStrategy[];
    results: {
        intro: string;
        tableHead: [string, string, string, string];
        rows: CaseStudyTableRow[];
        paragraphs: string[];
        aiNote?: string;
        dataNote: string;
    };
    /** null when the doc says "No testimonials yet": the section is hidden. */
    testimonial: CaseStudyTestimonial | null;
}

export const caseStudiesPage = {
    title: "Growth Stories Backed by Measurable Results",
    intro:
        "Every campaign we run starts with a business problem, not a keyword list. These case studies show how EEGNITE turned low visibility, expensive clicks and quiet inboxes into qualified traffic, leads and sales for brands across India, the GCC and Europe. Browse our work by service, from SEO, AEO, and GEO to paid ads, email and social media, and see what we did, why we did it and what changed.",
    metaTitle: "EEGNITE Case Studies | SEO, PPC, Social Media & More",
    metaDescription:
        "See how EEGNITE grows brands through SEO, AEO, GEO, PPC, email marketing and social media marketing services. Browse our case studies and the results behind each strategy.",
    url: "https://www.eegnite.com/case-studies/",
};

const IMG = "/images/case-studies";
const TABLE_HEAD: [string, string, string, string] = ["Metric", "Before", "After", "Growth"];

// Listing order: newest first (by the end of each study's reporting period).
export const caseStudies: CaseStudy[] = [
    // ---------------------------------------------------------------- Setav
    {
        slug: "setav-seo",
        client: "Setav",
        service: "SEO Case Study",
        meta: {
            title: "Setav SEO and Growth Case Study | EEGNITE",
            description:
                "How EEGNITE grew Setav's organic clicks 536% and search impressions 658%, ranked it on page one for \"link in bio India\" and lifted Play Store acquisitions.",
        },
        eyebrow: "Seven months. From brand-only to category.",
        titleLead: "Setav SEO and Growth Case Study:",
        titleHeadline: "==536% More Organic Clicks== and ==Page One for \"Link in Bio India\"==",
        period: "May – November 2026",
        regions: "India",
        sector: "Link-in-bio & Website Builder",
        stats: [
            { value: "+536%", label: "Organic clicks" },
            { value: "+658%", label: "Search impressions" },
        ],
        comparison: "May–Nov 2026 compared with Oct 2025–Apr 2026.",
        slides: [
            {
                src: `${IMG}/setav/gsc-all-search.webp`, width: 1108, height: 832,
                title: "Google Search Console report",
                caption: "Search clicks, six times over.",
                subtitle: "Google Search Console · 776 clicks / 14.4k impressions",
                alt: "Search Console for setav.ai: 776 clicks and 14.4k impressions from 1 May to 30 November 2026, versus 122 clicks and 1.9k impressions from 1 October 2025 to 30 April 2026.",
            },
            {
                src: `${IMG}/setav/gsc-nonbranded.webp`, width: 790, height: 680,
                title: "Non-branded search report",
                caption: "A non-branded channel, from zero.",
                subtitle: "Search Console, non-branded · 57 clicks / 3.2k impressions",
                alt: "Search Console with queries containing setav excluded: 57 clicks and 3.2k impressions from May to November 2026, versus 0 clicks and 23 impressions in the previous seven months.",
            },
            {
                src: `${IMG}/setav/gsc-ai-features.webp`, width: 672, height: 459,
                title: "Generative AI features report",
                caption: "Visible in AI search.",
                subtitle: "Generative AI features · 3.65k impressions / 92 clicks",
                alt: "Search Console generative AI features report: 92 clicks and 3.65k impressions from 1 May to 30 November 2026, with no data in the earlier period.",
            },
            {
                src: `${IMG}/setav/ga4-organic.webp`, width: 1108, height: 832,
                title: "GA4 organic traffic report",
                caption: "Organic sessions up 76%.",
                subtitle: "Google Analytics 4 · 795 organic sessions, Oct–Nov",
                alt: "GA4 Organic Search report: 795 sessions and a 60.13% engagement rate from 1 October to 30 November 2026, versus 452 sessions from 1 August to 30 September 2026.",
            },
            {
                src: `${IMG}/setav/play-console-acquisitions.webp`, width: 1108, height: 832,
                title: "Play Console acquisitions report",
                caption: "App acquisitions, climbing.",
                subtitle: "Google Play Console · 15 (May) to 238 (Nov) a month",
                alt: "Google Play Console monthly user acquisitions from May to November 2026, rising from 15 in May to 238 in November.",
            },
        ],
        overview: [
            "Setav is an India-based platform that lets freelancers, consultants and service providers build a link-in-bio page, a digital business card and a simple website, with bookings and payments built in. When EEGNITE started in May 2026, almost every search click came from people who already knew the Setav name. EEGNITE ran monthly SEO for the website and Play Store listing, helped reposition the product as a link-in-bio plus website builder platform, and managed Setav's Meta ads. Between May and November 2026, organic clicks grew ==**536%**== and search impressions ==**658%**== against the previous seven months. Setav now ranks on ==page one for \"link in bio India\"==, and Play Store user acquisitions climbed from 15 in May to 238 in November.",
        ],
        client_challenges: [
            "Setav serves solopreneurs in India who need one shareable page to show their services, take bookings and get paid. It competes with well-funded global link-in-bio tools and Indian creator platforms.",
            "The website and app, however, were close to invisible in search. In the seven months before EEGNITE started, Setav earned 122 search clicks, and ==none of them came from non-branded searches==. The site was positioned as a digital card app, while the searches with real demand were about link-in-bio tools, personal websites and selling services online. The Play Store listing told the same narrow story, and paid campaigns needed to bring in genuine sign-ups rather than low-quality traffic.",
        ],
        strategies: [
            { title: "Keyword research and repositioning:", text: "We mapped demand across link-in-bio, personal website builder, online payments and selling services, then used it to shift Setav's story from a link-in-bio app to a link-in-bio plus website builder platform." },
            { title: "Website revamp and page rewrites:", text: "Key pages were rewritten around the new positioning and target keywords, with on-page optimisation for both Google and AI answer engines." },
            { title: "Blog content:", text: "Monthly blogs answered the questions Setav's audience asks before choosing a tool, such as selling on Instagram without a website and what a website costs in India." },
            { title: "Off-page SEO and local signals:", text: "Around 20 backlinks a month from profile building, business listings, image submissions and Web 2.0 blogs, plus Google Business Profile updates." },
            { title: "Play Store listing:", text: "The app listing description and details were updated to match the new target audience and positioning." },
            { title: "Meta ads:", text: "EEGNITE planned and ran Setav's Meta campaigns to drive sign-ups, reviewing sign-up quality with the client." },
        ],
        results: {
            intro: "Over seven months, Setav moved from a brand-only search presence to ranking for the category it wants to own.",
            tableHead: TABLE_HEAD,
            rows: [
                { metric: "Organic clicks (Search Console)", before: "122", after: "776", growth: "+536%" },
                { metric: "Search impressions (Search Console)", before: "1.9k", after: "14.4k", growth: "+658%" },
                { metric: "Non-branded clicks (Search Console)", before: "0", after: "57", growth: "New channel" },
                { metric: "Non-branded impressions (Search Console)", before: "23", after: "3.2k", growth: "New channel" },
                { metric: "Organic sessions, Oct–Nov vs Aug–Sep (GA4)", before: "452", after: "795", growth: "+76%" },
                { metric: "Paid Social sessions, Oct–Nov vs Aug–Sep (GA4)", before: "5,849", after: "9,207", growth: "+57%" },
                { metric: "Monthly app user acquisitions (Play Console)", before: "15 (May)", after: "238 (Nov)", growth: "+1,487%" },
            ],
            paragraphs: [
                "==\"Link in bio India\" now sits at position 4.2== and brought 16 clicks from 438 impressions, while \"topmate alternatives\" and \"astrotalk alternative\" both rank in the top five. Google's generative AI features showed Setav pages **3.65k times** and sent **92 clicks** between May and November. Organic visitors are also among the most engaged on the site, with a 60% engagement rate. App acquisitions rose fastest from August, when the Meta campaign and the SEO work were both running, so that growth reflects the combined programme rather than SEO alone.",
            ],
            dataNote:
                "Data notes: Search Console compares 1 May to 30 Nov 2026 with 1 Oct 2025 to 30 Apr 2026. GA4 tracking on setav.ai began in August 2026, so GA4 figures compare Oct–Nov with Aug–Sep 2026. The generative AI features report has no data before May 2026, so no growth figure is given for it. Meta Ads Manager data was not available for this case study.",
        },
        testimonial: {
            quote:
                "EEGNITE has been working as not just as an agency but a true partner. They helped us in Keywords research, AI optimisation and website content creation. Which improved our SEO ranking significantly. It is now showing in first page for search queries such as \"Link in Bio India\". ==The website revamp was smooth with them== and a lot has been improved since they got onboarded. The best part, it was not us who were chasing them for improvements to website. They took ownership and were proactively pointing out the things that can improve Setav website and overall product.",
            name: "Tarun Goyal",
            role: "Founder, Setav",
            source: "Source: Trustpilot review, 8 July 2026: [https://www.trustpilot.com/reviews/6a4de3c846951adef4750657](https://www.trustpilot.com/reviews/6a4de3c846951adef4750657)",
        },
    },

    // ---------------------------------------------------------- Chessbazaar
    {
        slug: "chessbazaar-seo",
        client: "CHESSBAZAAR",
        service: "SEO Case Study",
        meta: {
            title: "CHESSBAZAAR SEO Case Study | EEGNITE",
            description:
                "How EEGNITE grew CHESSBAZAAR's non-branded search impressions 60% and collection page clicks 35% in 60 days, with organic revenue up in November.",
        },
        eyebrow: "Sixty days. Collection pages, lifted.",
        titleLead: "CHESSBAZAAR SEO Case Study:",
        titleHeadline: "==60% More Non-Branded Impressions== and ==35% More Collection Page Clicks== in 60 Days",
        period: "October – November 2026",
        regions: "United States",
        sector: "Chess E-commerce",
        stats: [
            { value: "+60%", label: "Non-branded impressions" },
            { value: "+35%", label: "Collection page clicks" },
        ],
        comparison: "Oct–Nov 2026 compared with Aug–Sep 2026.",
        slides: [
            {
                src: `${IMG}/chessbazaar/gsc-nonbranded.webp`, width: 790, height: 700,
                title: "Non-branded search report",
                caption: "Non-branded reach, up 60%.",
                subtitle: "Search Console, non-branded · 494k impressions / 1.17k clicks",
                alt: "Search Console with queries containing baz excluded: 1.17k clicks and 494k impressions from 1 October to 30 November 2026, versus 793 clicks and 308k impressions from 1 August to 30 September 2026.",
            },
            {
                src: `${IMG}/chessbazaar/gsc-collection-pages.webp`, width: 790, height: 700,
                title: "Collection pages report",
                caption: "Collection pages, earning clicks.",
                subtitle: "Search Console, collection pages · 860 clicks / 124k impressions",
                alt: "Search Console filtered to collection pages: 860 clicks and 124k impressions in October and November 2026, versus 636 clicks and 73k impressions in August and September 2026.",
            },
            {
                src: `${IMG}/chessbazaar/gsc-all-search.webp`, width: 790, height: 700,
                title: "Google Search Console report",
                caption: "Total search visibility.",
                subtitle: "Google Search Console · 787k impressions / 5.73k clicks",
                alt: "Search Console for all searches: 5.73k clicks and 787k impressions with an average position of 7.2 in October and November 2026, versus 5.52k clicks, 557k impressions and position 9 in August and September 2026.",
            },
            {
                src: `${IMG}/chessbazaar/gsc-ai-features.webp`, width: 942, height: 707,
                title: "Generative AI features report",
                caption: "AI features, nearly doubled.",
                subtitle: "Generative AI features · 89.3k impressions / 1.06k clicks",
                alt: "Search Console generative AI features report: 1.06k clicks and 89.3k impressions in October and November 2026, versus 834 clicks and 46k impressions in August and September 2026.",
            },
            {
                src: `${IMG}/chessbazaar/ga4-organic-oct-nov.webp`, width: 1108, height: 832,
                title: "GA4 organic traffic report",
                caption: "Organic sessions, holding the gains.",
                subtitle: "Google Analytics 4 · 9,853 organic sessions, Oct–Nov",
                alt: "GA4 Organic Search report: 9,853 sessions from 1 October to 30 November 2026, up 6.65% on 9,239 sessions from 1 August to 30 September 2026, with revenue hidden.",
            },
            {
                src: `${IMG}/chessbazaar/ga4-organic-nov.webp`, width: 1108, height: 832,
                title: "GA4 organic report, November",
                caption: "November, the turning point.",
                subtitle: "Google Analytics 4 · 13 organic key events in November",
                alt: "GA4 Organic Search report for November 2026 against October 2026: 5,174 sessions versus 4,724 and 13 key events versus 5, with revenue hidden.",
            },
        ],
        overview: [
            "CHESSBAZAAR is an online store selling handcrafted wooden chess sets, pieces, boards and storage boxes, with the United States as its main market. Most of its search traffic came from people already looking for the brand, while the collection pages that should win buyer searches sat on page two. EEGNITE began SEO in October 2026 with a technical audit, collection page optimisation, image alt text, backlinks and Google Business Profile work. In the first two months, non-branded search impressions grew ==**60%**==, non-branded clicks rose ==**47%**== and collection page clicks climbed ==**35%**==. Impressions in Google's AI features nearly doubled, and November organic revenue came in 51% above the August–September monthly average.",
        ],
        client_challenges: [
            "CHESSBAZAAR sells to chess players and collectors who care about craftsmanship, from tournament sets to luxury and reproduction antique pieces. It also runs Google Ads, so organic search needed to pull its own weight.",
            "The site, however, leaned heavily on its brand name. In August and September, branded searches such as \"chessbazaar\" and \"chess bazaar\" drove most search clicks, while non-branded queries averaged position 9. Core collection pages such as chess pieces, luxury chess pieces and tournament chess sets ==ranked between positions 8 and 24==, below the point where buyers click. Many product images also had no alt text, which limited image search visibility and accessibility.",
        ],
        strategies: [
            { title: "Technical SEO audit:", text: "We audited the store for crawl, indexing and on-page issues and documented every fix in a technical SEO audit for the team." },
            { title: "Collection page optimisation:", text: "Ten priority collection pages were optimised for the searches US buyers use when shopping for chess sets, pieces and boards." },
            { title: "Image alt text:", text: "We wrote descriptive, keyword-relevant alt text for the 100 most-used product images, which appear in more than 2,000 places across the store." },
            { title: "Link building and Google Business Profile:", text: "Monthly backlinks and Google Business Profile updates built authority and local trust signals." },
            { title: "Reporting on organic revenue:", text: "Because Shopify combines organic and Google Ads orders, we tracked organic sales through GA4 so the client could see what SEO alone was delivering." },
        ],
        results: {
            intro: "Within 60 days, CHESSBAZAAR's non-branded visibility grew and its collection pages started earning more clicks.",
            tableHead: ["Metric", "Before (Aug–Sep)", "After (Oct–Nov)", "Growth"],
            rows: [
                { metric: "Search impressions (Search Console)", before: "557k", after: "787k", growth: "+41%" },
                { metric: "Non-branded impressions (Search Console)", before: "308k", after: "494k", growth: "+60%" },
                { metric: "Non-branded clicks (Search Console)", before: "793", after: "1.17k", growth: "+47%" },
                { metric: "Collection page clicks (Search Console)", before: "636", after: "860", growth: "+35%" },
                { metric: "Collection page impressions (Search Console)", before: "73k", after: "124k", growth: "+70%" },
                { metric: "Average non-branded position (Search Console)", before: "9", after: "7", growth: "2 places higher" },
                { metric: "Organic sessions (GA4)", before: "9,239", after: "9,853", growth: "+7%" },
                { metric: "Impressions in Google AI features (Search Console)", before: "46k", after: "89.3k", growth: "+94%" },
            ],
            paragraphs: [
                "==Buyer searches moved the most.== \"Chess setup board\" climbed from position **25.3 to 1.1**, \"buy wooden chess pieces\" went from no clicks to 11, and \"chess pieces for sale\" grew from 4 to 15 clicks. The luxury chess pieces collection tripled its clicks from **22 to 67** as it rose from position 8.5 to 6.6. Organic revenue held level across the two months as a whole (down 1%), because October dipped while the new pages bedded in. November was the turning point: organic revenue was ==**223%** above October== and **51%** above the August–September monthly average, and organic key events rose to 13 from an average of 9.5 a month. About half of November's organic sales came in Black Friday week, so part of that lift is seasonal.",
            ],
            aiNote:
                "**AEO and GEO:** CHESSBAZAAR pages appeared ==89.3k times== in Google's generative AI features in October and November, up 94% on August and September, and those placements sent **1.06k clicks**, up 27%.",
            dataNote:
                "Data notes: Search Console and GA4 compare 1 Oct to 30 Nov 2026 with 1 Aug to 30 Sep 2026. Non-branded figures exclude queries containing \"baz\" (chessbazaar, chess bazaar, chess bazar and similar). Revenue is reported as percentage change only. Shopify store totals are not used because they combine organic and Google Ads orders.",
        },
        testimonial: null,
    },

    // -------------------------------------------------------------- PetYu.de
    {
        slug: "petyu-seo",
        client: "PetYu.de",
        service: "SEO Case Study",
        meta: {
            title: "PetYu.de SEO Case Study | EEGNITE",
            description:
                "How EEGNITE grew PetYu.de's organic clicks 137% and search impressions 13x in Germany with German content, Shopify technical SEO and localisation.",
        },
        eyebrow: "One year on. Found in German search.",
        titleLead: "PetYu.de SEO Case Study:",
        titleHeadline: "==137% More Organic Clicks== and ==13x More Search Impressions== in Germany",
        period: "September – November 2026",
        regions: "Germany",
        sector: "Pet Supplements E-commerce",
        stats: [
            { value: "+137%", label: "Organic clicks" },
            { value: "+1,268%", label: "Search impressions" },
        ],
        comparison: "Sep–Nov 2026 compared with Sep–Nov 2025.",
        slides: [
            {
                src: `${IMG}/petyu/gsc-all-search.webp`, width: 790, height: 680,
                title: "Google Search Console report",
                caption: "Thirteen times the visibility.",
                subtitle: "Google Search Console · 65.4k impressions / 421 clicks",
                alt: "Search Console comparison: 421 clicks and 65.4k impressions from 1 September to 30 November 2026, versus 178 clicks and 4.78k impressions in the same months of 2025.",
            },
            {
                src: `${IMG}/petyu/gsc-nonbranded.webp`, width: 790, height: 680,
                title: "Non-branded search report",
                caption: "Found for symptom searches.",
                subtitle: "Search Console, non-branded · 32.3k impressions / 46 clicks",
                alt: "Search Console with queries containing pet excluded: 46 clicks and 32.3k impressions from September to November 2026, versus 2 clicks and 2.08k impressions a year earlier.",
            },
        ],
        overview: [
            "PetYu.de is a German online store for natural pet supplements that support digestion, joints and oral health in dogs and cats. Its Shopify store was ranking for very little beyond the brand name, and the content it had was not reaching pet owners searching for answers. EEGNITE took on German-language SEO, content and technical work for the store. Comparing September to November 2026 with the same months of 2025, organic clicks grew ==**137%**==, search impressions rose ==**1,268%**== and non-branded impressions grew from 2.08k to 32.3k. PetYu now appears for the ==symptom searches German pet owners make==, such as \"hund hat harten bauch\" and \"katze durchfall nach antibiotika\".",
        ],
        client_challenges: [
            "PetYu, run by bluefrog pharma GmbH, sells three core supplements, Verdauung, Gelenke and Mundhygiene, to dog and cat owners in Germany. Its buyers usually start with a symptom, not a product name.",
            "The store, however, was built around products rather than the questions owners ask. In autumn 2025, it earned only 4.78k search impressions in three months, and ==non-branded searches brought just 2 clicks== at an average position of 33. A site relaunch left Search Console issues to resolve, product pages ranked far down the results, and Google Merchant Center listings rarely showed. PetYu needed German content and technical foundations that Google could trust for pet health topics.",
        ],
        strategies: [
            { title: "Search data analysis and content strategy:", text: "We analysed Search Console data to find where impressions were not turning into clicks, then built a two-track plan: informational content on symptoms, and commercial pages for the supplement categories." },
            { title: "German blog content and rewrites:", text: "We wrote new German blog posts on dog and cat health and rewrote low-performing posts, such as the guides to sudden limping in dogs and oral hygiene for dogs and cats." },
            { title: "Shopify technical SEO:", text: "We audited and resolved Search Console issues, reviewed robots.txt, handled noindex tags and URL redirects, and optimised schema markup." },
            { title: "On-page localisation:", text: "German meta titles and descriptions, image alt text and Google Merchant Center product highlights were optimised for German search behaviour." },
            { title: "Google Business Profile and off-page SEO:", text: "Regular Google Business Profile posts, free backlinks and Pinterest pins supported authority and discovery." },
        ],
        results: {
            intro: "Year on year, PetYu.de turned a near-invisible store into one that German pet owners find when they search for help.",
            tableHead: ["Metric", "Before (Sep–Nov 2025)", "After (Sep–Nov 2026)", "Growth"],
            rows: [
                { metric: "Organic clicks (Search Console)", before: "178", after: "421", growth: "+137%" },
                { metric: "Search impressions (Search Console)", before: "4.78k", after: "65.4k", growth: "+1,268%" },
                { metric: "Non-branded impressions (Search Console)", before: "2.08k", after: "32.3k", growth: "+1,453%" },
                { metric: "Non-branded clicks (Search Console)", before: "2", after: "46", growth: "23x" },
                { metric: "Average position (Search Console)", before: "19", after: "16.8", growth: "2.2 places higher" },
            ],
            paragraphs: [
                "==Symptom content now does the heavy lifting.== \"Hund hat harten bauch\" earned 621 impressions at position **8.5**, \"katze durchfall nach antibiotika\" reached position **6.3** with 7 clicks, and \"hund humpelt plötzlich ohne schmerzen\" now ranks at position **6.8**, matching the limping guide we rewrote. \"Was dürfen katzen trinken außer wasser\" climbed from position **21 to 5**. Average CTR is lower than last year because PetYu now appears for many more informational searches, which brings far more impressions per click.",
            ],
            dataNote:
                "Data notes: Search Console compares 1 Sep to 30 Nov 2026 with 1 Sep to 30 Nov 2025, as the exact engagement start month was not confirmed. Non-branded figures exclude queries containing \"pet\". GA4 is not used because total sessions across every channel fell 88% year on year, which points to a tracking or consent change rather than real traffic. Shopify sales are not reported because order volume is too low for meaningful percentages.",
        },
        testimonial: {
            quote: "Always on time, very efficient, customer oriented and with lots of creativity. ==Working together has been my pleasure!==",
            name: "Dario Vettese",
            role: "Managing Director, bluefrog pharma GmbH / PetYu",
            source: "Source: EEGNITE testimonials page: [https://www.eegnite.com/testimonials/](https://www.eegnite.com/testimonials/) (an independent third-party listing for this review was not found)",
        },
    },

    // --------------------------------------------------------------- P&S Co.
    {
        slug: "ps-co-seo",
        client: "P&S Co.",
        service: "SEO Case Study",
        meta: {
            title: "P&S Co. SEO Case Study | EEGNITE",
            description:
                "How EEGNITE grew P&S Co.'s search-referred sales 186% and non-branded impressions 4x with festive collection pages, metadata and structured data.",
        },
        eyebrow: "Seven months. Festive searches, won.",
        titleLead: "P&S Co. SEO Case Study:",
        titleHeadline: "==186% More Search-Referred Sales== and ==4x Non-Branded Impressions==",
        period: "April – October 2026",
        regions: "India · UK · USA",
        sector: "Kidswear E-commerce",
        stats: [
            { value: "+186%", label: "Search-referred sales" },
            { value: "+298%", label: "Non-branded impressions" },
        ],
        comparison: "Sales: Aug–Oct 2026 vs Aug–Oct 2025. Impressions: Oct vs Mar 2026.",
        slides: [
            {
                src: `${IMG}/ps-co/gsc-nonbranded.webp`, width: 790, height: 680,
                title: "Non-branded search report",
                caption: "Non-branded reach, four times over.",
                subtitle: "Search Console, non-branded · 65.2k impressions / 1.25k clicks",
                alt: "Search Console non-branded queries: 1.25k clicks and 65.2k impressions in October 2026, versus 547 clicks and 16.4k impressions in March 2026.",
            },
            {
                src: `${IMG}/ps-co/shopify-sales-by-referrer.webp`, width: 870, height: 580,
                title: "Shopify sales by referrer report",
                caption: "Search that sells.",
                subtitle: "Shopify · 44 search-referred orders vs 22, Aug–Oct",
                alt: "Shopify sales by order referrer for 1 August to 31 October 2026 against the same period of 2025: 44 search-referred orders versus 22, with sales values hidden.",
            },
            {
                src: `${IMG}/ps-co/ga4-organic-channels.webp`, width: 1108, height: 832,
                title: "GA4 organic channels report",
                caption: "Organic Shopping, from 42 to 629.",
                subtitle: "Google Analytics 4 · Organic Search and Organic Shopping",
                alt: "GA4 traffic acquisition for 1 April to 31 October 2026 against 1 September 2025 to 31 March 2026: Organic Search sessions up 17.86% to 26,565 and Organic Shopping sessions up from 42 to 629.",
            },
            {
                src: `${IMG}/ps-co/gsc-ai-features.webp`, width: 658, height: 450,
                title: "Generative AI features report",
                caption: "Seen in AI search.",
                subtitle: "Generative AI features · 24k impressions / 228 clicks",
                alt: "Search Console generative AI features report from mid-May 2026: 228 clicks and 24k impressions.",
            },
        ],
        overview: [
            "P&S Co. is a premium children's ethnic and traditional wear brand based in Kolkata, with stores in Kolkata and Hyderabad and customers in the UK, USA and beyond. Its collections were broad and generic, with no pages built for the festive and occasion searches parents make. EEGNITE ran a seven-month SEO programme from April 2026 covering a site audit, keyword research, a new page hierarchy, new collection page content, metadata, structured data, content and link building. Monthly non-branded impressions grew ==**298%**== and non-branded clicks rose ==**129%**==. Sales from search referrals grew ==**186%**== in August to October against the same months of 2025, and orders from search doubled.",
        ],
        client_challenges: [
            "P&S Co. makes festive and occasion wear for girls, boys and infants, including lehengas, kurta pyjama sets, Nehru jacket sets, Jamna sets and twinning sets for siblings.",
            "The website, however, was built around a broad audience and product-type collections. Parents searching for \"boys navratri kurta\", \"durga puja dress for girls\" or \"sibling sets\" ==had no dedicated page to land on==, and the same intro text appeared on every collection page. Most search traffic came from people already searching for the brand name. The Jamna set pages for boys and girls also needed to be stronger and more focused. In a crowded kidswear market, every missed festive search meant a missed order.",
        ],
        strategies: [
            { title: "Site audit and technical SEO:", text: "We audited the site for technical and structural issues and added schema markup so search engines could read collection and product pages clearly." },
            { title: "Keyword research:", text: "We mapped the searches parents use for festivals, occasions, age groups and outfit types to the pages the site needed." },
            { title: "New page hierarchy and collection pages:", text: "We recommended a new structure of audience, product-type and festival collections, including Navratri, Durga Puja, Diwali, Janmashtami, Raksha Bandhan, Eid and Holi, plus Teenagers, Twinning & Siblings and focused Boys and Girls Jamna set pages. The P&S Co. team completed the revamp by July." },
            { title: "Metadata and collection content:", text: "We wrote page-wise metadata, updated collection page content and recommended managing each collection's intro through a dynamic Shopify field, so every collection carries its own copy that can be optimised without development changes." },
        ],
        results: {
            intro: "Once the new collections went live, P&S Co. gained search visibility and turned it into sales.",
            tableHead: TABLE_HEAD,
            rows: [
                { metric: "Non-branded impressions, Oct vs Mar 2026 (Search Console)", before: "16.4k", after: "65.2k", growth: "+298%" },
                { metric: "Non-branded clicks, Oct vs Mar 2026 (Search Console)", before: "547", after: "1.25k", growth: "+129%" },
                { metric: "Search-referred sales, Aug–Oct vs 2025 (Shopify)", before: "Values withheld", after: "", growth: "+186%", withheld: true },
                { metric: "Search-referred orders, Aug–Oct vs 2025 (Shopify)", before: "22", after: "44", growth: "+100%" },
                { metric: "Organic search revenue, Apr–Oct vs Sep–Mar (GA4)", before: "Values withheld", after: "", growth: "+47%", withheld: true },
                { metric: "Organic Shopping sessions, Apr–Oct vs Sep–Mar (GA4)", before: "42", after: "629", growth: "+1,398%" },
            ],
            paragraphs: [
                "==New collection pages brought in searches the site never reached before.== \"Kids kurta pajama\" went from no impressions in March to **1,381** in October at an average position of 9.2. Organic search sessions grew 18% across the seven months, with a 94% engagement rate and over two minutes of engagement per session, and free product listings in Google Shopping grew from **42 to 629** sessions.",
            ],
            aiNote:
                "**AEO and GEO:** Google's generative AI features showed P&S Co. pages ==24k times== and sent **228 clicks** between mid-May and October 2026, and GA4 recorded **180 sessions from AI assistants**, a channel that sent no traffic in the previous seven months.",
            dataNote:
                "Data notes: Non-branded figures use Search Console's own branded-query classification, which covers this property from March 2026, so the comparison is October against March (the month before work began). It still counts some misspelled brand searches as non-branded. Shopify search referrals compare 1 Aug to 31 Oct 2026 with the same period of 2025. GA4 compares 1 Apr to 31 Oct 2026 with 1 Sep 2025 to 31 Mar 2026. Sales and revenue are shown as percentages only.",
        },
        testimonial: null,
    },

    // ------------------------------------------------------------- SRC Farms
    {
        slug: "src-farms-seo",
        client: "SRC Farms",
        service: "SEO Case Study",
        meta: {
            title: "SRC Farms SEO Case Study | EEGNITE",
            description:
                "How EEGNITE grew SRC Farms' organic clicks 367% and search impressions 405% in six months and took \"A2 milk\" to page one in Kolkata.",
        },
        eyebrow: "Six months. A new search footprint.",
        titleLead: "SRC Farms SEO Case Study:",
        titleHeadline: "==367% More Organic Clicks== and ==Page One for \"A2 Milk\"==",
        period: "March – September 2026",
        regions: "Kolkata · Howrah",
        sector: "A2 Dairy E-commerce",
        stats: [
            { value: "+367%", label: "Organic clicks" },
            { value: "+405%", label: "Search impressions" },
        ],
        comparison: "16 Mar–15 Sep 2026 compared with 16 Sep 2025–15 Mar 2026.",
        slides: [
            {
                src: `${IMG}/src-farms/gsc-all-search.webp`, width: 790, height: 680,
                title: "Google Search Console report",
                caption: "Search visibility, five times over.",
                subtitle: "Google Search Console · 2.3k clicks / 101k impressions",
                alt: "Search Console comparison: 2.3k clicks and 101k impressions from 16 March to 15 September 2026, versus 493 clicks and 20k impressions from 16 September 2025 to 15 March 2026.",
            },
            {
                src: `${IMG}/src-farms/gsc-nonbranded.webp`, width: 790, height: 680,
                title: "Non-branded search report",
                caption: "Non-branded demand, captured.",
                subtitle: "Search Console, non-branded · 391 clicks / 43.5k impressions",
                alt: "Search Console with queries containing src excluded: 391 clicks and 43.5k impressions, versus 120 clicks and 9.79k impressions in the previous six months.",
            },
            {
                src: `${IMG}/src-farms/seranking-rankings-summary.webp`, width: 1108, height: 832,
                title: "SE Ranking rankings summary",
                caption: "More keywords on page one.",
                subtitle: "SE Ranking, Kolkata · 25 of 83 keywords in the top 10",
                alt: "SE Ranking summary for 83 keywords in Kolkata on 16 March and 15 September 2026: 25 keywords in the top 10, up 7, and 31 in the top 30, up 9.",
            },
            {
                src: `${IMG}/src-farms/seranking-keyword-positions.webp`, width: 1108, height: 832,
                title: "SE Ranking keyword positions",
                caption: "From unranked to page one.",
                subtitle: "SE Ranking · \"a2 milk\" at 9, \"a2 cow milk\" at 5",
                alt: "SE Ranking keyword table: a2 milk (22.2K searches) moved from unranked on 16 March to position 9 on 15 September 2026, and a2 cow milk (6.6K) from unranked to position 5.",
            },
            {
                src: `${IMG}/src-farms/ga4-organic.webp`, width: 1108, height: 832,
                title: "GA4 organic traffic report",
                caption: "Organic visitors who stay.",
                subtitle: "Google Analytics 4 · 2,187 organic sessions / 72% engaged",
                alt: "GA4 Organic Search report for 16 March to 15 September 2026: 2,187 sessions, 1,577 engaged sessions and a 72.11% engagement rate.",
            },
            {
                src: `${IMG}/src-farms/ga4-events.webp`, width: 1108, height: 832,
                title: "GA4 events report",
                caption: "Traffic that shops.",
                subtitle: "Google Analytics 4 · 3,117 add-to-carts",
                alt: "GA4 events report for 16 March to 15 September 2026, including 36,177 page views and 3,117 add-to-cart events.",
            },
            {
                src: `${IMG}/src-farms/gsc-ai-features.webp`, width: 790, height: 540,
                title: "Generative AI features report",
                caption: "Early visibility in AI search.",
                subtitle: "Generative AI features · 10k impressions / 233 clicks",
                alt: "Search Console generative AI features report: 233 clicks and 10k impressions from 16 March to 15 September 2026, with no data in the earlier period.",
            },
            {
                src: `${IMG}/src-farms/seranking-ai-overview-jul-dec.webp`, width: 1108, height: 832,
                title: "SE Ranking AI Overview tracker, July to December",
                caption: "Linked in AI Overviews.",
                subtitle: "SE Ranking AI tracker · 18% of AI Overviews link to SRC Farms",
                alt: "SE Ranking AI Results Tracker comparing 1 July and 1 December 2026: AI Overviews appear for 92% of tracked prompts, 18% link to SRC Farms, up 18, and 9% link to it in the top three.",
            },
            {
                src: `${IMG}/src-farms/seranking-ai-overview-dec.webp`, width: 1108, height: 832,
                title: "SE Ranking AI Overview tracker, December",
                caption: "Where AI search stands now.",
                subtitle: "SE Ranking AI tracker · 1–3 December 2026",
                alt: "SE Ranking AI Results Tracker for 1 to 3 December 2026: AI Overviews for 92% of tracked prompts, with SRC Farms mentioned in 36% and linked in 27%.",
            },
        ],
        overview: [
            "SRC Farms is a fully automated A2 dairy farm in Hooghly, West Bengal, delivering farm-fresh milk, ghee, paneer and curd to homes across Kolkata and Howrah. After a full website relaunch, the brand had almost no search footprint. EEGNITE built a full-funnel SEO programme for its farm-to-door e-commerce model, covering keyword research, technical fixes, product content and local SEO. In six months, organic clicks grew ==**367%**== and search impressions rose ==**405%**==. \"A2 milk\", a 22,200-search keyword where SRC Farms did not rank at all, now sits at ==position 9==, and SRC Farms is starting to be cited as a source in Google's AI Overviews.",
        ],
        client_challenges: [
            "SRC Farms sells A2 milk, ghee, paneer, curd and organic fertiliser, with a subscription option for recurring home delivery through its website and app. Its audience is health-conscious households across Kolkata, Howrah and West Bengal that want trustworthy, farm-direct dairy.",
            "The relaunched website, however, started with ==no search equity==. It had no rankings for high-volume searches like \"A2 milk\" and \"A2 cow milk\", so clicks and impressions sat far below what the product range deserved. The Google Business Profile was weak, and organic and direct traffic were minimal. Local shoppers searching \"near me\" simply could not find the brand.",
        ],
        strategies: [
            { title: "Keyword research and competitor analysis:", text: "We mapped buyer-intent searches to every product and delivery area, then used competitor gaps to decide what to build first." },
            { title: "Technical and on-page SEO:", text: "We fixed Core Web Vitals and crawl and indexing issues, optimised every page and added Local Business and Product schema site-wide." },
            { title: "Product content and blogging:", text: "New pages for every core category and product highlighted A2 credentials, freshness and sourcing, backed by monthly SEO-optimised blogs on high-intent topics." },
            { title: "Local SEO and authority building:", text: "Weekly Google Business Profile posts, white-hat link building and monthly PR submissions built local visibility, while a monthly audit kept improving results." },
            { title: "AI search tracking:", text: "We tracked how often Google's AI Overviews mention and link to SRC Farms for priority dairy questions, and used the gaps to shape content." },
        ],
        results: {
            intro: "Over the six-month campaign, SRC Farms grew search visibility, won new high-volume rankings and turned that traffic into shopping activity.",
            tableHead: TABLE_HEAD,
            rows: [
                { metric: "Organic clicks (Search Console)", before: "493", after: "2.3k", growth: "+367%" },
                { metric: "Search impressions (Search Console)", before: "20k", after: "101k", growth: "+405%" },
                { metric: "Non-branded clicks (Search Console)", before: "120", after: "391", growth: "+226%" },
                { metric: "Non-branded impressions (Search Console)", before: "9.79k", after: "43.5k", growth: "+344%" },
                { metric: "Keywords in the top 10 (SE Ranking, Kolkata)", before: "18", after: "25", growth: "+7 keywords" },
                { metric: "Keywords in the top 30 (SE Ranking, Kolkata)", before: "22", after: "31", growth: "+9 keywords" },
            ],
            paragraphs: [
                "==The biggest ranking wins came on terms SRC Farms did not rank for at all in March:== \"A2 milk\" (22,200 monthly searches) reached position **9**, \"A2 cow milk\" (6,600) reached **5**, \"A2 desi cow milk\" reached **2** and \"desi A2 milk near me\" reached **1**. \"A2 milk Kolkata\" climbed from **12 to 6** and \"A2 milk farm near me\" from **2 to 1**, while \"farm fresh milk\" held position 1. Organic visitors also engaged deeply: GA4 recorded **2,187 organic sessions** with a 72% engagement rate, and the store logged 2,582 product views, **3,117 add-to-carts** and 1,186 checkouts started over the period.",
            ],
            aiNote:
                "**AEO and GEO:** Google's generative AI features showed SRC Farms pages ==10k times== and sent **233 clicks** between mid-May and mid-September. In SE Ranking's AI Overview tracker, SRC Farms went from **0% to 18%** of tracked AI Overviews linking to its site between 1 July and 1 December 2026, and 9% now link to it in the top three sources. GA4 also recorded 55 sessions from AI assistants with a 93% engagement rate. Over the same period AI Overviews began appearing for far more of the tracked prompts (33% to 92%), and SRC Farms is named without a link in fewer of them, so linked citations are the measure to keep building.",
            dataNote:
                "Data notes: Search Console compares 16 Mar to 15 Sep 2026 with 16 Sep 2025 to 15 Mar 2026. SE Ranking compares tracked positions on 16 Mar and 15 Sep 2026 for 83 keywords in Kolkata. GA4 and e-commerce event tracking were not fully in place before March 2026, so GA4 figures cover the campaign period only. The generative AI features report has no data before mid-May 2026.",
        },
        testimonial: {
            quote:
                "Anish and his team go out of their way to ensure the project is on track, they flag issues early, and are eager to solve issues or provide help that doesn't come under their scope of work. ==SEO expertise is at par with the best==, and would definitely recommend their SEO services.",
            name: "Rushil Jain",
            role: "SRC Farms",
            source: "Source: Trustpilot review, 29 May 2026: [https://www.trustpilot.com/reviews/6a19478612344fe116e9392d](https://www.trustpilot.com/reviews/6a19478612344fe116e9392d)",
        },
    },

    // -------------------------------------------------------------- Eshaarya
    {
        slug: "eshaarya-seo",
        client: "Eshaarya",
        service: "SEO Case Study",
        meta: {
            title: "Eshaarya SEO Case Study | EEGNITE",
            description:
                "How EEGNITE took Eshaarya, a US personalised gifts store, from 38 to 734 organic clicks in three months with collection copy and keyword-led listings.",
        },
        eyebrow: "Three months. From 38 to 734 clicks.",
        titleLead: "Eshaarya SEO Case Study:",
        titleHeadline: "From ==38 to 734 Organic Clicks== in Three Months",
        period: "May – July 2026",
        regions: "United States",
        sector: "Personalised Gifts E-commerce",
        stats: [
            { value: "+1,832%", label: "Organic clicks" },
            { value: "+219%", label: "Search impressions" },
        ],
        comparison: "May–Jul 2026 compared with Feb–Apr 2026.",
        slides: [
            {
                src: `${IMG}/eshaarya/gsc-all-search.webp`, width: 790, height: 680,
                title: "Google Search Console report",
                caption: "From 38 clicks to 734.",
                subtitle: "Google Search Console · 734 clicks / 6.3% CTR",
                alt: "Search Console comparison: 734 clicks, 11.7k impressions and a 6.3% click-through rate from 1 May to 31 July 2026, versus 38 clicks, 3.67k impressions and 1% from 1 February to 30 April 2026.",
            },
            {
                src: `${IMG}/eshaarya/gsc-nonbranded.webp`, width: 790, height: 680,
                title: "Non-branded search report",
                caption: "Gift searches, from zero.",
                subtitle: "Search Console, non-branded · 359 clicks / 7.01k impressions",
                alt: "Search Console with queries containing esha excluded: 359 clicks, 7.01k impressions and an average position of 25.5 from May to July 2026, versus 0 clicks, 271 impressions and position 62.4 from February to April 2026.",
            },
            {
                src: `${IMG}/eshaarya/ga4-traffic-acquisition.webp`, width: 1108, height: 832,
                title: "GA4 traffic acquisition report",
                caption: "The most engaged visitors.",
                subtitle: "Google Analytics 4 · 678 organic sessions / 75% engaged",
                alt: "GA4 traffic acquisition for 1 May to 31 July 2026: Organic Search brought 678 sessions with a 75.37% engagement rate and 1 minute 32 seconds of engagement, against 24.76% for all traffic.",
            },
        ],
        overview: [
            "Eshaarya is a US-focused Shopify store selling personalised gifts for family, partners and friends. EEGNITE designed and developed the store, then ran SEO and content from May to July 2026. The work covered keyword research, keyword-optimised collection pages and product listings, and a content strategy written for gift buyers. Compared with February to April 2026, organic clicks grew from ==**38 to 734**==, impressions rose ==**219%**== and click-through rate climbed from 1% to 6.3%. Non-branded searches went from zero clicks to 359, with gift searches such as \"personalized gift for sister\" jumping from position 87 to 26.",
        ],
        client_challenges: [
            "Eshaarya sells custom jewellery, engraved keepsakes, photo gifts and home décor, personalised for birthdays, anniversaries and family occasions. Its buyers search by recipient and occasion, such as gifts for a sister, a girlfriend or a grandparent.",
            "The store, however, had ==almost no search presence==. From February to April 2026 it earned 38 search clicks, none from non-branded searches, and its gift keywords sat around position 62. In a crowded personalised gifts market, the store needed pages that matched how people actually shop for gifts.",
        ],
        strategies: [
            { title: "Store design and development:", text: "EEGNITE designed and built the Shopify store, with collections organised around who the gift is for." },
            { title: "Keyword research:", text: "We used Google Keyword Planner data to map birthday, anniversary and recipient searches, plus related query fan-outs such as engraved gifts, custom jewellery and personalised photo gifts, to the right pages." },
            { title: "Collection page copywriting:", text: "We wrote SEO collection content for recipient pages such as girlfriend, wife and sister, keeping keyword density under 2% and adding contextual internal links between related collections." },
            { title: "Product listings and content strategy:", text: "Product listings were written around target keywords, within a wider content strategy written for the end customer." },
        ],
        results: {
            intro: "In three months, Eshaarya went from a store that searchers rarely saw to one that ranked and earned clicks for gift searches.",
            tableHead: ["Metric", "Before (Feb–Apr)", "After (May–Jul)", "Growth"],
            rows: [
                { metric: "Organic clicks (Search Console)", before: "38", after: "734", growth: "+1,832%" },
                { metric: "Search impressions (Search Console)", before: "3.67k", after: "11.7k", growth: "+219%" },
                { metric: "Click-through rate (Search Console)", before: "1%", after: "6.3%", growth: "+5.3 points" },
                { metric: "Non-branded clicks (Search Console)", before: "0", after: "359", growth: "New channel" },
                { metric: "Non-branded impressions (Search Console)", before: "271", after: "7.01k", growth: "+2,487%" },
                { metric: "Average non-branded position (Search Console)", before: "62.4", after: "25.5", growth: "37 places higher" },
            ],
            paragraphs: [
                "==Recipient searches moved the most.== \"Personalized gift for sister\" climbed from position **87.3 to 25.7**, \"daughter personalized gifts\" from **67.8 to 31.7** and \"customize gift for sister\" from **81.7 to 29.2**. \"Sister gifts personalized\" brought 152 clicks, \"personalized best mom ever vase\" brought 145 and \"personalized gifts under $20\" brought 34. Search visitors were also the most engaged on the site: GA4 recorded **678 organic sessions** with a 75% engagement rate and 1 minute 32 seconds of engagement per session, against a 25% engagement rate and 18 seconds for the site as a whole.",
            ],
            dataNote:
                "Data notes: Search Console compares 1 May to 31 Jul 2026 with 1 Feb to 30 Apr 2026. Non-branded figures exclude queries containing \"esha\". GA4 tracking began in late May 2026, so GA4 figures cover May to July only and have no earlier comparison. EEGNITE's engagement ended in July 2026. No Shopify data was available for this store.",
        },
        testimonial: {
            quote:
                "Working with Anish on one of my projects has genuinely been one of the better vendor decisions I've made for our project. They handled SEO and content creation for us, covering everything from keyword-optimized product listings to broader content strategy. ==The quality of output is consistently high== and clearly written with the end customer in mind. If you're building an online store and need someone who takes content seriously, EEGNITE team is worth your time.",
            name: "Himanshu Singh",
            role: "Founder, Eshaarya",
        },
    },

    // -------------------------------------------------------------- Deepmark
    {
        slug: "deepmark-seo",
        client: "Deepmark",
        service: "SEO Case Study",
        meta: {
            // From the reference case-study HTML.
            title: "Deepmark SEO Case Study | EEGNITE",
            description:
                "Explore EEGNITE's six-month SEO programme for Deepmark: 431% more search impressions, 176% more organic sessions and stronger regional rankings.",
        },
        eyebrow: "Six months. Measurable progress.",
        titleLead: "Deepmark SEO Case Study:",
        titleHeadline: "==431% More Search Impressions== and ==176% More Organic Sessions==",
        period: "January – June 2026",
        regions: "Bahrain · Qatar · Riyadh",
        sector: "Branding & Marketing",
        stats: [
            { value: "+431%", label: "Search impressions" },
            { value: "+176%", label: "Organic sessions" },
        ],
        comparison: "Jan–Jun 2026 compared with Jul–Dec 2025.",
        slides: [
            {
                src: `${IMG}/deepmark/gsc-all-search.webp`, width: 790, height: 640,
                title: "Google Search Console report",
                caption: "Search visibility, multiplied.",
                subtitle: "Google Search Console · 111k impressions / 667 clicks",
                alt: "Search Console comparison: 667 clicks and 111k impressions in January–June 2026, versus 349 clicks and 20.9k impressions in July–December 2025.",
            },
            {
                src: `${IMG}/deepmark/ga4-organic.webp`, width: 905, height: 600,
                title: "GA4 organic traffic report",
                caption: "More organic visits. More action.",
                subtitle: "Google Analytics 4 · 1,131 sessions / 200 key events",
                alt: "GA4 Organic Search report: 1,131 sessions, 697 engaged sessions and 200 key events, compared with 410 sessions, 280 engaged sessions and 89 key events.",
            },
            {
                src: `${IMG}/deepmark/gsc-ai-features.webp`, width: 790, height: 540,
                title: "Generative AI features report",
                caption: "Early visibility in AI search.",
                subtitle: "Generative AI features · 1.75k impressions · mid-May–Jun 2026",
                alt: "Search Console generative AI features report showing 1.75k impressions, 12 clicks and 0.7% click-through rate, with data beginning in mid-May 2026.",
            },
        ],
        overview: [
            "Deepmark is a branding and marketing agency serving businesses in Bahrain, Riyadh and Qatar. Its website had very little search visibility, and technical issues stopped Google from crawling and indexing its pages properly. EEGNITE ran a ==six-month SEO programme== from January 2026, built on technical fixes, location-based service pages, informative content and local authority building. Search impressions grew ==**431%**==, organic clicks rose ==**91%**== and organic sessions in GA4 climbed ==**176%**==, with organic key events more than doubling. Deepmark now averages a ==top-two position== for \"brand strategy bahrain\", and \"branding agency qatar\" climbed more than 40 places.",
        ],
        client_challenges: [
            "Deepmark offers brand strategy, visual identity design and marketing solutions to businesses that want premium positioning in Bahrain, Qatar and Riyadh.",
            "The website, however, was hard for search engines to find. ==Crawl and indexing problems== kept pages from ranking, and there were ==no dedicated landing pages== for location-specific searches like \"branding agency Qatar\". Its Google map listing was also out of sync with the website, so nearby leads went elsewhere. Organic impressions and clicks stayed minimal. In a crowded market, every missed ranking meant a missed enquiry from a business that was ready to hire.",
        ],
        strategies: [
            { title: "Technical SEO and site infrastructure:", text: "We audited the site for crawl blocks, page speed bottlenecks and indexing issues, resolved 404 errors, then fixed architecture flaws and improved schema markup so search engines could crawl and rank every page." },
            { title: "Location-based landing pages:", text: "We published dedicated service pages for high-intent searches in Bahrain and Qatar, including a Qatar service page cluster, and refined page-wise metadata, header hierarchies and internal links." },
            { title: "High-intent content marketing:", text: "An educational blog layer targeted the questions business owners and decision-makers ask before hiring an agency." },
            { title: "Link building and Google Business Profile:", text: "Contextual guest posts on authoritative industry sites built white-hat authority, while an optimised and active Google Business Profile improved Map Pack visibility." },
        ],
        results: {
            intro: "Over the six-month campaign, Deepmark gained visibility across Bahrain, Qatar and Riyadh and attracted more visitors who went on to take action.",
            tableHead: TABLE_HEAD,
            rows: [
                { metric: "Search impressions (Search Console)", before: "20.9k", after: "111k", growth: "+431%" },
                { metric: "Organic clicks (Search Console)", before: "349", after: "667", growth: "+91%" },
                { metric: "Organic sessions (GA4)", before: "410", after: "1,131", growth: "+176%" },
                { metric: "Engaged organic sessions (GA4)", before: "280", after: "697", growth: "+149%" },
                { metric: "Organic key events (GA4)", before: "89", after: "200", growth: "+125%" },
            ],
            paragraphs: [
                "==Location pages did the heavy lifting.== \"Branding agency qatar\" climbed from an average position of **63.3 to 18.9**, \"branding agency in qatar\" from **74.2 to 31.9** and \"branding agency riyadh\" from **38.7 to 21**. In Bahrain, \"marketing agency bahrain\" improved from **14.3 to 6.3**, \"branding bahrain\" from **11.1 to 3.8** and \"brand strategy bahrain\" now averages ==**position 1.7**==, while \"branding agency bahrain\" held at **4.8** on far more impressions.",
            ],
            aiNote:
                "**AEO and GEO:** Google's generative AI features showed Deepmark pages ==1.75k times== between mid-May and June 2026, and GA4 recorded **18 sessions from AI assistants**. These are early signals rather than headline results.",
            dataNote:
                "Data notes: Search Console and GA4 compare 1 Jan to 30 Jun 2026 with 1 Jul to 31 Dec 2025. Keyword positions are Search Console averages for each period. The generative AI features report has no data before mid-May 2026.",
        },
        testimonial: {
            quote:
                "Working with Anish and his team has been a great experience. They are highly professional and knowledgeable in SEO. They understood Deepmark's positioning and delivered a clear, effective strategy. ==Our online presence has improved significantly==, and our rankings are now much stronger. Highly recommended for any business looking for real SEO results.",
            name: "Hafedh Bucheery",
            role: "Founder, Deepmark Branding Agency",
        },
    },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
    return caseStudies.find((s) => s.slug === slug);
}

export function caseStudyUrl(slug: string): string {
    return `/case-studies/${slug}/`;
}
