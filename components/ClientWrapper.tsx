"use client";

import ScrollToTop from "@/components/ScrollToTop";
import ChatBot from "@/components/ChatBot";

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
    return (
        <>
            {children}
            {/* Floating Action Buttons */}
            <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex flex-col items-center gap-2">
                <ChatBot />
                <ScrollToTop />
            </div>
        </>
    );
}
