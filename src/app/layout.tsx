import type { Metadata } from "next";
import { Playfair_Display, Lora } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nghiên cứu Sách Sáng Thế | Thần học & Chú giải Công Giáo",
  description:
    "Nghiên cứu và Phân tích Sách Sáng Thế qua Lăng kính Thần học và Chú giải Công Giáo",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${playfair.variable} ${lora.variable} antialiased`}
        style={{ fontFamily: "var(--font-lora), 'Lora', serif" }}
      >
        {children}
      </body>
    </html>
  );
}
