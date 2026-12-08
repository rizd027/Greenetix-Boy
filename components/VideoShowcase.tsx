"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { getAssetPath } from "@/lib/utils";
import { Play, X, PlayCircle, Eye } from "lucide-react";
import { videoShowcaseData } from "@/lib/data/video";

export default function VideoShowcase() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setIsOpen(false);
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen]);

    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col lg:flex-row items-center gap-10 md:gap-16">
                        {/* Video Thumbnail */}
                        <div className="w-full lg:w-3/5">
                            <button
                                type="button"
                                onClick={() => setIsOpen(true)}
                                aria-label={`Putar video: ${videoShowcaseData.videoTitle}`}
                                className="relative group w-full text-left block rounded-2xl md:rounded-3xl focus-visible:ring-2 focus-visible:ring-primary-600"
                            >
                                <div className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl h-[240px] sm:h-[340px] md:h-[440px]">
                                    <Image
                                        src={getAssetPath(videoShowcaseData.thumbnail.image)}
                                        alt={videoShowcaseData.thumbnail.alt}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105 brightness-75"
                                        sizes="(max-width: 1024px) 100vw, 60vw"
                                    />

                                    {/* Play Button */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="w-16 h-16 md:w-20 md:h-20 bg-white/95 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
                                            <Play className="w-7 h-7 md:w-8 md:h-8 text-primary-700 fill-current ml-1" aria-hidden="true" />
                                        </span>
                                    </div>

                                    {/* Bottom Overlay Info */}
                                    <div className="absolute bottom-0 left-0 right-0 p-4 md:p-7 bg-gradient-to-t from-black/85 via-black/40 to-transparent">
                                        <div className="flex items-center gap-3 md:gap-4 text-white">
                                            <div className="p-2.5 bg-primary-600 rounded-xl shrink-0">
                                                <PlayCircle className="w-5 h-5 md:w-6 md:h-6" aria-hidden="true" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-semibold text-primary-200">{videoShowcaseData.callToAction}</p>
                                                <h3 className="text-base md:text-xl font-bold tracking-tight">{videoShowcaseData.videoTitle}</h3>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Viewing Count Badge */}
                                <div className="absolute top-4 left-4 md:top-5 md:left-5 px-3.5 py-1.5 bg-black/55 backdrop-blur-md rounded-full text-white text-xs font-semibold flex items-center gap-2 border border-white/20">
                                    <Eye className="w-4 h-4" aria-hidden="true" />
                                    <span>{videoShowcaseData.viewsText}</span>
                                </div>
                            </button>
                        </div>

                        {/* Text Section */}
                        <div className="w-full lg:w-2/5">
                            <h2 className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-primary-900 mb-4 md:mb-6 leading-tight tracking-tight">
                                {videoShowcaseData.title}
                            </h2>
                            <p className="text-sm md:text-lg text-slate-600 leading-relaxed mb-6 md:mb-8">
                                {videoShowcaseData.description}
                            </p>

                            <ul className="space-y-3.5 md:space-y-4 mb-8">
                                {videoShowcaseData.keyPoints.map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-primary-900 font-semibold text-sm md:text-base">
                                        <span className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 text-xs font-bold shrink-0">
                                            {i + 1}
                                        </span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                type="button"
                                onClick={() => setIsOpen(true)}
                                className="w-full md:w-auto px-8 py-4 bg-primary-700 hover:bg-primary-800 text-white font-bold text-sm md:text-base rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-[0.98] min-h-[48px]"
                            >
                                {videoShowcaseData.buttonText}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Video Modal */}
            {isOpen && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={videoShowcaseData.modal.title}
                    className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
                    onClick={() => setIsOpen(false)}
                >
                    <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        aria-label="Tutup modal video"
                        className="absolute top-4 right-4 md:top-8 md:right-8 text-white hover:bg-white/10 p-2 rounded-full transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                    >
                        <X className="w-8 h-8" aria-hidden="true" />
                    </button>
                    <div
                        className="w-full max-w-4xl aspect-video bg-primary-950 rounded-2xl md:rounded-3xl flex flex-col items-center justify-center text-white border border-white/20 overflow-hidden relative p-6"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="text-center max-w-md">
                            <div className="w-16 h-16 md:w-20 md:h-20 bg-primary-600 rounded-full flex items-center justify-center mb-5 mx-auto">
                                <Play className="w-8 h-8 fill-current ml-1" aria-hidden="true" />
                            </div>
                            <h3 className="text-xl md:text-3xl font-extrabold mb-3 tracking-tight">
                                {videoShowcaseData.modal.title}
                            </h3>
                            <p className="text-white/75 text-sm md:text-base mb-6">
                                {videoShowcaseData.modal.description}
                            </p>
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                className="px-7 py-3 bg-white text-slate-900 font-bold text-sm rounded-full hover:bg-cream-50 transition-colors min-h-[44px]"
                            >
                                {videoShowcaseData.modal.closeButton}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
