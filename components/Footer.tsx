import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-gradient-to-br from-primary-900 to-primary-950 text-white py-10 md:py-14">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-8 mb-8 md:mb-10">
                    <div className="md:col-span-2">
                        <h3 className="text-xl md:text-2xl font-extrabold mb-3 tracking-tight">
                            Greenetix Indonesia
                        </h3>
                        <p className="text-sm md:text-base text-primary-100/90 mb-5 leading-relaxed max-w-md">
                            Transformasi limbah popok menjadi produk bernilai ekonomi tinggi untuk masa depan yang lebih berkelanjutan.
                        </p>
                        <div className="flex gap-3">
                            <a
                                href="#contact"
                                aria-label="Facebook Greenetix Indonesia"
                                className="bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-colors duration-200 min-w-[44px] min-h-[44px] flex items-center justify-center"
                            >
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a
                                href="#contact"
                                aria-label="Instagram Greenetix Indonesia"
                                className="bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-colors duration-200 min-w-[44px] min-h-[44px] flex items-center justify-center"
                            >
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a
                                href="#contact"
                                aria-label="Twitter Greenetix Indonesia"
                                className="bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-colors duration-200 min-w-[44px] min-h-[44px] flex items-center justify-center"
                            >
                                <Twitter className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-sm md:text-base mb-3 tracking-wide text-primary-200">
                            Produk
                        </h4>
                        <ul className="space-y-2 text-primary-100/90 text-sm">
                            <li>
                                <a href="#products" className="hover:text-white transition-colors">
                                    PUPO — Pupuk Organik
                                </a>
                            </li>
                            <li>
                                <a href="#products" className="hover:text-white transition-colors">
                                    LIPOBAY — Bahan Baku
                                </a>
                            </li>
                            <li>
                                <a href="#products" className="hover:text-white transition-colors">
                                    LF OIL — Bahan Bakar Cair
                                </a>
                            </li>
                            <li>
                                <a href="#products" className="hover:text-white transition-colors">
                                    BRIKET — Bahan Bakar Padat
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-sm md:text-base mb-3 tracking-wide text-primary-200">
                            Navigasi
                        </h4>
                        <ul className="space-y-2 text-primary-100/90 text-sm">
                            <li>
                                <Link href="/berita" className="hover:text-white transition-colors">
                                    Berita &amp; Artikel
                                </Link>
                            </li>
                            <li>
                                <a href="#circular-economy" className="hover:text-white transition-colors">
                                    Ekonomi Sirkular
                                </a>
                            </li>
                            <li>
                                <a href="#impact" className="hover:text-white transition-colors">
                                    Kalkulator Dampak
                                </a>
                            </li>
                            <li>
                                <a href="#faq" className="hover:text-white transition-colors">
                                    Informasi Penting (FAQ)
                                </a>
                            </li>
                            <li>
                                <a href="#contact" className="hover:text-white transition-colors">
                                    Hubungi Kami
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-primary-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs md:text-sm text-primary-200/90">
                    <p>&copy; {new Date().getFullYear()} Greenetix Indonesia. All rights reserved.</p>
                    <p>Developed by rizddf</p>
                </div>
            </div>
        </footer>
    );
}
