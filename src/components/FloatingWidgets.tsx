"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { MessageCircle, Heart, ArrowUp } from "lucide-react";

export default function FloatingWidgets() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Floating Action Buttons Container (Desktop & Mobile) */}
      <div className="fixed bottom-20 sm:bottom-6 right-5 z-40 flex flex-col items-end gap-3">
        {/* Back to top button */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            className="w-11 h-11 rounded-full bg-white text-gray-700 shadow-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 hover:text-brand-500 transition-all transform hover:-translate-y-1"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

        {/* WhatsApp Chat Button */}
        <a
          href="https://wa.me/919810024567?text=Hello%20Gropto%20Foundation,%20I%20would%20like%20to%20know%20more%20about%20your%20programmes."
          target="_blank"
          rel="noreferrer"
          className="group relative flex items-center justify-center w-13 h-13 rounded-full bg-[#25D366] text-white shadow-xl hover:bg-[#20ba59] transition-all transform hover:scale-105 p-3"
          aria-label="Chat with us on WhatsApp"
        >
          <MessageCircle className="w-7 h-7 fill-white" />
          <span className="hidden sm:inline-block absolute right-full mr-3 bg-gray-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            Chat on WhatsApp
          </span>
        </a>
      </div>

      {/* Sticky Mobile Donate Bar (Visible only on mobile devices) */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 p-3 shadow-2xl flex items-center justify-between gap-3">
        <div className="flex flex-col">
          <span className="text-xs text-gray-500 font-medium">Support a Cause</span>
          <span className="text-sm font-bold text-gray-900">100% Direct Impact</span>
        </div>
        <Link
          href="/donate"
          className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm px-6 py-2.5 rounded-full shadow-lg shadow-brand-500/30"
        >
          <Heart className="w-4 h-4 fill-white" />
          <span>Donate Now</span>
        </Link>
      </div>
    </>
  );
}
