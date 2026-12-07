import { Metadata } from "next";
import CaseStudiesPageContent from "@/components/page-content/CaseStudiesPageContent";
import { UnifiedSchemaJsonLd } from "@/components/JsonLd";
import { caseStudiesPage } from "@/data/case-studies.data";

export const metadata: Metadata = {
    title: caseStudiesPage.metaTitle,
    description: caseStudiesPage.metaDescription,
    alternates: {
        canonical: caseStudiesPage.url,
    },
    openGraph: {
        title: caseStudiesPage.metaTitle,
        description: caseStudiesPage.metaDescription,
        url: caseStudiesPage.url,
        type: "website",
        images: [
            {
                url: "/images/logos/eegnite-logo.png",
                width: 1200,
                height: 630,
                alt: "EEGNITE - Case Studies",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: caseStudiesPage.metaTitle,
        description: caseStudiesPage.metaDescription,
        images: ["/images/logos/eegnite-logo.png"],
    },
};

export default function CaseStudiesPage() {
    return (
        <>
            <UnifiedSchemaJsonLd
                pageUrl={caseStudiesPage.url}
                pageTitle={caseStudiesPage.metaTitle}
                pageDescription={caseStudiesPage.metaDescription}
                pageType="generic"
                breadcrumbs={[
                    { position: 1, name: "Home", url: "https://www.eegnite.com/" },
                    { position: 2, name: "Case Studies", url: caseStudiesPage.url },
                ]}
            />
            <CaseStudiesPageContent />
        </>
    );
}
