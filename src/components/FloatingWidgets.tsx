"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { MessageCircle, Heart, ArrowUp, Instagram, Facebook, Linkedin } from "lucide-react";

export default function FloatingWidgets() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 350);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* 1. Left Vertical Social Rail (Matching reference site) */}
      <aside className="social-rail hidden md:flex" aria-label="Social links">
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          className="instagram"
          aria-label="Instagram"
          title="Follow us on Instagram"
        >
          <Instagram className="w-5 h-5 text-white" />
        </a>
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noreferrer"
          className="facebook"
          aria-label="Facebook"
          title="Connect on Facebook"
        >
          <Facebook className="w-5 h-5 text-white" />
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noreferrer"
          className="linkedin"
          aria-label="LinkedIn"
          title="Network on LinkedIn"
        >
          <Linkedin className="w-5 h-5 text-white" />
        </a>
        <a
          href="https://wa.me/919810024567?text=Hello%20Gropto%20Foundation,%20I%20would%20like%20to%20connect."
          target="_blank"
          rel="noreferrer"
          className="whatsapp"
          aria-label="WhatsApp"
          title="Direct WhatsApp"
        >
          <MessageCircle className="w-5 h-5 text-white fill-white" />
        </a>
      </aside>

      {/* 2. Floating WhatsApp Pill (Bottom Right) */}
      <a
        href="https://wa.me/919810024567?text=Hello%20Gropto%20Foundation,%20I%20would%20like%20to%20know%20more%20about%20your%20programmes."
        target="_blank"
        rel="noreferrer"
        className="wa-float"
        aria-label="Chat with us on WhatsApp"
      >
        <span className="wa-icon">
          <MessageCircle className="w-5 h-5 fill-white text-white" />
        </span>
        <span className="wa-label hidden sm:inline">Chat on WhatsApp</span>
      </a>

      {/* 3. Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 z-40 w-10 h-10 rounded-full bg-white text-[#0D1B2A] shadow-lg border border-[#0D1B2A]/10 flex items-center justify-center hover:bg-[#EB5425] hover:text-white transition-all transform hover:-translate-y-1"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* 4. Sticky Mobile Donate Bar (Small screens only) */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FDFAF4]/95 backdrop-blur-md border-t border-gray-200 p-3 shadow-2xl flex items-center justify-between gap-3">
        <div className="flex flex-col">
          <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 font-bold">Direct Impact</span>
          <span className="text-xs font-bold text-[#0D1B2A]">100% Verified Progress</span>
        </div>
        <Link
          href="/donate"
          className="flex items-center gap-1.5 bg-[#EB5425] hover:bg-[#d94214] text-white font-black text-xs px-5 py-2.5 rounded-full shadow-lg shadow-[#EB5425]/30"
        >
          <Heart className="w-3.5 h-3.5 fill-white" />
          <span>Donate Now</span>
        </Link>
      </div>
    </>
  );
}
