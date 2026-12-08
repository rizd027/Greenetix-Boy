"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getAssetPath } from "@/lib/utils";

export default function Hero({ images }: { images: string[] }) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    useEffect(() => {
        if (images.length <= 1) return;

        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 5500);

        return () => clearInterval(interval);
    }, [images.length]);

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary-950">
            {/* Slideshow Background */}
            <div className="absolute inset-0 z-0">
                {images.map((src, index) => {
                    const isCurrent = index === currentImageIndex;
                    const isNext = index === (currentImageIndex + 1) % images.length;
                    const isPrev = index === (currentImageIndex - 1 + images.length) % images.length;

                    if (!isCurrent && !isNext && !isPrev) return null;

                    return (
                        <div
                            key={src}
                            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                                isCurrent ? "opacity-100" : "opacity-0"
                            }`}
                        >
                            <Image
                                src={getAssetPath(src)}
                                alt={`Dokumentasi kegiatan Greenetix Indonesia ${index + 1}`}
                                fill
                                className="object-cover"
                                priority={index === 0}
                                loading={index === 0 ? undefined : "lazy"}
                                sizes="100vw"
                            />
                        </div>
                    );
                })}
            </div>

            {/* Balanced Scrim for High-Contrast Readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-primary-950/75 via-primary-950/55 to-primary-950/85 z-[5] pointer-events-none" />

            <div className="container mx-auto px-4 py-24 relative z-20">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.12] mb-5 md:mb-6 tracking-tight drop-shadow-lg animate-fade-in">
                        Ubah Limbah Popok Jadi{" "}
                        <span className="text-primary-300">
                            Produk Bernilai
                        </span>
                    </h1>

                    <p className="text-base md:text-xl text-primary-50/95 max-w-2xl mx-auto font-medium leading-relaxed animate-fade-in-delay-1 drop-shadow px-2">
                        Inovasi ekonomi sirkular yang mengolah limbah popok bayi menjadi pupuk organik, bahan baku industri, dan energi alternatif ramah lingkungan.
                    </p>

                    <div className="mt-8 md:mt-12 flex flex-col sm:flex-row gap-3.5 md:gap-5 justify-center items-center animate-fade-in-delay-2 px-4 sm:px-0">
                        <button
                            type="button"
                            onClick={() => scrollToSection("products")}
                            className="group px-7 py-3.5 md:px-9 md:py-4 bg-primary-600 hover:bg-primary-500 text-white text-sm md:text-base font-bold rounded-full transition-all duration-200 shadow-lg hover:shadow-xl active:scale-[0.98] w-full sm:w-auto flex items-center justify-center gap-2 min-h-[48px]"
                        >
                            <span>Lihat Produk Kami</span>
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>

                        <button
                            type="button"
                            onClick={() => scrollToSection("contact")}
                            className="px-7 py-3.5 md:px-9 md:py-4 bg-white/15 hover:bg-white/25 backdrop-blur-md text-white text-sm md:text-base font-bold rounded-full border border-white/40 hover:border-white/70 transition-all duration-200 active:scale-[0.98] shadow-lg w-full sm:w-auto min-h-[48px]"
                        >
                            Hubungi Kami
                        </button>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes fade-in {
                    from {
                        opacity: 0;
                        transform: translateY(14px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .animate-fade-in {
                    animation: fade-in 0.7s ease-out forwards;
                }

                .animate-fade-in-delay-1 {
                    animation: fade-in 0.7s ease-out 0.18s forwards;
                    opacity: 0;
                }

                .animate-fade-in-delay-2 {
                    animation: fade-in 0.7s ease-out 0.34s forwards;
                    opacity: 0;
                }
            `}</style>
        </section>
    );
}
