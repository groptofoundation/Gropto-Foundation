"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Heart,
  ChevronDown,
  Menu,
  X,
  MapPin,
  Globe,
  Sparkles,
  Users,
  Building2,
  CalendarHeart,
} from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);
  const [getInvolvedOpen, setGetInvolvedOpen] = useState(false);
  const [lang, setLang] = useState<"EN" | "HI">("EN");
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const cities = [
    { name: "Delhi NCR (HQ)", slug: "delhi-ncr" },
    { name: "Mumbai", slug: "mumbai" },
    { name: "Bengaluru", slug: "bengaluru" },
    { name: "Lucknow", slug: "lucknow" },
    { name: "Jaipur", slug: "jaipur" },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md py-2.5"
          : "bg-white border-b border-gray-100 py-3.5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
              <span className="font-black text-xl tracking-tighter">G</span>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-gray-900 leading-none">
                gropto<span className="text-brand-500">.</span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-600">
                Foundation
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-gray-700">
            <Link
              href="/about"
              className={`hover:text-brand-500 transition-colors ${
                pathname === "/about" ? "text-brand-500 font-semibold" : ""
              }`}
            >
              About
            </Link>

            <Link
              href="/programmes"
              className={`hover:text-brand-500 transition-colors ${
                pathname.startsWith("/programmes") ? "text-brand-500 font-semibold" : ""
              }`}
            >
              Our Work
            </Link>

            <Link
              href="/campaigns"
              className={`hover:text-brand-500 transition-colors ${
                pathname.startsWith("/campaigns") ? "text-brand-500 font-semibold" : ""
              }`}
            >
              Campaigns
            </Link>

            {/* Locations Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLocationsOpen(!locationsOpen)}
                onBlur={() => setTimeout(() => setLocationsOpen(false), 200)}
                className="flex items-center gap-1 hover:text-brand-500 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-brand-500" />
                <span>Locations</span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
              </button>

              {locationsOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="px-3 py-1.5 text-xs font-semibold uppercase text-gray-400">
                    City Chapters
                  </div>
                  {cities.map((city) => (
                    <Link
                      key={city.slug}
                      href={`/locations/${city.slug}`}
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-brand-50 hover:text-brand-600 transition-colors"
                    >
                      {city.name}
                    </Link>
                  ))}
                  <div className="border-t border-gray-100 my-1"></div>
                  <Link
                    href="/locations"
                    className="block px-4 py-1.5 text-xs font-semibold text-brand-500 hover:underline"
                  >
                    View All Locations →
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/impact"
              className={`hover:text-brand-500 transition-colors ${
                pathname === "/impact" ? "text-brand-500 font-semibold" : ""
              }`}
            >
              Impact
            </Link>

            {/* Get Involved Dropdown */}
            <div className="relative">
              <button
                onClick={() => setGetInvolvedOpen(!getInvolvedOpen)}
                onBlur={() => setTimeout(() => setGetInvolvedOpen(false), 200)}
                className="flex items-center gap-1 hover:text-brand-500 transition-colors"
              >
                <span>Get Involved</span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
              </button>

              {getInvolvedOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <Link
                    href="/volunteer"
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-brand-50 hover:text-brand-600"
                  >
                    <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center text-brand-600">
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Volunteer / Intern</div>
                      <div className="text-xs text-gray-500">Join our field action team</div>
                    </div>
                  </Link>

                  <Link
                    href="/celebrate"
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-brand-50 hover:text-brand-600"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600">
                      <CalendarHeart className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Celebrate with Us</div>
                      <div className="text-xs text-gray-500">Sponsor a meal on birthdays/days</div>
                    </div>
                  </Link>

                  <Link
                    href="/csr"
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-brand-50 hover:text-brand-600"
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">CSR Partnerships</div>
                      <div className="text-xs text-gray-500">Institutional social impact</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/contact"
              className={`hover:text-brand-500 transition-colors ${
                pathname === "/contact" ? "text-brand-500 font-semibold" : ""
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Action Section */}
          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <button
              onClick={() => setLang(lang === "EN" ? "HI" : "EN")}
              className="flex items-center gap-1 text-xs font-semibold text-gray-600 hover:text-brand-600 px-2.5 py-1.5 rounded-full border border-gray-200 hover:border-brand-300 transition-colors"
              title="Toggle English / Hindi"
            >
              <Globe className="w-3.5 h-3.5 text-brand-500" />
              <span>{lang}</span>
            </button>

            {/* Sticky Donate CTA */}
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 active:bg-brand-700 text-white font-semibold text-sm px-5 py-2.5 rounded-full shadow-lg shadow-brand-500/25 transition-all transform hover:-translate-y-0.5"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>Donate Now</span>
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gray-700 hover:text-brand-600 rounded-lg hover:bg-gray-100"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 px-4 pt-3 pb-6 animate-in slide-in-from-top-4">
          <div className="flex flex-col space-y-3 font-medium text-gray-800">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-gray-100"
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-gray-100"
            >
              About Foundation
            </Link>
            <Link
              href="/programmes"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-gray-100"
            >
              Our Programmes
            </Link>
            <Link
              href="/campaigns"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-gray-100"
            >
              Active Campaigns
            </Link>
            <Link
              href="/locations"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-gray-100"
            >
              City Chapters
            </Link>
            <Link
              href="/impact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-gray-100"
            >
              Audited Impact
            </Link>
            <Link
              href="/volunteer"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-gray-100"
            >
              Volunteer & Internship
            </Link>
            <Link
              href="/celebrate"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-gray-100"
            >
              Celebrate with Us (Sponsor Meal)
            </Link>
            <Link
              href="/csr"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-gray-100"
            >
              CSR Partnerships
            </Link>
            <Link
              href="/verify"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-gray-100 text-brand-600 font-semibold"
            >
              Verify Certificate
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2"
            >
              Contact Us
            </Link>

            <div className="pt-2">
              <Link
                href="/donate"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 rounded-xl shadow-md text-center"
              >
                <Heart className="w-5 h-5 fill-white" />
                <span>Donate to Gropto</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
