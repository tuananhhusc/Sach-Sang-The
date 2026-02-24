"use client";

import React from "react";
import { Reference } from "@/lib/types";

export default function ReferencesSection({ references }: { references: Reference[] }) {
    return (
        <section id="references" className="mb-12 scroll-mt-12">
            <div className="mb-8">
                <h2
                    className="text-xl md:text-2xl lg:text-3xl font-bold mb-3"
                    style={{
                        fontFamily: "var(--font-playfair), serif",
                        color: "var(--marian-blue)",
                    }}
                >
                    Tài Liệu Tham Khảo
                </h2>
                <div className="gold-divider w-32" />
            </div>

            <div className="space-y-4">
                {references.map((ref) => (
                    <div
                        key={ref.id}
                        id={`ref-${ref.id}`}
                        className="hanging-indent text-[0.95rem] md:text-base leading-[1.8] px-4 py-2 rounded-lg transition-colors duration-200"
                        style={{ color: "var(--text-body)" }}
                        onMouseEnter={(e: React.MouseEvent<HTMLDivElement>) => (e.currentTarget.style.background = "rgba(212, 175, 55, 0.05)")}
                        onMouseLeave={(e: React.MouseEvent<HTMLDivElement>) => (e.currentTarget.style.background = "transparent")}
                    >
                        <span
                            className="font-bold mr-2 inline-block text-right"
                            style={{ color: "var(--liturgical-red)" }}
                        >
                            [{ref.id}]
                        </span>
                        {ref.apaFormatted ? (
                            <span
                                className="break-words"
                                dangerouslySetInnerHTML={{ __html: ref.apaFormatted }}
                            />
                        ) : (
                            <span className="break-words">
                                {ref.url ? (
                                    <a
                                        href={ref.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="underline decoration-dotted underline-offset-2 transition-colors duration-200"
                                        style={{ color: "var(--marian-blue-light)" }}
                                        onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = "var(--vatican-gold)")}
                                        onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = "var(--marian-blue-light)")}
                                    >
                                        {ref.text}
                                    </a>
                                ) : (
                                    ref.text
                                )}
                            </span>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
