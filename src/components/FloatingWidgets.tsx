"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  MessageCircle,
  Heart,
  ArrowUp,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  Globe,
} from "lucide-react";
import {
  DEFAULT_CONTACT_INFO,
  DEFAULT_SOCIAL_LINKS,
  type ContactInfoConfig,
  type SocialLinkItem,
} from "@/lib/site-config";

function renderRailIcon(platform: string) {
  switch (platform) {
    case "instagram":
      return <Instagram className="w-5 h-5 text-white" />;
    case "facebook":
      return <Facebook className="w-5 h-5 text-white" />;
    case "linkedin":
      return <Linkedin className="w-5 h-5 text-white" />;
    case "youtube":
      return <Youtube className="w-5 h-5 text-white" />;
    case "whatsapp":
      return <MessageCircle className="w-5 h-5 text-white fill-white" />;
    default:
      return <Globe className="w-5 h-5 text-white" />;
  }
}

function getRailClass(platform: string) {
  if (platform === "instagram") return "instagram";
  if (platform === "facebook") return "facebook";
  if (platform === "linkedin") return "linkedin";
  if (platform === "whatsapp") return "whatsapp";
  return "bg-[#EB5425]";
}

export default function FloatingWidgets() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [socialLinks, setSocialLinks] = useState<SocialLinkItem[]>(DEFAULT_SOCIAL_LINKS);
  const [contactInfo, setContactInfo] = useState<ContactInfoConfig>(DEFAULT_CONTACT_INFO);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 350);
    };
    window.addEventListener("scroll", handleScroll);

    fetch("/api/site-config", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.socialLinks)) setSocialLinks(data.socialLinks);
        if (data.contactInfo) setContactInfo(data.contactInfo);
      })
      .catch(() => {});

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const railSocials = socialLinks.filter((s) => s.isActive && s.showInSocialRail);

  return (
    <>
      {/* 1. Left Vertical Social Rail (Matching reference site) */}
      <aside className="social-rail hidden md:flex" aria-label="Social links">
        {railSocials.map((item) => (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className={getRailClass(item.platform)}
            aria-label={item.label}
            title={item.label}
          >
            {renderRailIcon(item.platform)}
          </a>
        ))}
      </aside>

      {/* 2. Floating WhatsApp Pill (Bottom Right) */}
      <a
        href={`${contactInfo.whatsappUrl}?text=Hello%20Gropto%20Foundation,%20I%20would%20like%20to%20know%20more%20about%20your%20programmes.`}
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
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FDFAF4]/95 backdrop-blur-md border-t border-gray-200 px-4 py-2.5 shadow-xl flex items-center justify-between gap-3">
        <div className="flex flex-col">
          <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 font-bold">
            Direct Impact
          </span>
          <span className="text-xs font-bold text-[#0D1B2A]">Public Charitable Trust</span>
        </div>
        <Link
          href="/donate"
          className="flex items-center gap-1.5 bg-[#EB5425] hover:bg-[#d84417] active:scale-95 text-white font-extrabold text-xs px-4 py-2 rounded-full shadow-md shadow-orange-500/20 whitespace-nowrap shrink-0 border border-orange-400/30 transition-all"
        >
          <Heart className="w-3.5 h-3.5 fill-white shrink-0" />
          <span className="tracking-wide">Donate Now</span>
        </Link>
      </div>
    </>
  );
}
