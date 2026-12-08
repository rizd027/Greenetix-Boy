"use client";

import { useState } from "react";
import Image from "next/image";
import { getAssetPath } from "@/lib/utils";
import { Check, ChevronDown } from "lucide-react";
import { productsData } from "@/lib/data/products";

export default function Products() {
    const [expandedId, setExpandedId] = useState<string | null>(null);

    return (
        <section id="products" className="py-16 md:py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-10 md:mb-14">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-primary-900 mb-3 tracking-tight">
                        {productsData.title}
                    </h2>
                    <p className="text-sm md:text-lg text-slate-600 max-w-2xl mx-auto">
                        {productsData.subtitle}
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
                    {productsData.items.map((product) => {
                        const isExpanded = expandedId === product.id;
                        return (
                            <article
                                key={product.id}
                                className={`group bg-white rounded-2xl md:rounded-3xl border border-slate-100 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col ${
                                    isExpanded ? "ring-2 ring-primary-600" : ""
                                }`}
                            >
                                {/* Product Image */}
                                <div className="relative h-52 md:h-60 overflow-hidden bg-slate-100">
                                    <Image
                                        src={getAssetPath(product.image)}
                                        alt={`${product.name} — ${product.tagline}`}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    />
                                    <div className="absolute top-3 right-3 md:top-4 md:right-4">
                                        <span className="inline-block bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary-800 shadow-sm">
                                            {product.tagline}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-5 md:p-6 flex-1 flex flex-col">
                                    <h3 className="text-xl md:text-2xl font-extrabold text-primary-900 mb-2 tracking-tight">
                                        {product.name}
                                    </h3>
                                    <p className="text-sm text-slate-600 mb-5 leading-relaxed">
                                        {product.description}
                                    </p>

                                    <ul className="space-y-2 mb-6">
                                        {product.benefits.map((benefit, i) => (
                                            <li key={i} className="flex items-center gap-2.5 text-xs md:text-sm text-slate-700 font-medium">
                                                <span
                                                    className={`w-5 h-5 rounded-full bg-gradient-to-br ${product.color} flex items-center justify-center shrink-0`}
                                                    aria-hidden="true"
                                                >
                                                    <Check size={11} className="text-white" strokeWidth={3} />
                                                </span>
                                                <span>{benefit}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="mt-auto">
                                        <button
                                            type="button"
                                            aria-expanded={isExpanded}
                                            onClick={() => setExpandedId(isExpanded ? null : product.id)}
                                            className={`w-full py-3 rounded-xl font-bold text-xs md:text-sm transition-all duration-200 flex items-center justify-center gap-2 min-h-[44px] ${
                                                isExpanded
                                                    ? "bg-slate-100 text-slate-800 hover:bg-slate-200"
                                                    : "bg-primary-700 text-white shadow-sm hover:bg-primary-800"
                                            }`}
                                        >
                                            <span>{isExpanded ? "Tutup Detail" : "Informasi Teknis"}</span>
                                            <ChevronDown
                                                size={16}
                                                className={`transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                                                aria-hidden="true"
                                            />
                                        </button>
                                    </div>
                                </div>

                                {/* Expandable Technical Info */}
                                {isExpanded && (
                                    <div className="p-5 md:p-6 bg-slate-50 border-t border-slate-100">
                                        <h4 className="font-bold text-primary-900 mb-2 text-xs md:text-sm">
                                            {productsData.technicalInfo.title}
                                        </h4>
                                        <p className="text-slate-600 text-xs md:text-sm leading-relaxed mb-4">
                                            {productsData.technicalInfo.description}
                                        </p>
                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="bg-white p-3 rounded-xl border border-slate-200/80 text-center">
                                                <p className="text-xs text-slate-500 font-medium">Status</p>
                                                <p className="text-primary-800 font-bold text-sm">
                                                    {productsData.technicalInfo.status}
                                                </p>
                                            </div>
                                            <div className="bg-white p-3 rounded-xl border border-slate-200/80 text-center">
                                                <p className="text-xs text-slate-500 font-medium">Standar</p>
                                                <p className="text-primary-800 font-bold text-sm">
                                                    {productsData.technicalInfo.standard}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
