import Link from "next/link";
import { ShieldCheck, Phone, Mail, Award } from "lucide-react";

interface TrustStripProps {
  showComplianceBadges?: boolean;
}

export default function TrustStrip({ showComplianceBadges = false }: TrustStripProps) {
  return (
    <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left: Verification & Credibility Notice */}
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 font-medium text-emerald-400">
            <ShieldCheck className="w-3.5 h-3.5" />
            Verified Non-Profit Initiative
          </span>
          <span className="hidden sm:inline text-slate-500">|</span>
          <span className="hidden sm:inline text-slate-300">
            100% Transparent Use-of-Funds & Audited Impact
          </span>
          {showComplianceBadges && (
            <span className="inline-flex items-center gap-1 text-brand-300 font-semibold ml-2">
              <Award className="w-3.5 h-3.5" />
              80G & 12A Certified
            </span>
          )}
        </div>

        {/* Right: Quick Contacts & Utility Links */}
        <div className="flex items-center gap-4 text-slate-300">
          <a
            href="tel:+919810024567"
            className="flex items-center gap-1 hover:text-white transition-colors"
          >
            <Phone className="w-3 h-3 text-brand-400" />
            <span className="hidden md:inline">+91 98100 24567</span>
          </a>
          <a
            href="mailto:connect@groptofoundation.org"
            className="flex items-center gap-1 hover:text-white transition-colors"
          >
            <Mail className="w-3 h-3 text-brand-400" />
            <span className="hidden md:inline">connect@groptofoundation.org</span>
          </a>
          <span className="text-slate-600">|</span>
          <Link
            href="/verify"
            className="text-brand-300 hover:text-brand-200 font-medium underline-offset-4 hover:underline"
          >
            Verify Certificate
          </Link>
          <span className="text-slate-600">|</span>
          <Link
            href="/admin/login"
            className="text-slate-400 hover:text-slate-200 text-xs"
          >
            Staff Portal
          </Link>
        </div>
      </div>
    </div>
  );
}
