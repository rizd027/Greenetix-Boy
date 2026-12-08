"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Send, CheckCircle2, Loader2, MessageSquare } from "lucide-react";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitStatus("success");
            setFormData({ name: "", email: "", subject: "", message: "" });
            setTimeout(() => setSubmitStatus("idle"), 4000);
        }, 800);
    };

    const contactInfo = [
        {
            icon: MapPin,
            title: "Alamat Kami",
            details: ["Sukoharjo, Jawa Tengah", "Indonesia"],
        },
        {
            icon: Phone,
            title: "Telepon",
            details: ["+62 812-3456-7890", "Senin–Jumat, 08:00–17:00 WIB"],
        },
        {
            icon: Mail,
            title: "Email",
            details: ["hello@greenetixindonesia.com", "info@greenetixindonesia.com"],
        },
    ];

    return (
        <section id="contact" className="py-16 md:py-24 bg-cream-50 relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col items-center text-center mb-12 md:mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white shadow-sm border border-primary-100 rounded-full text-primary-700 text-xs md:text-sm font-semibold mb-4">
                            <MessageSquare size={15} className="text-primary-600" aria-hidden="true" />
                            <span>Kontak</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-extrabold text-primary-900 mb-3 tracking-tight">
                            Hubungi Kami
                        </h2>
                        <div className="w-16 h-1 bg-primary-600 rounded-full mb-4" />
                        <p className="text-sm md:text-lg text-slate-600 max-w-2xl leading-relaxed">
                            Punya pertanyaan tentang produk kami atau ingin berkolaborasi? Tim kami siap membantu Anda.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-stretch">
                        {/* Left Side: Info & Map */}
                        <div className="flex flex-col justify-between">
                            <div className="grid gap-5 mb-8">
                                {contactInfo.map((info) => (
                                    <div key={info.title} className="flex items-start gap-4 group">
                                        <div className="w-11 h-11 md:w-12 md:h-12 bg-white rounded-2xl shadow-sm border border-primary-100 flex items-center justify-center text-primary-700 shrink-0 group-hover:bg-primary-700 group-hover:text-white transition-colors duration-200">
                                            <info.icon className="w-5 h-5" aria-hidden="true" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-900 text-sm md:text-base mb-0.5">
                                                {info.title}
                                            </h3>
                                            {info.details.map((detail) => (
                                                <p key={detail} className="text-sm text-slate-600">
                                                    {detail}
                                                </p>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="rounded-2xl md:rounded-3xl overflow-hidden shadow-lg h-52 md:h-60 bg-slate-200 relative border-2 border-white">
                                <iframe
                                    title="Peta lokasi Greenetix Indonesia di Sukoharjo, Jawa Tengah"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126588.42398551944!2d110.7410!3d-7.6833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a1628e932ff49%3A0xc3bba4d6199bd815!2sSukoharjo%20Regency%2C%20Central%20Java!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>
                        </div>

                        {/* Right Side: Contact Form */}
                        <div className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl md:rounded-3xl shadow-xl border border-primary-100/70 relative">
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label
                                            htmlFor="contact-name"
                                            className="block text-xs md:text-sm font-semibold text-slate-700"
                                        >
                                            Nama Lengkap
                                        </label>
                                        <input
                                            id="contact-name"
                                            required
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            placeholder="Budi Santoso"
                                            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-100 transition-all"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label
                                            htmlFor="contact-email"
                                            className="block text-xs md:text-sm font-semibold text-slate-700"
                                        >
                                            Email
                                        </label>
                                        <input
                                            id="contact-email"
                                            required
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            placeholder="nama@email.com"
                                            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-100 transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label
                                        htmlFor="contact-subject"
                                        className="block text-xs md:text-sm font-semibold text-slate-700"
                                    >
                                        Subjek
                                    </label>
                                    <input
                                        id="contact-subject"
                                        required
                                        type="text"
                                        value={formData.subject}
                                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                        placeholder="Kerja sama atau pertanyaan produk"
                                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-100 transition-all"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label
                                        htmlFor="contact-message"
                                        className="block text-xs md:text-sm font-semibold text-slate-700"
                                    >
                                        Pesan
                                    </label>
                                    <textarea
                                        id="contact-message"
                                        required
                                        rows={4}
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        placeholder="Tuliskan pesan Anda di sini..."
                                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-100 transition-all resize-none"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting || submitStatus === "success"}
                                    className={`w-full py-3.5 rounded-xl font-bold text-sm md:text-base transition-all flex items-center justify-center gap-2.5 min-h-[48px] ${
                                        submitStatus === "success"
                                            ? "bg-emerald-600 text-white"
                                            : "bg-primary-700 text-white hover:bg-primary-800 shadow-md hover:shadow-lg active:scale-[0.99]"
                                    } disabled:opacity-75`}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                                            <span>Mengirim...</span>
                                        </>
                                    ) : submitStatus === "success" ? (
                                        <>
                                            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                                            <span>Pesan Terkirim</span>
                                        </>
                                    ) : (
                                        <>
                                            <Send className="w-4 h-4" aria-hidden="true" />
                                            <span>Kirim Pesan</span>
                                        </>
                                    )}
                                </button>

                                <div aria-live="polite" className="text-center text-xs text-emerald-700 font-medium min-h-[18px]">
                                    {submitStatus === "success" && "Terima kasih! Pesan Anda telah kami terima dan akan segera ditindaklanjuti."}
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
