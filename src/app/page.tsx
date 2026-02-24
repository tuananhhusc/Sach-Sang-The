import React from "react";
import HeroSection from "@/components/HeroSection";
import TableOfContents from "@/components/TableOfContents";
import SectionRenderer from "@/components/SectionRenderer";
import ReferencesSection from "@/components/ReferencesSection";
import Footer from "@/components/Footer";
import { reportContent } from "@/lib/content";

function parseCitations(text: string) {
  const parts = text.split(/(\d{1,2})(?=\s|$|[.,;:\)])/g);
  return parts.map((part, i) => {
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

export default function Home() {
  const tocItems = [
    ...reportContent.sections.map((s) => ({ id: s.id, title: s.title })),
    { id: "conclusion", title: "Tổng Lược Thần Học" },
    { id: "references", title: "Nguồn Trích Dẫn" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "var(--parchment)" }}>
      <HeroSection
        title={reportContent.title}
        abstract={reportContent.abstract}
      />

      <div className="gold-divider mx-auto max-w-4xl" />

      {/* Introduction */}
      <div className="max-w-3xl mx-auto px-6 py-10">
        <p
          className="text-base md:text-lg leading-[1.9] text-justify first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1"
          style={{
            color: "var(--text-body)",
            fontFamily: "var(--font-lora), serif",
          }}
        >
          {parseCitations(reportContent.introduction)}
        </p>
      </div>

      <div className="gold-divider mx-auto max-w-4xl mb-8" />

      {/* Main content area with TOC sidebar */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex gap-8 lg:gap-12">
          {/* Sticky TOC sidebar - desktop only takes space */}
          <aside className="hidden lg:block shrink-0" style={{ width: "272px" }}>
            <TableOfContents items={tocItems} />
          </aside>

          {/* Mobile TOC (rendered outside the grid) */}
          <div className="lg:hidden">
            <TableOfContents items={tocItems} />
          </div>

          {/* Main content */}
          <main className="flex-1 min-w-0 max-w-3xl pb-16">
            {/* Sections */}
            {reportContent.sections.map((section, i) => (
              <SectionRenderer key={section.id} section={section} index={i} />
            ))}

            {/* Conclusion */}
            <section id="conclusion" className="mb-12 scroll-mt-8">
              <div className="mb-6">
                <h2
                  className="text-xl md:text-2xl lg:text-3xl font-bold mb-3"
                  style={{
                    fontFamily: "var(--font-playfair), serif",
                    color: "var(--marian-blue)",
                  }}
                >
                  {reportContent.conclusionTitle}
                </h2>
                <div className="gold-divider w-24" />
              </div>
              {reportContent.conclusionParagraphs.map((p, i) => (
                <p
                  key={i}
                  className="mb-5 text-base md:text-[1.05rem] leading-[1.85] text-justify"
                  style={{ color: "var(--text-body)" }}
                >
                  {parseCitations(p)}
                </p>
              ))}
            </section>

            {/* References */}
            <ReferencesSection references={reportContent.references} />
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}
