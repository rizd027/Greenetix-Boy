"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
    question: string;
    answer: string;
}

const faqs: FAQItem[] = [
    {
        question: "Apakah produk Greenetix Indonesia benar-benar steril?",
        answer: "Ya, sterilitas adalah prioritas utama kami. Limbah popok melalui proses sterilisasi multi-tahap menggunakan pemanasan suhu tinggi dan bahan penukar ion khusus yang memastikan produk akhir bebas dari kuman, bakteri, dan bau.",
    },
    {
        question: "Bagaimana cara menyetor limbah popok?",
        answer: "Kami bekerja sama dengan komunitas pengumpulan sampah lokal dan rumah sakit. Untuk rumah tangga, Anda bisa menghubungi kami untuk titik penjemputan terdekat atau program langganan pickup khusus.",
    },
    {
        question: "Apa itu PUPO dan bagaimana cara menggunakannya?",
        answer: "PUPO adalah pupuk organik dari ekstrak limbah popok yang kaya nutrisi. Penggunaannya sama seperti pupuk organik cair atau padat lainnya, namun memiliki daya serap air yang lebih tinggi berkat kandungan polimer yang sudah disterilkan.",
    },
    {
        question: "Apakah proses pengolahannya menimbulkan polusi baru?",
        answer: "Tidak. Kami menggunakan sistem pengolahan closed-loop yang meminimalkan residu. Emisi dihitung dan dikelola secara ketat untuk memastikan operasional kami tetap ramah lingkungan.",
    },
    {
        question: "Bagaimana kerja sama dengan Shell LiveWire berdampak pada tim?",
        answer: "Shell LiveWire membantu kami mengembangkan skala bisnis dan validasi teknologi. Ini memberikan akses ke mentor ahli dan jaringan industri global untuk mempercepat dampak lingkungan Greenetix Indonesia.",
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const scrollToContact = () => {
        const contactSection = document.getElementById("contact");
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section id="faq" className="py-16 md:py-24 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-950 text-white relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-3xl mx-auto">
                    <div className="flex flex-col items-center text-center mb-10 md:mb-14">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-primary-100 text-xs md:text-sm font-semibold mb-4">
                            <HelpCircle size={15} className="text-primary-300" aria-hidden="true" />
                            <span>Informasi Penting</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-3 tracking-tight">
                            Pertanyaan yang Sering Diajukan
                        </h2>
                        <div className="w-16 h-1 bg-primary-400 rounded-full mb-4" />
                        <p className="text-sm md:text-lg text-primary-100/85 max-w-2xl leading-relaxed">
                            Punya pertanyaan seputar proses dan produk kami? Temukan jawabannya di sini.
                        </p>
                    </div>

                    <div className="space-y-3">
                        {faqs.map((faq, index) => {
                            const isOpen = openIndex === index;
                            return (
                                <div
                                    key={faq.question}
                                    className={`rounded-2xl transition-colors duration-200 border backdrop-blur-xl ${
                                        isOpen
                                            ? "bg-white/15 border-primary-400/50 shadow-lg"
                                            : "bg-white/5 border-white/10 hover:bg-white/10"
                                    }`}
                                >
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        onClick={() => setOpenIndex(isOpen ? null : index)}
                                        className="w-full text-left p-4 md:p-6 flex items-center justify-between gap-4 min-h-[56px]"
                                    >
                                        <span
                                            className={`text-sm md:text-lg font-bold transition-colors leading-snug ${
                                                isOpen ? "text-primary-200" : "text-white"
                                            }`}
                                        >
                                            {faq.question}
                                        </span>
                                        <span
                                            className={`p-1.5 rounded-full transition-transform duration-300 shrink-0 ${
                                                isOpen
                                                    ? "bg-primary-500 text-white rotate-180"
                                                    : "bg-white/10 text-white/70"
                                            }`}
                                            aria-hidden="true"
                                        >
                                            <ChevronDown className="w-4 h-4" />
                                        </span>
                                    </button>

                                    {isOpen && (
                                        <div className="px-4 pb-4 md:px-6 md:pb-6 pt-3 border-t border-white/10 text-primary-50/90 leading-relaxed text-sm md:text-base">
                                            {faq.answer}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-8 md:mt-12 bg-white/10 backdrop-blur-md p-6 md:p-8 rounded-2xl md:rounded-3xl border border-white/15 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
                        <div className="text-center md:text-left">
                            <h3 className="text-lg md:text-xl font-bold text-white mb-1">
                                Punya pertanyaan lain?
                            </h3>
                            <p className="text-primary-100/80 text-xs md:text-sm">
                                Tim kami siap membantu menjelaskan secara mendalam.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={scrollToContact}
                            className="w-full md:w-auto px-6 py-3 bg-white text-primary-900 font-bold text-sm rounded-full hover:bg-cream-50 transition-colors shadow-md active:scale-95 min-h-[44px]"
                        >
                            Hubungi Tim Kami
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
