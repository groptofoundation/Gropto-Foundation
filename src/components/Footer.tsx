"use client";

import Link from "next/link";
import {
  Heart,
  Mail,
  Phone,
  MapPin,
  ArrowUp,
  ShieldCheck,
  Instagram,
  Facebook,
  Linkedin,
} from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0D1B2A] text-slate-300 pt-16 pb-12 border-t border-[#0D1B2A]/40">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FF7A1A] to-[#EB5425] flex items-center justify-center text-white font-extrabold text-2xl shadow-lg shadow-brand-500/25">
                G
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display font-extrabold text-2xl text-white tracking-tight">
                  gropto<span className="text-[#EB5425]">.</span>
                </span>
                <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#FF7A1A] mt-1">
                  Foundation
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              Empowering marginalized communities across Delhi NCR and India through radical
              transparency, evidence-based nutrition, digital learning pods, and emergency disaster relief.
            </p>

            <div className="pt-2 flex items-center gap-2.5">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-[#EB5425] hover:text-white flex items-center justify-center text-slate-400 transition-all border border-slate-800"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-[#EB5425] hover:text-white flex items-center justify-center text-slate-400 transition-all border border-slate-800"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-[#EB5425] hover:text-white flex items-center justify-center text-slate-400 transition-all border border-slate-800"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-[11px] font-mono text-emerald-400 border border-slate-800 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                Government Registered Non-Profit
              </span>
            </div>
          </div>

          {/* Explore Links */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
              Explore
            </h4>
            <ul className="space-y-2 text-xs font-medium text-slate-400">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Our Vision
                </Link>
              </li>
              <li>
                <Link href="/programmes" className="hover:text-white transition-colors">
                  Our Focus Programmes
                </Link>
              </li>
              <li>
                <Link href="/campaigns" className="hover:text-white transition-colors">
                  Live Campaigns
                </Link>
              </li>
              <li>
                <Link href="/impact" className="hover:text-white transition-colors">
                  Audited Impact
                </Link>
              </li>
              <li>
                <Link href="/team" className="hover:text-white transition-colors">
                  Changemakers Team
                </Link>
              </li>
              <li>
                <Link href="/verify" className="text-[#EB5425] hover:text-[#ff7a1a] transition-colors font-bold">
                  Verify Certificate
                </Link>
              </li>
            </ul>
          </div>

          {/* Get Involved */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
              Get Involved
            </h4>
            <ul className="space-y-2 text-xs font-medium text-slate-400">
              <li>
                <Link href="/donate" className="text-[#EB5425] hover:text-[#ff7a1a] transition-colors font-bold">
                  Make a Donation
                </Link>
              </li>
              <li>
                <Link href="/volunteer" className="hover:text-white transition-colors">
                  Volunteer & Internship
                </Link>
              </li>
              <li>
                <Link href="/celebrate" className="hover:text-white transition-colors">
                  Celebrate With Us (Sponsor Meals)
                </Link>
              </li>
              <li>
                <Link href="/csr" className="hover:text-white transition-colors">
                  CSR Partnerships
                </Link>
              </li>
              <li>
                <Link href="/locations" className="hover:text-white transition-colors">
                  City Chapters
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Grievance Redressal
                </Link>
              </li>
            </ul>
          </div>

          {/* Headquarters Info */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
              Headquarters
            </h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#EB5425] shrink-0 mt-0.5" />
                <span>
                  Gropto House, Plot 42, Sector 18, Institutional Hub, New Delhi 110025, India
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#EB5425] shrink-0" />
                <a href="tel:+919810024567" className="hover:text-white">
                  +91 98100 24567
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#EB5425] shrink-0" />
                <a href="mailto:connect@groptofoundation.org" className="hover:text-white">
                  connect@groptofoundation.org
                </a>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/donate"
                className="inline-flex items-center gap-1.5 bg-[#EB5425] hover:bg-[#d94214] text-white font-bold text-xs px-4 py-2 rounded-full transition-all shadow-md"
              >
                <Heart className="w-3.5 h-3.5 fill-white" />
                <span>Donate to a Cause</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Gropto Foundation. All Rights Reserved. (v2.0)
          </div>

          <div className="flex flex-wrap items-center gap-4 text-slate-400 font-medium">
            <Link href="/legal/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/legal/terms" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <span>•</span>
            <Link href="/legal/refund" className="hover:text-white transition-colors">
              Donation & Refund Policy
            </Link>
            <span>•</span>
            <Link href="/admin/login" className="text-amber-400 hover:text-amber-300 font-bold">
              Staff Portal
            </Link>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors text-xs font-bold"
            aria-label="Back to top"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
