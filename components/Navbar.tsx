"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { getAssetPath } from "@/lib/utils";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const lastScrollY = useRef(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            setIsScrolled(currentScrollY > 40);

            if (currentScrollY <= 100 || isMobileMenuOpen) {
                setIsVisible(true);
            } else if (currentScrollY < lastScrollY.current) {
                setIsVisible(true);
            } else if (currentScrollY > lastScrollY.current + 8) {
                setIsVisible(false);
            }

            lastScrollY.current = currentScrollY;
        };

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape" && isMobileMenuOpen) {
                setIsMobileMenuOpen(false);
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("keydown", handleKeyDown);
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isMobileMenuOpen]);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
            setIsMobileMenuOpen(false);
        }
    };

    const navLinks = [
        { id: "home", label: "Beranda" },
        { id: "blog", label: "Berita", badge: "Baru" },
        { id: "circular-economy", label: "Ekonomi Sirkular" },
        { id: "impact", label: "Kalkulator Dampak" },
        { id: "products", label: "Produk" },
    ];

    return (
        <nav
            aria-label="Navigasi utama"
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
                isScrolled || isMobileMenuOpen
                    ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-primary-100/60"
                    : "bg-gradient-to-b from-black/50 to-transparent"
            } ${isVisible ? "translate-y-0" : "-translate-y-full"}`}
        >
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <button
                        type="button"
                        onClick={() => scrollToSection("home")}
                        aria-label="Kembali ke beranda Greenetix Indonesia"
                        className="flex items-center gap-2 md:gap-3 group cursor-pointer rounded-lg focus-visible:ring-2 focus-visible:ring-primary-500"
                    >
                        <div className="relative w-28 md:w-36 transform group-hover:scale-105 transition-transform duration-300">
                            <Image
                                src={getAssetPath("/logo.png")}
                                alt="Greenetix Indonesia"
                                width={140}
                                height={50}
                                className="object-contain w-full h-auto"
                                priority
                            />
                        </div>
                    </button>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <button
                                key={link.id}
                                type="button"
                                onClick={() => scrollToSection(link.id)}
                                className={`relative px-4 py-2.5 rounded-full font-semibold text-sm tracking-tight transition-colors duration-200 ${
                                    isScrolled
                                        ? "text-primary-800 hover:bg-primary-50 hover:text-primary-900"
                                        : "text-white/95 hover:bg-white/15 hover:text-white"
                                }`}
                            >
                                {link.label}
                                {link.badge && (
                                    <span className="ml-1.5 inline-flex items-center bg-amber-500 text-slate-950 text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none align-middle">
                                        {link.badge}
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="hidden lg:flex items-center gap-4">
                        <button
                            type="button"
                            onClick={() => scrollToSection("contact")}
                            className={`px-6 py-2.5 rounded-full font-bold text-sm tracking-tight transition-all duration-200 active:scale-95 ${
                                isScrolled
                                    ? "bg-primary-700 text-white hover:bg-primary-800 shadow-sm hover:shadow-md"
                                    : "bg-white text-primary-800 hover:bg-primary-50 shadow-sm"
                            }`}
                        >
                            Hubungi Kami
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl transition-colors"
                        aria-label={isMobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
                        aria-expanded={isMobileMenuOpen}
                        aria-controls="mobile-menu"
                    >
                        <div className="w-5 h-4 flex flex-col justify-between">
                            <span
                                className={`h-0.5 w-full rounded-full transition-all duration-300 ${
                                    isScrolled || isMobileMenuOpen ? "bg-primary-800" : "bg-white"
                                } ${isMobileMenuOpen ? "rotate-45 translate-y-1.5" : ""}`}
                            />
                            <span
                                className={`h-0.5 w-full rounded-full transition-all duration-300 ${
                                    isScrolled || isMobileMenuOpen ? "bg-primary-800" : "bg-white"
                                } ${isMobileMenuOpen ? "opacity-0" : ""}`}
                            />
                            <span
                                className={`h-0.5 w-full rounded-full transition-all duration-300 ${
                                    isScrolled || isMobileMenuOpen ? "bg-primary-800" : "bg-white"
                                } ${isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}
                            />
                        </div>
                    </button>
                </div>

                {/* Mobile Menu Overlay */}
                <div
                    id="mobile-menu"
                    className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
                        isMobileMenuOpen ? "max-h-[80vh] opacity-100 pb-6" : "max-h-0 opacity-0"
                    }`}
                >
                    <div className="flex flex-col gap-1 pt-2">
                        {navLinks.map((link) => (
                            <button
                                key={link.id}
                                type="button"
                                onClick={() => scrollToSection(link.id)}
                                className="px-4 py-3 min-h-[44px] rounded-xl font-semibold text-sm text-primary-800 hover:bg-primary-50 transition-colors text-left border-b border-primary-50 last:border-0 flex items-center justify-between"
                            >
                                <span>{link.label}</span>
                                {link.badge && (
                                    <span className="bg-amber-500 text-slate-950 text-[11px] font-bold px-2 py-0.5 rounded-full">
                                        {link.badge}
                                    </span>
                                )}
                            </button>
                        ))}
                        <button
                            type="button"
                            onClick={() => scrollToSection("contact")}
                            className="mt-2 px-4 py-3.5 min-h-[44px] rounded-xl font-bold text-sm bg-primary-700 text-white shadow-sm hover:bg-primary-800 active:scale-[0.99] transition-all"
                        >
                            Hubungi Kami
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
