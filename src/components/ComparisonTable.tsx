"use client";

import { TableData } from "@/lib/types";

export default function ComparisonTable({ table }: { table: TableData }) {
    return (
        <div className="my-8 overflow-x-auto rounded-xl shadow-sm border" style={{ borderColor: "var(--border-light)" }}>
            <table className="w-full text-sm border-collapse">
                <thead>
                    <tr style={{ background: "var(--marian-blue)" }}>
                        {table.headers.map((h, i) => (
                            <th
                                key={i}
                                className="px-5 py-4 text-left font-semibold text-sm tracking-wide"
                                style={{
                                    fontFamily: "var(--font-playfair), serif",
                                    color: "var(--vatican-gold)",
                                    borderRight: i < table.headers.length - 1 ? "1px solid rgba(255,255,255,0.1)" : undefined,
                                }}
                            >
                                {h}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {table.rows.map((row, ri) => (
                        <tr
                            key={ri}
                            className="transition-colors duration-150"
                            style={{
                                background: ri % 2 === 0 ? "var(--parchment)" : "var(--parchment-dark)",
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(212, 175, 55, 0.08)")}
                            onMouseLeave={(e) => (e.currentTarget.style.background = ri % 2 === 0 ? "var(--parchment)" : "var(--parchment-dark)")}
                        >
                            {row.map((cell, ci) => (
                                <td
                                    key={ci}
                                    className="px-5 py-4 leading-relaxed align-top"
                                    style={{
                                        borderBottom: "1px solid var(--border-light)",
                                        borderRight: ci < row.length - 1 ? "1px solid var(--border-light)" : undefined,
                                        color: ci === 0 ? "var(--marian-blue)" : "var(--text-body)",
                                        fontWeight: ci === 0 ? 600 : 400,
                                    }}
                                >
                                    {cell}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
