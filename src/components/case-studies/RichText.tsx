import { Fragment, type ReactNode } from "react";

// Renders the small markup used in src/data/case-studies.data.ts:
//   **bold**   ==highlight==   [link text](https://url)
// Straight quotes and apostrophes become typographic ones.

const TOKEN = /(\*\*.+?\*\*|==.+?==|\[[^\]]+\]\([^)\s]+\))/g;

export function smartQuotes(text: string): string {
    return text
        .replace(/(^|[\s(\[—–-])"/g, "$1“")
        .replace(/"/g, "”")
        .replace(/(^|[\s(\[—–-])'/g, "$1‘")
        .replace(/'/g, "’");
}

/** Plain text with the markup removed (for meta tags, alt text, aria labels). */
export function plainText(text: string): string {
    return text
        .replace(/\*\*(.+?)\*\*/g, "$1")
        .replace(/==(.+?)==/g, "$1")
        .replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1");
}

function render(text: string, key: string): ReactNode[] {
    return text.split(TOKEN).map((part, i) => {
        const k = `${key}-${i}`;
        if (!part) return null;
        if (part.startsWith("**") && part.endsWith("**")) {
            return <strong key={k}>{render(part.slice(2, -2), k)}</strong>;
        }
        if (part.startsWith("==") && part.endsWith("==")) {
            return <mark key={k}>{render(part.slice(2, -2), k)}</mark>;
        }
        const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (link) {
            const external = /^https?:\/\//.test(link[2]) && !link[2].startsWith("https://www.eegnite.com");
            return (
                <a
                    key={k}
                    href={link[2]}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                    {link[1]}
                </a>
            );
        }
        return <Fragment key={k}>{smartQuotes(part)}</Fragment>;
    });
}

export default function RichText({ text }: { text: string }) {
    return <>{render(text, "rt")}</>;
}
