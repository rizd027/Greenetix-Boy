"use client";

import { CheckCircle2, Flag, Lightbulb, Rocket, Target, Route } from "lucide-react";

const milestones = [
    {
        year: "2023",
        title: "Ideasi & Riset Dasar",
        description: "Penelitian awal tentang potensi pemanfaatan limbah popok bayi dan pengembangan formula awal pupuk.",
        icon: Lightbulb,
        status: "completed"
    },
    {
        year: "2024 (Awal)",
        title: "Prototipe & Uji Coba",
        description: "Pembuatan prototipe mesin sterilisasi dan pengolahan tahap pertama dengan skala laboratorium.",
        icon: Target,
        status: "completed"
    },
    {
        year: "2024 (Akhir)",
        title: "Pilot Project Sukoharjo",
        description: "Implementasi titik pengumpulan pertama dan distribusi produk PUPO ke petani lokal.",
        icon: CheckCircle2,
        status: "completed"
    },
    {
        year: "2025",
        title: "Shell LiveWire Bootcamp",
        description: "Terpilih sebagai salah satu inovasi berkelanjutan terbaik untuk mengikuti akselerasi bisnis nasional.",
        icon: Flag,
        status: "current"
    },
    {
        year: "Masa Depan",
        title: "Ekspansi Nasional",
        description: "Membangun pusat transformasi limbah di berbagai kota untuk dampak lingkungan yang lebih luas.",
        icon: Rocket,
        status: "future"
    }
];

export default function Timeline() {
    return (
        <section id="journey" className="py-16 md:py-24 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-950 text-white overflow-hidden relative">
            {/* Header */}
            <div className="relative z-10 pb-12 md:pb-16 text-center">
                <div className="container mx-auto px-4 flex flex-col items-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-primary-100 text-xs md:text-sm font-semibold mb-4">
                        <Route size={15} className="text-primary-300" aria-hidden="true" />
                        <span>Peta Jalan</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-3 tracking-tight">
                        Perjalanan Kami
                    </h2>
                    <div className="w-16 h-1 bg-primary-400 rounded-full mb-4" />
                    <p className="text-sm md:text-lg text-primary-100/85 max-w-2xl mx-auto leading-relaxed">
                        Dari keresahan menjadi solusi nyata untuk bumi yang lebih hijau.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 relative z-0">

                <div className="relative max-w-5xl mx-auto px-2 md:px-0">
                    {/* Vertical Line - Left on mobile, Center on desktop */}
                    <div className="absolute left-6 md:left-1/2 transform -translate-x-1/2 h-full w-0.5 md:w-1 bg-gradient-to-b from-primary-400/20 via-primary-400 to-primary-400/20"></div>

                    <div className="space-y-8 md:space-y-12">
                        {milestones.map((item, index) => (
                            <div key={index} className={`relative flex flex-row md:flex-row items-center gap-4 md:gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                {/* Content Card */}
                                <div className="w-full md:w-5/12 ml-10 md:ml-0">
                                    <div className={`p-5 md:p-8 rounded-2xl md:rounded-3xl shadow-2xl backdrop-blur-xl transition-all duration-500 border-2 ${item.status === 'current'
                                        ? 'bg-white/20 border-primary-400 scale-[1.02] md:scale-105 shadow-primary-500/20'
                                        : item.status === 'completed'
                                            ? 'bg-white/10 border-white/10'
                                            : 'bg-white/5 border-white/5 opacity-50'
                                        }`}>
                                        <div className="flex items-center gap-3 mb-2 md:mb-3">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.status === 'current'
                                                ? 'bg-primary-500 text-white'
                                                : item.status === 'completed'
                                                    ? 'bg-primary-800 text-primary-100'
                                                    : 'bg-white/15 text-primary-100/80'
                                                }`}>
                                                {item.year}
                                            </span>
                                        </div>
                                        <h3 className="text-base md:text-2xl font-bold text-white mb-2 tracking-tight">{item.title}</h3>
                                        <p className="text-primary-100/90 leading-relaxed text-xs md:text-base">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Center Icon - Absolutely positioned on mobile to stay on the line */}
                                <div className="absolute left-6 md:relative md:left-0 z-10 flex items-center justify-center transform -translate-x-1/2 md:translate-x-0">
                                    <div className={`w-8 h-8 md:w-12 md:h-12 rounded-full flex items-center justify-center shadow-md md:shadow-lg transition-all duration-500 ${item.status === 'current'
                                        ? 'bg-primary-500 text-white scale-110 md:scale-125 ring-4 ring-primary-500/30'
                                        : item.status === 'completed'
                                            ? 'bg-primary-400 text-primary-900 shadow-xl'
                                            : 'bg-primary-900 border-2 border-primary-800 text-primary-700'
                                        }`}>
                                        <item.icon className="w-4 h-4 md:w-5 md:h-5" />
                                    </div>
                                </div>

                                {/* Placeholder for balance */}
                                <div className="hidden md:block w-5/12"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
