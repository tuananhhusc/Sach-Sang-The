import React from "react";
import { Section } from "@/lib/types";
import ComparisonTable from "./ComparisonTable";
import { afterTableParagraphs, protoevangeliumTranslations } from "@/lib/content";

function parseCitations(text: string) {
    // Regex to find numbers that appear at the end of words or sentences
    // e.g. "nhân loại.1", "Tạo Hóa.27", "vạn vật.15"
    const parts = text.split(/(\d{1,2})(?=\s|$|[.,;:\)])/g);

    return parts.map((part, i) => {
        // If this part is one of the matched numbers
        if (i % 2 !== 0 && !isNaN(Number(part)) && part !== "") {
            return (
                <sup key={i} className="citation">
                    <a href={`#ref-${part}`}>[{part}]</a>
                </sup>
            );
        }
        return <React.Fragment key={i}>{part}</React.Fragment>;
    });
}

export default function SectionRenderer({ section, index }: { section: Section; index: number }) {
    return (
        <section id={section.id} className="mb-12 md:mb-16 scroll-mt-8">
            {/* Section heading */}
            <div className="mb-6">
                <h2
                    className="text-xl md:text-2xl lg:text-3xl font-bold mb-3"
                    style={{
                        fontFamily: "var(--font-playfair), serif",
                        color: "var(--marian-blue)",
                    }}
                >
                    {section.title}
                </h2>
                <div className="gold-divider w-24" />
            </div>

            {/* Paragraphs */}
            {section.paragraphs.map((p, i) => (
                <p
                    key={i}
                    className="mb-5 text-base md:text-[1.05rem] leading-[1.85] text-justify"
                    style={{ color: "var(--text-body)" }}
                >
                    {parseCitations(p)}
                </p>
            ))}

            {/* Tables */}
            {section.tables?.map((table, ti) => (
                <ComparisonTable key={ti} table={table} />
            ))}

            {/* After-table paragraphs */}
            {afterTableParagraphs[section.id]?.map((p, i) => (
                <p
                    key={`after-${i}`}
                    className="mb-5 text-base md:text-[1.05rem] leading-[1.85] text-justify"
                    style={{ color: "var(--text-body)" }}
                >
                    {parseCitations(p)}
                </p>
            ))}

            {/* Protoevangelium translation sub-items */}
            {section.id === "su-sa-nga" && (
                <div className="my-6 space-y-4">
                    {protoevangeliumTranslations.map((item, i) => (
                        <div
                            key={i}
                            className="pl-5 py-3 rounded-r-lg"
                            style={{
                                borderLeft: "3px solid var(--vatican-gold)",
                                background: "rgba(212, 175, 55, 0.05)",
                            }}
                        >
                            <p className="text-base leading-[1.85] text-justify" style={{ color: "var(--text-body)" }}>
                                {parseCitations(item.text)}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}
