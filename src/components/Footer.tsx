export default function Footer() {
    return (
        <footer className="mt-16 py-10 px-6 text-center" style={{ borderTop: "1px solid var(--border-light)" }}>
            <div className="flex items-center justify-center gap-4 mb-4">
                <div className="h-px w-12 bg-gradient-to-r from-transparent to-[var(--vatican-gold)]" />
                <span className="text-[var(--vatican-gold)]">☩</span>
                <div className="h-px w-12 bg-gradient-to-l from-transparent to-[var(--vatican-gold)]" />
            </div>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                Ad Maiorem Dei Gloriam
            </p>
            <p className="text-xs mt-2" style={{ color: "var(--text-muted)", opacity: 0.7 }}>
                2026 Nghiên Cứu Và Phân Tích Sách Sáng Thế.
            </p>
        </footer>
    );
}
