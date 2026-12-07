"use client";
import { useRef } from "react";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import CaseStudyCard from "@/components/case-studies/CaseStudyCard";
import { caseStudies } from "@/data/case-studies.data";

// The Results section shows three case-study cards linking to /case-studies/<slug>/.
// (The old single "Snow Removal System" entry was removed on 7 Dec 2026.)

interface ResultsProps {
    title?: React.ReactNode;
    subtitle?: string;
    /** Case-study slugs to show, in order. Defaults to the three newest. */
    studies?: string[];
}

export default function Results({ title, subtitle, studies }: ResultsProps = {}) {
    const shown = studies
        ? studies.map((slug) => caseStudies.find((s) => s.slug === slug)).filter((s): s is (typeof caseStudies)[number] => !!s)
        : caseStudies.slice(0, 3);
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { once: true, margin: "-15%" });
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    return (
        <section
            ref={containerRef}
            className="relative py-16 md:py-20 overflow-hidden bg-white"
            id="results"
        >
            {/* Background Large Text */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
                <motion.h2
                    style={{ y: useTransform(scrollYProgress, [0, 1], [100, -100]) }}
                    className="text-[15vw] md:text-[20vw] font-bold leading-none tracking-tighter text-black/[0.02] whitespace-nowrap uppercase"
                >
                    SUCCESS
                </motion.h2>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-12 lg:px-20 relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 1 }}
                    className="mb-12 md:mb-24 text-left md:text-center"
                >
                    {title || (
                        <h2 className="text-3xl md:text-[clamp(2.5rem,5vw,3.5rem)] font-bold tracking-tight text-black leading-[1.1] uppercase">
                            Numbers Don't Lie. <br />
                            <span className="text-[#FF6105]">Ours Tell a Great Story.</span>
                        </h2>
                    )}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.2 }}
                        className="mt-6 max-w-2xl md:mx-auto text-sm md:text-lg text-black/50 font-medium tracking-wide leading-relaxed"
                    >
                        {subtitle || "We believe in proof over promises. Our case studies break down exactly how EEGNITE helped real businesses achieve measurable growth - the strategy we used, the challenges we tackled, and the results we delivered."}
                    </motion.p>
                </motion.div>

                {/* Case study cards: one wide card, two side by side, or three in a row */}
                {shown.length === 1 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="max-w-6xl mx-auto"
                    >
                        <CaseStudyCard study={shown[0]} featured headingLevel="h3" />
                    </motion.div>
                ) : (
                    <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 ${shown.length === 2 ? "max-w-6xl mx-auto" : "lg:grid-cols-3"}`}>
                        {shown.map((study, i) => (
                            <motion.div
                                key={study.slug}
                                initial={{ opacity: 0, y: 40 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.7, delay: 0.2 + i * 0.12 }}
                                // Tablets show two columns, so a third card waits for the desktop grid (no orphan).
                                className={`h-full ${i === 2 ? "md:hidden lg:block" : ""}`}
                            >
                                <CaseStudyCard study={study} headingLevel="h3" />
                            </motion.div>
                        ))}
                    </div>
                )}

                <div className="mt-10 md:mt-14 flex justify-center">
                    <Link
                        href="/case-studies/"
                        className="inline-flex items-center justify-center gap-2 bg-black text-white px-8 py-4 rounded-full font-bold uppercase tracking-wider text-xs hover:bg-[#FF6105] transition-colors duration-300"
                    >
                        View All Case Studies
                        <svg viewBox="0 0 24 24" aria-hidden="true" className="w-4 h-4 fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14m-6-6 6 6-6 6" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
}
