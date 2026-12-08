"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

interface Testimonial {
    id: number;
    name: string;
    role: string;
    company: string;
    content: string;
    rating: number;
}

const testimonials: Testimonial[] = [
    {
        id: 1,
        name: "Dr. Budi Santoso",
        role: "Kepala Dinas Lingkungan Hidup",
        company: "Pemerintah Kota",
        content:
            "Greenetix Indonesia memberikan solusi inovatif untuk masalah limbah popok yang selama ini menjadi tantangan besar. Program ini memberikan dampak positif nyata bagi lingkungan.",
        rating: 5,
    },
    {
        id: 2,
        name: "Siti Nurhaliza",
        role: "Founder",
        company: "Green Community",
        content:
            "Kolaborasi dengan Greenetix Indonesia membuka mata kami tentang potensi ekonomi sirkular. Produk-produk mereka berkualitas tinggi dan ramah lingkungan.",
        rating: 5,
    },
    {
        id: 3,
        name: "Ahmad Hidayat",
        role: "Petani Organik",
        company: "Tani Sejahtera",
        content:
            "PUPO dari Greenetix Indonesia sangat membantu meningkatkan hasil panen kami. Media tanam ini kaya nutrisi dan terbukti efektif untuk tanaman organik.",
        rating: 5,
    },
];

export default function Testimonials() {
    const [activeIndex, setActiveIndex] = useState(0);
    const active = testimonials[activeIndex];

    return (
        <section className="py-16 md:py-20 bg-gradient-to-b from-white to-cream-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-8 md:mb-12">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-primary-900 mb-3 tracking-tight">
                        Kata Mereka
                    </h2>
                    <p className="text-sm md:text-lg text-slate-600 max-w-2xl mx-auto">
                        Testimoni dari mitra dan pengguna produk Greenetix Indonesia
                    </p>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-2xl md:rounded-3xl shadow-xl border border-primary-100/60 p-6 md:p-10 mb-6 relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="flex gap-1 mb-4" aria-label={`Rating ${active.rating} dari 5 bintang`}>
                                {[...Array(active.rating)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className="text-amber-400 fill-current w-5 h-5"
                                        aria-hidden="true"
                                    />
                                ))}
                            </div>

                            <blockquote className="text-base md:text-xl text-slate-700 leading-relaxed mb-6 italic">
                                &ldquo;{active.content}&rdquo;
                            </blockquote>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 md:w-14 md:h-14 bg-primary-700 rounded-full flex items-center justify-center text-white text-lg md:text-xl font-bold shrink-0">
                                    {active.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-primary-900 text-base md:text-lg">
                                        {active.name}
                                    </h3>
                                    <p className="text-primary-700 text-xs md:text-sm font-semibold">
                                        {active.role} &mdash; {active.company}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center justify-center gap-4">
                        <button
                            type="button"
                            onClick={() =>
                                setActiveIndex((prev) =>
                                    prev === 0 ? testimonials.length - 1 : prev - 1
                                )
                            }
                            className="min-w-[44px] min-h-[44px] bg-primary-100 hover:bg-primary-200 text-primary-800 rounded-full transition-colors flex items-center justify-center"
                            aria-label="Testimoni sebelumnya"
                        >
                            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                        </button>

                        <div className="flex items-center gap-2">
                            {testimonials.map((item, index) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setActiveIndex(index)}
                                    className="p-2 flex items-center justify-center"
                                    aria-label={`Lihat testimoni ${index + 1}: ${item.name}`}
                                    aria-current={index === activeIndex ? "true" : undefined}
                                >
                                    <span
                                        className={`block transition-all duration-300 rounded-full h-2.5 ${
                                            index === activeIndex
                                                ? "w-8 bg-primary-700"
                                                : "w-2.5 bg-primary-300 hover:bg-primary-400"
                                        }`}
                                    />
                                </button>
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={() =>
                                setActiveIndex((prev) =>
                                    prev === testimonials.length - 1 ? 0 : prev + 1
                                )
                            }
                            className="min-w-[44px] min-h-[44px] bg-primary-100 hover:bg-primary-200 text-primary-800 rounded-full transition-colors flex items-center justify-center"
                            aria-label="Testimoni berikutnya"
                        >
                            <ChevronRight className="w-5 h-5" aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
