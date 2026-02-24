"use client";

import { useEffect, useState, useCallback } from "react";

interface TocItem {
    id: string;
    title: string;
}

export default function TableOfContents({ items }: { items: TocItem[] }) {
    const [activeId, setActiveId] = useState<string>("");
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.filter((e) => e.isIntersecting);
                if (visible.length > 0) {
                    setActiveId(visible[0].target.id);
                }
            },
            { rootMargin: "-80px 0px -60% 0px", threshold: 0.1 }
        );

        items.forEach(({ id }) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, [items]);

    const scrollTo = useCallback((id: string) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
            setIsOpen(false);
        }
    }, []);

    return (
        <>
            {/* Mobile toggle button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                style={{
                    background: "var(--marian-blue)",
                    color: "var(--vatican-gold)",
                }}
                aria-label="Toggle Table of Contents"
            >
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    {isOpen ? (
                        <path d="M6 18L18 6M6 6l12 12" />
                    ) : (
                        <>
                            <path d="M4 6h16M4 12h12M4 18h8" />
                        </>
                    )}
                </svg>
            </button>

            {/* Mobile overlay */}
            {isOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black/40 z-40"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* TOC sidebar */}
            <nav
                className={`
          fixed lg:sticky top-0 lg:top-8 z-40
          h-screen lg:h-auto lg:max-h-[calc(100vh-4rem)]
          w-72 lg:w-64 xl:w-72
          overflow-y-auto
          transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          p-6 lg:p-0
        `}
                style={{ background: isOpen ? "var(--parchment)" : "transparent" }}
            >
                <div className="lg:border lg:rounded-xl lg:p-5 lg:shadow-sm" style={{ borderColor: "var(--border-light)" }}>
                    <h2
                        className="text-sm tracking-[0.2em] uppercase mb-4 pb-3"
                        style={{
                            fontFamily: "var(--font-playfair), serif",
                            color: "var(--vatican-gold)",
                            borderBottom: "1px solid var(--border-light)",
                        }}
                    >
                        Mục Lục
                    </h2>

                    <ul className="space-y-1">
                        {items.map(({ id, title }) => (
                            <li key={id}>
                                <button
                                    onClick={() => scrollTo(id)}
                                    className="w-full text-left text-sm py-2 px-3 rounded-lg transition-all duration-200 leading-snug"
                                    style={{
                                        color: activeId === id ? "var(--marian-blue)" : "var(--text-muted)",
                                        background: activeId === id ? "rgba(212, 175, 55, 0.1)" : "transparent",
                                        fontWeight: activeId === id ? 600 : 400,
                                        borderLeft: activeId === id ? "3px solid var(--vatican-gold)" : "3px solid transparent",
                                    }}
                                >
                                    {title}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>
        </>
    );
}
