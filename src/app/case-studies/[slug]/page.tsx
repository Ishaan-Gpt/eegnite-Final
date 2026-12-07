import { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyPageContent from "@/components/page-content/CaseStudyPageContent";
import { UnifiedSchemaJsonLd } from "@/components/JsonLd";
import { caseStudies, getCaseStudy } from "@/data/case-studies.data";

const BASE = "https://www.eegnite.com";

export const dynamicParams = false;

export async function generateStaticParams() {
    return caseStudies.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const study = getCaseStudy(slug);
    if (!study) return {};
    const url = `${BASE}/case-studies/${study.slug}/`;
    const image = `${BASE}${study.slides[0].src}`;
    return {
        title: study.meta.title,
        description: study.meta.description,
        alternates: { canonical: url },
        openGraph: {
            title: study.meta.title,
            description: study.meta.description,
            url,
            type: "article",
            images: [{ url: image, width: study.slides[0].width, height: study.slides[0].height, alt: study.slides[0].alt }],
        },
        twitter: {
            card: "summary_large_image",
            title: study.meta.title,
            description: study.meta.description,
            images: [image],
        },
    };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const study = getCaseStudy(slug);
    if (!study) notFound();
    const url = `${BASE}/case-studies/${study.slug}/`;

    return (
        <>
            <UnifiedSchemaJsonLd
                pageUrl={url}
                pageTitle={study.meta.title}
                pageDescription={study.meta.description}
                pageType="generic"
                breadcrumbs={[
                    { position: 1, name: "Home", url: `${BASE}/` },
                    { position: 2, name: "Case Studies", url: `${BASE}/case-studies/` },
                    { position: 3, name: `${study.client} ${study.service}`, url },
                ]}
            />
            <CaseStudyPageContent study={study} />
        </>
    );
}
