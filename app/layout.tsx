import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
    subsets: ["latin"],
    variable: "--font-sans",
    display: "swap",
});

const outfit = Outfit({
    subsets: ["latin"],
    variable: "--font-display",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Greenetix Indonesia — Transformasi Limbah Popok Menjadi Produk Bernilai",
    description:
        "Greenetix Indonesia mengolah limbah popok menjadi pupuk organik (PUPO), bahan baku industri (LIPOBAY), bahan bakar alternatif (LF OIL), dan briket ramah lingkungan.",
    keywords: [
        "Greenetix Indonesia",
        "pengolahan limbah popok",
        "ekonomi sirkular",
        "produk ramah lingkungan",
        "PUPO",
        "LIPOBAY",
    ],
    authors: [{ name: "rizddf" }],
    creator: "rizddf",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="id" className={`scroll-smooth ${plusJakartaSans.variable} ${outfit.variable}`} suppressHydrationWarning>
            <body className="font-sans antialiased bg-cream-50 text-slate-900" suppressHydrationWarning>
                <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-primary-700 focus:text-white focus:font-semibold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
                >
                    Lewati ke konten utama
                </a>
                {children}
            </body>
        </html>
    );
}
