"use client";

import { useState } from "react";
import { Calculator, Leaf, Droplets, Zap, Globe } from "lucide-react";

export default function ImpactCalculator() {
    const [diapers, setDiapers] = useState<number>(60);

    const metrics = {
        wasteRemoved: 0.25,
        co2Saved: 0.5,
        energyGenerated: 0.1,
        waterSaved: 2.0,
    };

    const results = {
        waste: (diapers * metrics.wasteRemoved).toFixed(1),
        co2: (diapers * metrics.co2Saved).toFixed(1),
        energy: (diapers * metrics.energyGenerated).toFixed(1),
        water: (diapers * metrics.waterSaved).toFixed(1),
    };

    const resultCards = [
        {
            icon: Leaf,
            value: results.waste,
            label: "Kg Limbah Terkelola",
        },
        {
            icon: Globe,
            value: results.co2,
            label: "Kg Emisi CO₂ Dicegah",
        },
        {
            icon: Zap,
            value: results.energy,
            label: "Potensi Energi (kWh)",
        },
        {
            icon: Droplets,
            value: results.water,
            label: "Liter Air Dihemat",
        },
    ];

    return (
        <section
            id="impact"
            className="py-16 md:py-24 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-950 text-white overflow-hidden relative"
        >
            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
                    {/* Left Side: Input */}
                    <div className="w-full lg:w-1/2">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-primary-200 text-xs font-semibold mb-4 border border-white/15">
                            <Calculator size={15} aria-hidden="true" />
                            <span>Kalkulator Dampak</span>
                        </div>
                        <h2 className="text-2xl md:text-4xl font-extrabold mb-3 md:mb-4 leading-tight tracking-tight">
                            Lihat seberapa besar perubahan yang Anda buat
                        </h2>
                        <p className="text-primary-100/90 text-sm md:text-base mb-6 leading-relaxed">
                            Setiap popok yang dikelola melalui Greenetix Indonesia berarti satu langkah menjauh dari pencemaran lingkungan. Hitung kontribusi potensial Anda di bawah ini.
                        </p>

                        <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl md:rounded-3xl border border-white/20 shadow-2xl">
                            <label
                                htmlFor="diaper-count"
                                className="block text-xs md:text-sm font-bold tracking-wide mb-3 text-primary-100"
                            >
                                Jumlah Popok (Per Bulan)
                            </label>
                            <div className="space-y-4">
                                <div className="relative">
                                    <input
                                        id="diaper-count"
                                        type="number"
                                        min={0}
                                        max={10000}
                                        value={diapers || ""}
                                        onChange={(e) => {
                                            const val = Math.max(0, Number(e.target.value) || 0);
                                            setDiapers(val);
                                        }}
                                        placeholder="Contoh: 60"
                                        className="w-full bg-white/10 border border-white/20 rounded-xl md:rounded-2xl py-3 px-5 pr-16 text-xl md:text-3xl font-extrabold text-white focus:outline-none focus:border-primary-300 focus:ring-2 focus:ring-primary-400/40 transition-all placeholder:text-white/30 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                    />
                                    <div className="absolute right-5 top-1/2 -translate-y-1/2 text-primary-200 font-bold text-sm md:text-base pointer-events-none">
                                        Pcs
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <input
                                        type="range"
                                        min={0}
                                        max={1000}
                                        step={10}
                                        value={Math.min(diapers, 1000)}
                                        onChange={(e) => setDiapers(Number(e.target.value))}
                                        aria-label="Atur jumlah popok per bulan"
                                        className="w-full h-2 bg-white/15 rounded-lg appearance-none cursor-pointer accent-primary-400"
                                    />
                                    <div className="flex justify-between text-xs font-medium text-primary-100/75">
                                        <span>0 Pcs</span>
                                        <span>500 Pcs</span>
                                        <span>1.000+ Pcs</span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-5 p-3.5 bg-primary-950/40 rounded-xl text-xs md:text-sm border border-white/10 text-primary-100/85">
                                Estimasi dihitung berdasarkan metrik rata-rata pengolahan limbah menjadi produk PUPO (Pupuk) dan LIPOBAY (Bahan Bakar).
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Results */}
                    <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4 md:gap-6" aria-live="polite">
                        {resultCards.map((card) => (
                            <div
                                key={card.label}
                                className="bg-white p-5 md:p-6 rounded-2xl md:rounded-3xl shadow-xl transition-transform duration-200 hover:-translate-y-1 group text-center lg:text-left"
                            >
                                <div className="w-10 h-10 md:w-12 md:h-12 bg-primary-50 rounded-xl md:rounded-2xl flex items-center justify-center text-primary-700 mb-3 md:mb-4 mx-auto lg:mx-0 group-hover:bg-primary-700 group-hover:text-white transition-colors duration-200">
                                    <card.icon className="w-5 h-5 md:w-6 md:h-6" aria-hidden="true" />
                                </div>
                                <div className="text-2xl md:text-4xl font-extrabold text-primary-900 mb-1 tabular-nums">
                                    {card.value}
                                </div>
                                <div className="text-xs md:text-sm font-semibold text-primary-700">
                                    {card.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
