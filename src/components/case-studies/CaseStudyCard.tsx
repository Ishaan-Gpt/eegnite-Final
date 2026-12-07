import Link from "next/link";
import RichText, { plainText, smartQuotes } from "@/components/case-studies/RichText";
import { caseStudyUrl, type CaseStudy } from "@/data/case-studies.data";

const ArrowIcon = () => (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="w-4 h-4 fill-none stroke-current" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
);

/**
 * Teaser card for a case study: first report screenshot, client, headline, two stats.
 * `featured` lays it out side by side from tablet up (used for the first card on /case-studies/).
 */
export default function CaseStudyCard({ study, featured = false, headingLevel = "h2" }: { study: CaseStudy; featured?: boolean; headingLevel?: "h2" | "h3" }) {
    const slide = study.slides[0];
    const Heading = headingLevel;

    return (
        <Link
            href={caseStudyUrl(study.slug)}
            aria-label={`${study.client} case study: ${smartQuotes(plainText(study.titleHeadline))}`}
            className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-[#EAE7E0] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6105]/30 hover:shadow-[0_18px_40px_rgba(0,0,0,0.06)] ${featured ? "md:flex-row" : ""}`}
        >
            <div className={`bg-[#F5F3EE] p-3 md:p-4 ${featured ? "md:w-1/2 md:flex md:items-center" : ""}`}>
                <img
                    src={slide.src}
                    alt={slide.alt}
                    width={slide.width}
                    height={slide.height}
                    loading="lazy"
                    decoding="async"
                    className="block w-full aspect-[790/600] object-contain rounded-lg bg-white"
                />
            </div>
            <div className={`flex flex-1 flex-col p-6 md:p-7 ${featured ? "md:w-1/2 md:p-10 lg:p-12 md:justify-center" : ""}`}>
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#B84300]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF6105] shrink-0" aria-hidden="true" />
                    {study.client}
                </p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-black/45">{study.sector}</p>
                <Heading
                    className={`mt-3 font-semibold tracking-tight text-black leading-snug [&_mark]:bg-transparent [&_mark]:text-inherit ${featured ? "text-2xl lg:text-[32px] lg:leading-[1.2]" : "text-lg md:text-xl"}`}
                >
                    <RichText text={study.titleHeadline} />
                </Heading>
                <p className="mt-2 text-sm text-black/50">
                    {study.period} · {study.regions}
                </p>
                <div className="mt-auto pt-6">
                    <div className="grid grid-cols-2 gap-3">
                        {study.stats.map((s) => (
                            <div key={s.label} className="rounded-xl border border-[#FFD5BB] bg-[#FFF3EB] px-4 py-3">
                                <p className={`font-semibold tracking-tight text-black leading-none ${featured ? "text-3xl" : "text-2xl"}`}>
                                    {s.value.startsWith("+") ? (
                                        <>
                                            <span className="text-[#FF6105]">+</span>
                                            {s.value.slice(1)}
                                        </>
                                    ) : (
                                        s.value
                                    )}
                                </p>
                                <p className="mt-1.5 text-xs text-black/60">{s.label}</p>
                            </div>
                        ))}
                    </div>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-black group-hover:text-[#FF6105] transition-colors">
                        Read case study
                        <span className="transition-transform group-hover:translate-x-1">
                            <ArrowIcon />
                        </span>
                    </span>
                </div>
            </div>
        </Link>
    );
}
