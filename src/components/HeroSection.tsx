export default function HeroSection({ title, abstract, keywords }: { title: string; abstract?: string; keywords?: string[] }) {
    return (
        <header className="relative overflow-hidden py-16 md:py-24 px-6 text-center">
            {/* Decorative background pattern */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />

            <div className="relative max-w-4xl mx-auto">
                {/* Top gold ornament */}
                <div className="flex items-center justify-center gap-4 mb-8">
                    <div className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-[var(--vatican-gold)]" />
                    <span className="text-[var(--vatican-gold)] text-2xl">✦</span>
                    <div className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-[var(--vatican-gold)]" />
                </div>

                <h1
                    className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8 capitalize"
                    style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", color: "var(--marian-blue)" }}
                >
                    {title}
                </h1>

                {abstract && (
                    <div className="max-w-3xl mx-auto mb-8 text-left p-6 md:p-8 rounded-xl bg-[rgba(255,255,255,0.4)] border border-[var(--border-light)] shadow-sm backdrop-blur-sm">
                        <h3 className="text-lg font-bold mb-3 uppercase tracking-wider text-[var(--marian-blue)]" style={{ fontFamily: "var(--font-playfair), serif" }}>Tóm Tắt (Abstract)</h3>
                        <p className="italic text-base md:text-[1.05rem] leading-[1.85] text-justify text-[var(--text-body)]">
                            {abstract}
                        </p>
                        {keywords && (
                            <p className="mt-4 text-sm text-[var(--text-muted)] leading-relaxed">
                                <strong style={{ color: "var(--marian-blue)" }}>Từ khóa: </strong> {keywords.join(", ")}
                            </p>
                        )}
                    </div>
                )}

                {/* Bottom gold ornament */}
                <div className="flex items-center justify-center gap-4 mt-8">
                    <div className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-[var(--vatican-gold)]" />
                    <span className="text-[var(--vatican-gold)] text-xl">☩</span>
                    <div className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-[var(--vatican-gold)]" />
                </div>
            </div>
        </header>
    );
}
