import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CaseStudyCard from "@/components/case-studies/CaseStudyCard";
import { caseStudies, caseStudiesPage } from "@/data/case-studies.data";

export default function CaseStudiesPageContent() {
    const [featured, ...rest] = caseStudies;

    return (
        <main className="bg-white min-h-screen text-black font-sans selection:bg-[#FF6105] selection:text-white">
            <Navbar />

            {/* Hero: same treatment as /testimonials/ */}
            <section className="relative pt-36 pb-14 md:pb-20 px-6 sm:px-12 overflow-hidden bg-white">
                <div
                    className="absolute inset-0 pointer-events-none overflow-hidden"
                    style={{ maskImage: "linear-gradient(to bottom, black 85%, transparent 100%)" }}
                    aria-hidden="true"
                >
                    <div
                        className="absolute inset-0 opacity-[0.08]"
                        style={{
                            backgroundImage:
                                "linear-gradient(to right, #FF6105 1px, transparent 1px), linear-gradient(to bottom, #FF6105 1px, transparent 1px)",
                            backgroundSize: "60px 60px",
                        }}
                    />
                    <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[350px] h-[350px] md:w-[900px] md:h-[900px] bg-gradient-to-t from-[#FF6105]/10 to-transparent rounded-full blur-[90px] md:blur-[140px]" />
                </div>

                <div className="max-w-6xl mx-auto w-full text-center relative z-10 flex flex-col items-center">
                    <span className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-[#FF6105] mb-4 inline-flex items-center gap-3">
                        <span className="w-8 h-[2px] bg-[#FF6105]" />
                        Case Studies
                        <span className="w-8 h-[2px] bg-[#FF6105]" />
                    </span>
                    <h1 className="text-[7vw] xs:text-4xl md:text-5xl lg:text-7xl font-bold uppercase tracking-tighter leading-[1.05] mb-6 text-black max-w-[1300px] mx-auto">
                        Growth Stories Backed by <br className="hidden md:inline" />
                        <span className="text-[#FF6105]">Measurable Results</span>
                    </h1>
                    <p className="max-w-4xl mx-auto text-sm md:text-xl text-black/60 font-medium leading-relaxed md:px-4">
                        {caseStudiesPage.intro}
                    </p>
                </div>
            </section>

            {/* 7 studies: one featured card, then 3 + 3 (2 + 2 + 2 on tablets) */}
            <section className="px-4 sm:px-8 lg:px-12 pb-20 md:pb-28 bg-white">
                <div className="max-w-7xl mx-auto">
                    <CaseStudyCard study={featured} featured />
                    <div className="mt-6 md:mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {rest.map((study) => (
                            <CaseStudyCard key={study.slug} study={study} />
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
