"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export interface AccordionItem {
    title: string;
    content: ReactNode;
}

/** Numbered sections, one open at a time. Closed panels stay in the HTML, so search engines read them. */
export default function CaseStudyAccordion({ items }: { items: AccordionItem[] }) {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const refs = useRef<(HTMLDetailsElement | null)[]>([]);
    const userOpened = useRef(false);

    // Closing the section above moves the one just opened up the page; bring its heading back into view
    // (below the floating navbar) when that happens.
    useEffect(() => {
        if (!userOpened.current || openIndex === null) return;
        userOpened.current = false;
        const el = refs.current[openIndex];
        if (el && el.getBoundingClientRect().top < 96) {
            el.scrollIntoView({ block: "start", behavior: "smooth" });
        }
    }, [openIndex]);

    return (
        <>
            {items.map((item, i) => (
                <details
                    key={item.title}
                    open={openIndex === i}
                    ref={(el) => {
                        refs.current[i] = el;
                    }}
                    style={{ scrollMarginTop: 104 }}
                >
                    <summary
                        onClick={(e) => {
                            e.preventDefault();
                            userOpened.current = openIndex !== i;
                            setOpenIndex(openIndex === i ? null : i);
                        }}
                    >
                        <span className="eg-number">{String(i + 1).padStart(2, "0")}</span>
                        <h2>{item.title}</h2>
                        <span className="eg-plus" aria-hidden="true" />
                    </summary>
                    <div className="eg-panel">{item.content}</div>
                </details>
            ))}
        </>
    );
}
