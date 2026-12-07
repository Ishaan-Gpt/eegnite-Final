import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CaseStudyGallery from "@/components/case-studies/CaseStudyGallery";
import CaseStudyAccordion, { type AccordionItem } from "@/components/case-studies/CaseStudyAccordion";
import RichText from "@/components/case-studies/RichText";
import "@/components/case-studies/case-study.css";
import type { CaseStudy } from "@/data/case-studies.data";

/** "Organic clicks (Search Console)" -> ["Organic clicks", "Search Console"] */
function splitMetric(metric: string): [string, string | null] {
    const at = metric.lastIndexOf(" (");
    if (at === -1 || !metric.endsWith(")")) return [metric, null];
    return [metric.slice(0, at), metric.slice(at + 2, -1)];
}

const initials = (name: string) =>
    name
        .split(/\s+/)
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

export default function CaseStudyPageContent({ study }: { study: CaseStudy }) {
    const { results, testimonial } = study;

    const items: AccordionItem[] = [
        {
            title: "Overview",
            content: study.overview.map((p, i) => (
                <p key={i}>
                    <RichText text={p} />
                </p>
            )),
        },
        {
            title: "The Client and The Challenges",
            content: study.client_challenges.map((p, i) => (
                <p key={i}>
                    <RichText text={p} />
                </p>
            )),
        },
        {
            title: "Key Strategies and Execution",
            content: (
                <ul className="eg-strategies">
                    {study.strategies.map((s) => (
                        <li key={s.title}>
                            <strong>
                                <mark>{s.title}</mark>
                            </strong>{" "}
                            <RichText text={s.text} />
                        </li>
                    ))}
                </ul>
            ),
        },
        {
            title: "Results",
            content: (
                <>
                    <p>
                        <RichText text={results.intro} />
                    </p>
                    <div className="eg-table-wrap" role="region" aria-label="Before and after campaign metrics" tabIndex={0}>
                        <table>
                            <thead>
                                <tr>
                                    {results.tableHead.map((h) => (
                                        <th scope="col" key={h}>
                                            {h}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {results.rows.map((row) => {
                                    const [label, source] = splitMetric(row.metric);
                                    return (
                                        <tr key={row.metric}>
                                            <th scope="row">
                                                {label}
                                                {source && <small>({source})</small>}
                                            </th>
                                            {row.withheld ? (
                                                <td colSpan={2} className="eg-withheld">
                                                    {row.before}
                                                </td>
                                            ) : (
                                                <>
                                                    <td>{row.before}</td>
                                                    <td>{row.after}</td>
                                                </>
                                            )}
                                            <td className="eg-growth">{row.growth}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                    {results.paragraphs.map((p, i) => (
                        <p key={i}>
                            <RichText text={p} />
                        </p>
                    ))}
                    {results.aiNote && (
                        <div className="eg-ai-note">
                            <p>
                                <RichText text={results.aiNote} />
                            </p>
                        </div>
                    )}
                    <p className="eg-data-note">
                        <em>
                            <RichText text={results.dataNote} />
                        </em>
                    </p>
                </>
            ),
        },
    ];

    if (testimonial) {
        items.push({
            title: "Client Testimonial",
            content: (
                <>
                    <span className="eg-quote-icon" aria-hidden="true">
                        &ldquo;
                    </span>
                    <blockquote>
                        &ldquo;
                        <RichText text={testimonial.quote} />
                        &rdquo;
                    </blockquote>
                    <div className="eg-author">
                        <span className="eg-avatar" aria-hidden="true">
                            {testimonial.photo ? (
                                <img src={testimonial.photo} alt="" width={42} height={42} loading="lazy" decoding="async" />
                            ) : (
                                initials(testimonial.name)
                            )}
                        </span>
                        <div>
                            <strong>{testimonial.name}</strong>
                            {testimonial.role && <small>{testimonial.role}</small>}
                        </div>
                    </div>
                </>
            ),
        });
    }

    return (
        <main className="bg-[#FFFEF8]">
            <Navbar />
            <section className="eg-cs" aria-labelledby="eg-case-title">
                <div className="eg-container">
                    <div className="eg-topline">
                        <Link href="/case-studies/" className="eg-back">
                            <svg className="eg-icon" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M19 12H5m6-6-6 6 6 6" />
                            </svg>
                            All case studies
                        </Link>
                        <span className="eg-topnote">
                            {study.service} / {study.client}
                        </span>
                    </div>

                    <header className="eg-hero">
                        <div className="eg-eyebrow">{study.eyebrow}</div>
                        <h1 id="eg-case-title">
                            <span className="eg-client">{study.titleLead}</span>
                            <br />
                            <RichText text={study.titleHeadline} />
                        </h1>
                        <div className="eg-meta">
                            <span>{study.period}</span>
                            <span>{study.regions}</span>
                            <span>{study.sector}</span>
                        </div>
                    </header>

                    <div className="eg-grid">
                        <aside className="eg-evidence" aria-label="Campaign results and reports">
                            <CaseStudyGallery client={study.client} slides={study.slides} />
                            <div className="eg-stat-row">
                                {study.stats.map((s) => (
                                    <div className="eg-stat" key={s.label}>
                                        <strong>
                                            {s.value.startsWith("+") ? (
                                                <>
                                                    <span>+</span>
                                                    {s.value.slice(1)}
                                                </>
                                            ) : (
                                                s.value
                                            )}
                                        </strong>
                                        <p>{s.label}</p>
                                    </div>
                                ))}
                            </div>
                            <p className="eg-comparison">{study.comparison}</p>
                        </aside>

                        <div className="eg-story">
                            <div className="eg-story-label">Behind the growth</div>
                            <CaseStudyAccordion items={items} />
                        </div>
                    </div>

                    <footer className="eg-footer">
                        <span>
                            {study.client} × EEGNITE · {study.service}
                        </span>
                        <span>Strategy. Execution. Growth.</span>
                    </footer>
                </div>
            </section>
            <Footer />
        </main>
    );
}
