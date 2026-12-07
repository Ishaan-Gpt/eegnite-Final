"use client";

import { useEffect, useRef, useState } from "react";
import type { CaseStudySlide } from "@/data/case-studies.data";

const ExpandIcon = () => (
    <svg className="eg-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" />
    </svg>
);
const PrevIcon = () => (
    <svg className="eg-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 12H5m6-6-6 6 6 6" />
    </svg>
);
const NextIcon = () => (
    <svg className="eg-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
);
const CloseIcon = () => (
    <svg className="eg-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m6 6 12 12M6 18 18 6" />
    </svg>
);

const pad = (n: number) => String(n).padStart(2, "0");

/** Screenshot carousel with dots, arrows, arrow keys, swipe and a zoomable lightbox. */
export default function CaseStudyGallery({ client, slides }: { client: string; slides: CaseStudySlide[] }) {
    const [current, setCurrent] = useState(0);
    const [zoomed, setZoomed] = useState(false);
    const [open, setOpen] = useState<CaseStudySlide | null>(null);
    const dialogRef = useRef<HTMLDialogElement>(null);
    const openerRef = useRef<HTMLButtonElement | null>(null);
    const touchStart = useRef<{ x: number; y: number } | null>(null);
    const swiped = useRef(false);

    const count = slides.length;
    const go = (n: number) => setCurrent(((n % count) + count) % count);
    const slide = slides[current];

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (open && !dialog.open) {
            const oldOverflow = document.body.style.overflow;
            document.body.style.overflow = "hidden";
            dialog.showModal();
            return () => {
                document.body.style.overflow = oldOverflow;
            };
        }
    }, [open]);

    const closeModal = () => dialogRef.current?.close();

    return (
        <>
            <div className="eg-gallery" role="region" aria-roledescription="carousel" aria-label={`${client} results screenshots`}>
                <div className="eg-gallery-top">
                    <span className="eg-gallery-label">The results, in view.</span>
                    <span className="eg-live-label">Campaign reports</span>
                </div>
                <div
                    className="eg-slides"
                    tabIndex={0}
                    aria-label="Report slides. Use left and right arrow keys to navigate."
                    onKeyDown={(e) => {
                        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                            e.preventDefault();
                            go(current + (e.key === "ArrowRight" ? 1 : -1));
                        }
                    }}
                    onTouchStart={(e) => {
                        touchStart.current = { x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY };
                        swiped.current = false;
                    }}
                    onTouchEnd={(e) => {
                        if (!touchStart.current) return;
                        const dx = e.changedTouches[0].clientX - touchStart.current.x;
                        const dy = e.changedTouches[0].clientY - touchStart.current.y;
                        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
                            swiped.current = true;
                            go(current + (dx < 0 ? 1 : -1));
                        }
                        touchStart.current = null;
                    }}
                >
                    {slides.map((s, i) => (
                        <figure
                            key={s.src}
                            className="eg-slide"
                            role="group"
                            aria-roledescription="slide"
                            aria-label={`${i + 1} of ${count}: ${s.title}`}
                            hidden={i !== current}
                        >
                            <button
                                type="button"
                                className="eg-image-button"
                                aria-label={`Enlarge ${s.title}`}
                                onClick={(e) => {
                                    if (swiped.current) {
                                        swiped.current = false;
                                        return;
                                    }
                                    openerRef.current = e.currentTarget;
                                    setZoomed(false);
                                    setOpen(s);
                                }}
                            >
                                <img
                                    src={s.src}
                                    alt={s.alt}
                                    width={s.width}
                                    height={s.height}
                                    loading={i === 0 ? "eager" : "lazy"}
                                    decoding="async"
                                />
                                <span className="eg-zoom-tag">
                                    <ExpandIcon />
                                    View report
                                </span>
                            </button>
                        </figure>
                    ))}
                </div>
                <div className="eg-gallery-bottom">
                    <div aria-live="polite" aria-atomic="true">
                        <p className="eg-slide-caption">{slide.caption}</p>
                        <p className="eg-slide-subtitle">{slide.subtitle}</p>
                    </div>
                    <div className="eg-navigation">
                        <div className={`eg-dots${count > 6 ? " eg-dots-many" : ""}`} aria-label="Select a report">
                            {slides.map((s, i) => (
                                <button
                                    key={s.src}
                                    type="button"
                                    className="eg-dot"
                                    aria-label={`Show ${s.title}`}
                                    aria-current={i === current}
                                    onClick={() => go(i)}
                                />
                            ))}
                        </div>
                        <div className="eg-controls">
                            <span className="eg-counter">
                                {pad(current + 1)} / {pad(count)}
                            </span>
                            <button className="eg-arrow" type="button" aria-label="Previous report" onClick={() => go(current - 1)}>
                                <PrevIcon />
                            </button>
                            <button className="eg-arrow" type="button" aria-label="Next report" onClick={() => go(current + 1)}>
                                <NextIcon />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <dialog
                ref={dialogRef}
                aria-labelledby="eg-modal-title"
                onClose={() => {
                    setOpen(null);
                    openerRef.current?.focus();
                }}
                onClick={(e) => {
                    if (e.target !== e.currentTarget) return;
                    const r = e.currentTarget.getBoundingClientRect();
                    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeModal();
                }}
            >
                <div className="eg-modal-top">
                    <h2 id="eg-modal-title">{open?.title ?? "Report preview"}</h2>
                    <div className="eg-modal-actions">
                        <button type="button" className="eg-modal-zoom" aria-pressed={zoomed} onClick={() => setZoomed((z) => !z)}>
                            {zoomed ? "Fit image" : "Zoom in"}
                        </button>
                        <button type="button" className="eg-arrow" aria-label="Close report preview" onClick={closeModal}>
                            <CloseIcon />
                        </button>
                    </div>
                </div>
                <div className="eg-modal-viewport" tabIndex={0} aria-label="Report image. Scroll to explore when zoomed.">
                    {open && <img className={`eg-modal-image${zoomed ? " eg-zoomed" : ""}`} src={open.src} alt={open.alt} />}
                </div>
            </dialog>
        </>
    );
}
