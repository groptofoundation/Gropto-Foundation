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
  Twitter,
} from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-brand-500/30">
                G
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-2xl text-white tracking-tight leading-none">
                  gropto<span className="text-brand-500">.</span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-400">
                  Foundation
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Empowering marginalized communities across India through radical transparency,
              evidence-based nutrition, digital education, and healthcare intervention.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-900 hover:bg-brand-500 hover:text-white flex items-center justify-center text-slate-400 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-900 hover:bg-brand-500 hover:text-white flex items-center justify-center text-slate-400 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-900 hover:bg-brand-500 hover:text-white flex items-center justify-center text-slate-400 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-900 hover:bg-brand-500 hover:text-white flex items-center justify-center text-slate-400 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-xs text-emerald-400 border border-slate-800">
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified Non-Profit Organisation
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm tracking-wide uppercase">
              Explore
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Our Vision
                </Link>
              </li>
              <li>
                <Link href="/programmes" className="hover:text-white transition-colors">
                  Our Focus Areas
                </Link>
              </li>
              <li>
                <Link href="/campaigns" className="hover:text-white transition-colors">
                  Live Campaigns
                </Link>
              </li>
              <li>
                <Link href="/impact" className="hover:text-white transition-colors">
                  Verified Impact
                </Link>
              </li>
              <li>
                <Link href="/team" className="hover:text-white transition-colors">
                  Leadership Team
                </Link>
              </li>
              <li>
                <Link href="/verify" className="hover:text-brand-400 transition-colors font-medium">
                  Certificate Verification
                </Link>
              </li>
            </ul>
          </div>

          {/* Get Involved */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm tracking-wide uppercase">
              Get Involved
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/donate" className="hover:text-brand-400 transition-colors font-semibold">
                  Make a Donation
                </Link>
              </li>
              <li>
                <Link href="/volunteer" className="hover:text-white transition-colors">
                  Volunteer / Intern
                </Link>
              </li>
              <li>
                <Link href="/celebrate" className="hover:text-white transition-colors">
                  Celebrate With Us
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

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm tracking-wide uppercase">
              Headquarters
            </h4>
            <div className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-400 flex-shrink-0 mt-0.5" />
                <span>
                  Gropto House, Plot 42, Sector 18, Institutional Hub, New Delhi 110025, India
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <a href="tel:+919810024567" className="hover:text-white">
                  +91 98100 24567
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <a href="mailto:connect@groptofoundation.org" className="hover:text-white">
                  connect@groptofoundation.org
                </a>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/donate"
                className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold text-xs px-4 py-2 rounded-lg transition-colors"
              >
                <Heart className="w-3.5 h-3.5 fill-white" />
                <span>Sponsor a Cause</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Gropto Foundation. All Rights Reserved. (v2.0)
          </div>

          <div className="flex flex-wrap items-center gap-4 text-slate-400">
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
            <Link href="/admin/login" className="hover:text-brand-400 transition-colors">
              Admin Portal
            </Link>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
            aria-label="Back to top"
          >
            <span>Top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
